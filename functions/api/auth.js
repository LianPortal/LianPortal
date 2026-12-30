import {
  authenticateAdminPassword,
  createSession,
  getSessionUser,
  hashPassword,
  jsonResponse,
  readJson,
  requestIsSameOrigin,
  requireBindings,
  sessionCookie,
  verifyPassword
} from '../_lib/auth.js';

const LOGIN_WINDOW_SECONDS = 15 * 60;
const MAX_LOGIN_FAILURES = 8;
let dummyPasswordHashPromise;

function getDummyPasswordHash() {
  if (!dummyPasswordHashPromise) dummyPasswordHashPromise = hashPassword(crypto.randomUUID());
  return dummyPasswordHashPromise;
}

export async function onRequestGet({ request, env }) {
  const user = await getSessionUser(request, env);
  return jsonResponse({ user });
}

export async function onRequestPost({ request, env }) {
  if (!requestIsSameOrigin(request)) return jsonResponse({ error: 'Cross-origin requests are not allowed.' }, 403);
  const missing = requireBindings(env, ['DB', 'SESSION_SECRET', 'ADMIN_EMAIL', 'ADMIN_PASSWORD']);
  if (missing) return missing;
  if (env.SESSION_SECRET.length < 32) return jsonResponse({ error: 'SESSION_SECRET must contain at least 32 characters.' }, 503);
  if (env.ADMIN_PASSWORD.length < 12) return jsonResponse({ error: 'ADMIN_PASSWORD must contain at least 12 characters.' }, 503);

  const parsed = await readJson(request, 4000);
  if (parsed.error) return parsed.error;
  const email = typeof parsed.value?.email === 'string' ? parsed.value.email.trim().toLowerCase() : '';
  const password = typeof parsed.value?.password === 'string' ? parsed.value.password : '';
  if (!email || !password || password.length > 200) return jsonResponse({ error: 'Enter your email address and password.' }, 400);

  const adminEmail = env.ADMIN_EMAIL.trim().toLowerCase();
  const ipAddress = (request.headers.get('CF-Connecting-IP') || 'unknown').slice(0, 64);
  const now = Math.floor(Date.now() / 1000);
  const attempts = await env.DB.prepare(
    'SELECT failure_count, window_started_at, blocked_until FROM auth_login_attempts WHERE ip_address = ?'
  ).bind(ipAddress).first();
  if (attempts?.blocked_until > now) {
    return jsonResponse({ error: 'Too many failed sign-in attempts. Try again in 15 minutes.' }, 429);
  }

  let user = null;
  if (email === adminEmail) {
    if (await authenticateAdminPassword(password, adminEmail, env.SESSION_SECRET, env.ADMIN_PASSWORD)) {
      user = { id: `admin:${adminEmail}`, email: adminEmail, name: 'Administrator', role: 'admin' };
    }
  } else {
    const account = await env.DB.prepare(
      'SELECT id, email, name, password_hash FROM team_accounts WHERE email = ? COLLATE NOCASE AND active = 1'
    ).bind(email).first();
    if (account && await verifyPassword(password, account.password_hash)) {
      user = { id: account.id, email: account.email, name: account.name, role: 'cohost' };
    } else if (!account) {
      const userAccount = await env.DB.prepare(
        'SELECT id, email, name, password_hash FROM user_accounts WHERE email = ? COLLATE NOCASE AND active = 1'
      ).bind(email).first();
      if (userAccount && await verifyPassword(password, userAccount.password_hash)) {
        user = { id: userAccount.id, email: userAccount.email, name: userAccount.name, role: 'user' };
      } else if (!userAccount) {
        await verifyPassword(password, await getDummyPasswordHash());
      }
    }
  }

  if (!user) {
    const withinWindow = attempts && now - attempts.window_started_at < LOGIN_WINDOW_SECONDS;
    const failureCount = withinWindow ? attempts.failure_count + 1 : 1;
    const windowStartedAt = withinWindow ? attempts.window_started_at : now;
    const blockedUntil = failureCount >= MAX_LOGIN_FAILURES ? now + LOGIN_WINDOW_SECONDS : null;
    await env.DB.prepare(
      `INSERT INTO auth_login_attempts (ip_address, failure_count, window_started_at, blocked_until)
       VALUES (?, ?, ?, ?)
       ON CONFLICT(ip_address) DO UPDATE SET
         failure_count = excluded.failure_count,
         window_started_at = excluded.window_started_at,
         blocked_until = excluded.blocked_until`
    ).bind(ipAddress, failureCount, windowStartedAt, blockedUntil).run();
    return blockedUntil
      ? jsonResponse({ error: 'Too many failed sign-in attempts. Try again in 15 minutes.' }, 429)
      : jsonResponse({ error: 'Email or password is incorrect.' }, 401);
  }
  await env.DB.prepare('DELETE FROM auth_login_attempts WHERE ip_address = ?').bind(ipAddress).run();
  const token = await createSession(user, env.SESSION_SECRET);
  return jsonResponse({ user }, 200, { 'Set-Cookie': sessionCookie(request, token) });
}

export async function onRequestDelete({ request }) {
  if (!requestIsSameOrigin(request)) return jsonResponse({ error: 'Cross-origin requests are not allowed.' }, 403);
  return jsonResponse({ user: null }, 200, { 'Set-Cookie': sessionCookie(request, '', true) });
}
