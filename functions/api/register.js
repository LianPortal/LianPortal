import {
  createSession,
  hashPassword,
  jsonResponse,
  readJson,
  requestIsSameOrigin,
  requireBindings,
  sessionCookie
} from '../_lib/auth.js';

export async function onRequestPost({ request, env }) {
  if (!requestIsSameOrigin(request)) return jsonResponse({ error: 'Cross-origin requests are not allowed.' }, 403);
  const missing = requireBindings(env, ['DB', 'SESSION_SECRET', 'ADMIN_EMAIL']);
  if (missing) return missing;
  if (env.SESSION_SECRET.length < 32) return jsonResponse({ error: 'SESSION_SECRET must contain at least 32 characters.' }, 503);

  const parsed = await readJson(request, 4000);
  if (parsed.error) return parsed.error;
  const name = typeof parsed.value?.name === 'string' ? parsed.value.name.trim() : '';
  const email = typeof parsed.value?.email === 'string' ? parsed.value.email.trim().toLowerCase() : '';
  const password = typeof parsed.value?.password === 'string' ? parsed.value.password : '';
  if (!name || name.length > 120 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) {
    return jsonResponse({ error: 'Enter your name and a valid email address.' }, 400);
  }
  if (password.length < 12 || password.length > 200) {
    return jsonResponse({ error: 'Your password must be at least 12 characters.' }, 400);
  }

  if (email === String(env.ADMIN_EMAIL).trim().toLowerCase()) {
    return jsonResponse({ error: 'That email is reserved for the administrator.' }, 409);
  }
  const existingTeamAccount = await env.DB.prepare(
    'SELECT 1 FROM team_accounts WHERE email = ? COLLATE NOCASE'
  ).bind(email).first();
  if (existingTeamAccount) {
    return jsonResponse({ error: 'An account with that email already exists.' }, 409);
  }

  const id = crypto.randomUUID();
  const passwordHash = await hashPassword(password);
  try {
    await env.DB.prepare(
      'INSERT INTO user_accounts (id, email, name, password_hash) VALUES (?, ?, ?, ?)'
    ).bind(id, email, name, passwordHash).run();
  } catch (error) {
    if (error instanceof Error && /UNIQUE constraint failed|email already exists/i.test(error.message)) {
      return jsonResponse({ error: 'An account with that email already exists.' }, 409);
    }
    throw error;
  }

  const user = { id, email, name, role: 'user' };
  const token = await createSession(user, env.SESSION_SECRET);
  return jsonResponse({ user }, 201, { 'Set-Cookie': sessionCookie(request, token) });
}
