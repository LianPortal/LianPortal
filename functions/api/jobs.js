import {
  jsonResponse,
  publisherOnly,
  readJson,
  requestIsSameOrigin,
  requireBindings,
  requireUser
} from '../_lib/auth.js';

const JOB_TYPES = ['Full-Time', 'Part-Time', 'Temporary', 'Remote'];
const DEGREES = ["Bachelor's", "Master's", 'Diploma'];
const cleanText = (value, limit = 2000) => typeof value === 'string' ? value.trim().slice(0, limit) : '';
const cleanList = (value) => Array.isArray(value)
  ? value.filter((item) => typeof item === 'string').map((item) => item.trim().slice(0, 500)).filter(Boolean).slice(0, 30)
  : [];

function normalizeJob(value) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return null;
  const job = {
    title: cleanText(value.title, 200),
    company: cleanText(value.company, 200),
    location: cleanText(value.location, 200),
    type: JOB_TYPES.includes(value.type) ? value.type : '',
    category: cleanText(value.category, 120),
    degree: DEGREES.includes(value.degree) ? value.degree : '',
    salary: Number.isFinite(Number(value.salary)) && Number(value.salary) >= 0 ? Number(value.salary) : 0,
    deadline: cleanText(value.deadline, 10),
    overview: cleanText(value.overview),
    responsibilities: cleanList(value.responsibilities),
    minQuals: cleanList(value.minQuals),
    prefQuals: [],
    applicationEmail: cleanText(value.applicationEmail, 254),
    applicationUrl: cleanText(value.applicationUrl, 2000),
    applicationInstructions: cleanText(value.applicationInstructions, 2000)
  };
  if (!job.title || !job.company || !job.location || !job.type || !job.category ||
      !job.degree || !job.overview || !job.responsibilities.length || !job.minQuals.length) return null;
  if (job.applicationEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(job.applicationEmail)) return null;
  if (job.applicationUrl) {
    try {
      const url = new URL(job.applicationUrl);
      if (url.protocol !== 'https:' && url.protocol !== 'http:') return null;
      job.applicationUrl = url.href;
    } catch (error) {
      if (error instanceof TypeError) return null;
      throw error;
    }
  }
  if (!job.applicationEmail && !job.applicationUrl) return null;
  if (job.deadline) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(job.deadline)) return null;
    const timestamp = Date.parse(`${job.deadline}T00:00:00Z`);
    if (!Number.isFinite(timestamp) || new Date(timestamp).toISOString().slice(0, 10) !== job.deadline) return null;
  }
  return job;
}

function toPublicJob(row) {
  const data = JSON.parse(row.data_json);
  return {
    ...data,
    id: row.id,
    companyId: `custom-${row.id}`,
    postedDays: Math.max(0, Math.floor((Date.now() - Date.parse(`${row.created_at.replace(' ', 'T')}Z`)) / 86400000)),
    imageUrl: row.image_key ? `/api/job-images?id=${row.id}` : '',
    ownerId: row.owner_id
  };
}

async function canManageJob(env, user, id) {
  const job = await env.DB.prepare('SELECT owner_id FROM jobs WHERE id = ?').bind(id).first();
  return job && (user.role === 'admin' || job.owner_id === user.id) ? job : null;
}

export async function onRequestGet({ env }) {
  const missing = requireBindings(env, ['DB']);
  if (missing) return missing;
  const { results } = await env.DB.prepare(
    'SELECT id, owner_id, data_json, image_key, created_at FROM jobs ORDER BY created_at DESC'
  ).all();
  return jsonResponse({ jobs: results.map(toPublicJob) });
}

export async function onRequestPost({ request, env }) {
  if (!requestIsSameOrigin(request)) return jsonResponse({ error: 'Cross-origin requests are not allowed.' }, 403);
  const auth = await requireUser(request, env);
  if (auth.error) return auth.error;
  const denied = publisherOnly(auth.user);
  if (denied) return denied;
  const parsed = await readJson(request);
  if (parsed.error) return parsed.error;
  const job = normalizeJob(parsed.value);
  if (!job) return jsonResponse({ error: 'Complete all required job fields and provide a valid application email or URL.' }, 400);

  const result = await env.DB.prepare(
    'INSERT INTO jobs (owner_id, data_json) VALUES (?, ?)'
  ).bind(auth.user.id, JSON.stringify(job)).run();
  const id = Number(result.meta.last_row_id);
  const created = await env.DB.prepare(
    'SELECT id, owner_id, data_json, image_key, created_at FROM jobs WHERE id = ?'
  ).bind(id).first();
  return jsonResponse({ job: toPublicJob(created) }, 201);
}

export async function onRequestPatch({ request, env }) {
  if (!requestIsSameOrigin(request)) return jsonResponse({ error: 'Cross-origin requests are not allowed.' }, 403);
  const auth = await requireUser(request, env);
  if (auth.error) return auth.error;
  const parsed = await readJson(request);
  if (parsed.error) return parsed.error;
  const id = Number(parsed.value?.id);
  if (!Number.isSafeInteger(id) || id < 1) return jsonResponse({ error: 'A valid job ID is required.' }, 400);
  const existing = await canManageJob(env, auth.user, id);
  if (!existing) return jsonResponse({ error: 'Job not found or you do not have permission to edit it.' }, 404);
  const job = normalizeJob(parsed.value);
  if (!job) return jsonResponse({ error: 'Complete all required job fields and provide a valid application email or URL.' }, 400);

  await env.DB.prepare(
    'UPDATE jobs SET data_json = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?'
  ).bind(JSON.stringify(job), id).run();
  const updated = await env.DB.prepare(
    'SELECT id, owner_id, data_json, image_key, created_at FROM jobs WHERE id = ?'
  ).bind(id).first();
  return jsonResponse({ job: toPublicJob(updated) });
}

export async function onRequestDelete({ request, env }) {
  if (!requestIsSameOrigin(request)) return jsonResponse({ error: 'Cross-origin requests are not allowed.' }, 403);
  const auth = await requireUser(request, env);
  if (auth.error) return auth.error;
  const id = Number(new URL(request.url).searchParams.get('id'));
  if (!Number.isSafeInteger(id) || id < 1) return jsonResponse({ error: 'A valid job ID is required.' }, 400);
  const existing = await canManageJob(env, auth.user, id);
  if (!existing) return jsonResponse({ error: 'Job not found or you do not have permission to remove it.' }, 404);
  if (env.JOB_IMAGES) {
    const image = await env.DB.prepare('SELECT image_key FROM jobs WHERE id = ?').bind(id).first();
    if (image?.image_key) await env.JOB_IMAGES.delete(image.image_key);
  }
  await env.DB.prepare('DELETE FROM jobs WHERE id = ?').bind(id).run();
  return jsonResponse({ deleted: true });
}
