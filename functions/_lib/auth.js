const SESSION_COOKIE = 'lian_portal_session';
const SESSION_SECONDS = 8 * 60 * 60;
const PASSWORD_ITERATIONS = 210000;
const encoder = new TextEncoder();

export const jsonResponse = (body, status = 200, headers = {}) => new Response(JSON.stringify(body), {
  status,
  headers: {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    ...headers
  }
});

export function requireBindings(env, names) {
  const missing = names.filter((name) => !env[name]);
  return missing.length
    ? jsonResponse({ error: `Server configuration is missing: ${missing.join(', ')}.` }, 503)
    : null;
}

export function requestIsSameOrigin(request) {
  const origin = request.headers.get('Origin');
  return Boolean(origin) && origin === new URL(request.url).origin;
}

export async function readJson(request, maxBytes = 30000) {
  if (!request.headers.get('Content-Type')?.toLowerCase().includes('application/json')) {
    return { error: jsonResponse({ error: 'Send a JSON request body.' }, 415) };
  }
  const raw = await request.text();
  if (raw.length > maxBytes) return { error: jsonResponse({ error: 'The request is too large.' }, 413) };
  try {
    return { value: JSON.parse(raw) };
  } catch (error) {
    if (error instanceof SyntaxError) return { error: jsonResponse({ error: 'The request body must contain valid JSON.' }, 400) };
    throw error;
  }
}

function toBase64Url(bytes) {
  let binary = '';
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}

function fromBase64Url(value) {
  const base64 = value.replace(/-/g, '+').replace(/_/g, '/');
  const padded = base64 + '='.repeat((4 - base64.length % 4) % 4);
  return Uint8Array.from(atob(padded), (char) => char.charCodeAt(0));
}

async function sign(value, secret) {
  const key = await crypto.subtle.importKey(
    'raw',
    encoder.encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );
  return new Uint8Array(await crypto.subtle.sign('HMAC', key, encoder.encode(value)));
}

async function passwordDigest(password, salt, iterations = PASSWORD_ITERATIONS) {
  const key = await crypto.subtle.importKey('raw', encoder.encode(password), 'PBKDF2', false, ['deriveBits']);
  return new Uint8Array(await crypto.subtle.deriveBits(
    { name: 'PBKDF2', hash: 'SHA-256', salt, iterations },
    key,
    256
  ));
}

function equalBytes(left, right) {
  if (left.length !== right.length) return false;
  let difference = 0;
  for (let index = 0; index < left.length; index += 1) difference |= left[index] ^ right[index];
  return difference === 0;
}

export async function hashPassword(password) {
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const digest = await passwordDigest(password, salt);
  return `${PASSWORD_ITERATIONS}.${toBase64Url(salt)}.${toBase64Url(digest)}`;
}

export async function verifyPassword(password, storedHash) {
  const [iterationsText, saltText, digestText] = String(storedHash || '').split('.');
  const iterations = Number(iterationsText);
  if (!Number.isInteger(iterations) || iterations < 100000 || iterations > 500000 || !saltText || !digestText) return false;
  try {
    const expected = fromBase64Url(digestText);
    const actual = await passwordDigest(password, fromBase64Url(saltText), iterations);
    return equalBytes(actual, expected);
  } catch (error) {
    if (error instanceof DOMException || error instanceof TypeError) return false;
    throw error;
  }
}

function cookieValue(request) {
  const cookieHeader = request.headers.get('Cookie') || '';
  const pair = cookieHeader.split(';').map((part) => part.trim()).find((part) => part.startsWith(`${SESSION_COOKIE}=`));
  return pair ? pair.slice(SESSION_COOKIE.length + 1) : '';
}

export async function createSession(user, secret) {
  const payload = toBase64Url(encoder.encode(JSON.stringify({
    sub: user.id,
    email: user.email,
    role: user.role,
    exp: Math.floor(Date.now() / 1000) + SESSION_SECONDS
  })));
  const token = `${payload}.${toBase64Url(await sign(payload, secret))}`;
  return token;
}

export function sessionCookie(request, token, clear = false) {
  const secure = new URL(request.url).protocol === 'https:' ? '; Secure' : '';
  return `${SESSION_COOKIE}=${clear ? '' : token}; HttpOnly; SameSite=Lax; Path=/; Max-Age=${clear ? 0 : SESSION_SECONDS}${secure}`;
}

export async function getSessionUser(request, env) {
  const token = cookieValue(request);
  if (!token) return null;
  const secret = typeof env.SESSION_SECRET === 'string' ? env.SESSION_SECRET : '';
  if (secret.length < 32) return null;
  const [payload, signature, extra] = token.split('.');
  if (!payload || !signature || extra) return null;
  const expected = await sign(payload, secret);
  let actual;
  let decoded;
  try {
    actual = fromBase64Url(signature);
    decoded = JSON.parse(new TextDecoder().decode(fromBase64Url(payload)));
  } catch (error) {
    if (error instanceof SyntaxError || error instanceof DOMException || error instanceof TypeError) return null;
    throw error;
  }
  if (!equalBytes(actual, expected) || !decoded?.sub || decoded.exp <= Math.floor(Date.now() / 1000)) return null;

  const adminEmail = String(env.ADMIN_EMAIL || '').trim().toLowerCase();
  if (decoded.role === 'admin' && decoded.sub === `admin:${adminEmail}` && decoded.email === adminEmail) {
    return { id: decoded.sub, email: adminEmail, name: 'Administrator', role: 'admin' };
  }
  if (decoded.role === 'user' && env.DB) {
    const account = await env.DB.prepare(
      'SELECT id, email, name FROM user_accounts WHERE id = ? AND active = 1'
    ).bind(decoded.sub).first();
    return account ? { ...account, role: 'user' } : null;
  }
  if (decoded.role !== 'cohost' || !env.DB) return null;
  const account = await env.DB.prepare(
    'SELECT id, email, name FROM team_accounts WHERE id = ? AND active = 1'
  ).bind(decoded.sub).first();
  return account ? { ...account, role: 'cohost' } : null;
}

export async function requireUser(request, env) {
  const bindingError = requireBindings(env, ['DB', 'SESSION_SECRET']);
  if (bindingError) return { error: bindingError };
  const user = await getSessionUser(request, env);
  return user
    ? { user }
    : { error: jsonResponse({ error: 'Sign in with an authorized account to continue.' }, 401) };
}

export function adminOnly(user) {
  return user.role === 'admin'
    ? null
    : jsonResponse({ error: 'Only an administrator can manage team accounts.' }, 403);
}

export function publisherOnly(user) {
  return user.role === 'admin' || user.role === 'cohost'
    ? null
    : jsonResponse({ error: 'Only administrators and invited co-hosts can publish jobs.' }, 403);
}

export async function authenticateAdminPassword(password, email, sessionSecret, configuredPassword) {
  if (typeof configuredPassword !== 'string' || !configuredPassword) return false;
  const salt = new Uint8Array(await crypto.subtle.digest('SHA-256', encoder.encode(`admin:${email}:${sessionSecret}`)));
  const expected = await passwordDigest(configuredPassword, salt.slice(0, 16));
  const provided = await passwordDigest(password, salt.slice(0, 16));
  return equalBytes(provided, expected);
}
