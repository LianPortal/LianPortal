import {
  adminOnly,
  hashPassword,
  jsonResponse,
  readJson,
  requestIsSameOrigin,
  requireUser
} from '../_lib/auth.js';

export async function onRequestGet({ request, env }) {
  const auth = await requireUser(request, env);
  if (auth.error) return auth.error;
  const denied = adminOnly(auth.user);
  if (denied) return denied;
  const { results } = await env.DB.prepare(
    'SELECT id, email, name, created_at FROM team_accounts WHERE active = 1 ORDER BY created_at DESC'
  ).all();
  return jsonResponse({ accounts: results });
}

export async function onRequestPost({ request, env }) {
  if (!requestIsSameOrigin(request)) return jsonResponse({ error: 'Cross-origin requests are not allowed.' }, 403);
  const auth = await requireUser(request, env);
  if (auth.error) return auth.error;
  const denied = adminOnly(auth.user);
  if (denied) return denied;
  const parsed = await readJson(request, 5000);
  if (parsed.error) return parsed.error;
  const name = typeof parsed.value?.name === 'string' ? parsed.value.name.trim().slice(0, 120) : '';
  const email = typeof parsed.value?.email === 'string' ? parsed.value.email.trim().toLowerCase() : '';
  const password = typeof parsed.value?.password === 'string' ? parsed.value.password : '';
  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return jsonResponse({ error: 'Enter a name and a valid email address.' }, 400);
  }
  if (email === String(env.ADMIN_EMAIL || '').trim().toLowerCase()) {
    return jsonResponse({ error: 'The administrator email cannot be added as a co-host.' }, 409);
  }
  const existingUser = await env.DB.prepare(
    'SELECT 1 FROM user_accounts WHERE email = ? COLLATE NOCASE'
  ).bind(email).first();
  if (existingUser) return jsonResponse({ error: 'An account with that email already exists.' }, 409);
  if (password.length < 12 || password.length > 200) {
    return jsonResponse({ error: 'The co-host password must be at least 12 characters.' }, 400);
  }
  const id = crypto.randomUUID();
  const passwordHash = await hashPassword(password);
  try {
    await env.DB.prepare(
      'INSERT INTO team_accounts (id, email, name, password_hash) VALUES (?, ?, ?, ?)'
    ).bind(id, email, name, passwordHash).run();
  } catch (error) {
    if (error instanceof Error && /UNIQUE constraint failed/i.test(error.message)) {
      return jsonResponse({ error: 'An account with that email already exists.' }, 409);
    }
    throw error;
  }
  return jsonResponse({ account: { id, email, name } }, 201);
}

export async function onRequestDelete({ request, env }) {
  if (!requestIsSameOrigin(request)) return jsonResponse({ error: 'Cross-origin requests are not allowed.' }, 403);
  const auth = await requireUser(request, env);
  if (auth.error) return auth.error;
  const denied = adminOnly(auth.user);
  if (denied) return denied;
  const id = new URL(request.url).searchParams.get('id');
  if (!id) return jsonResponse({ error: 'An account ID is required.' }, 400);
  const result = await env.DB.prepare(
    'UPDATE team_accounts SET active = 0 WHERE id = ? AND active = 1'
  ).bind(id).run();
  if (!result.meta.changes) return jsonResponse({ error: 'Account not found.' }, 404);
  return jsonResponse({ removed: true });
}
