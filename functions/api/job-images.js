import {
  jsonResponse,
  requireBindings,
  requireUser,
  requestIsSameOrigin
} from '../_lib/auth.js';

const MAX_IMAGE_BYTES = 5 * 1024 * 1024;
const IMAGE_TYPES = new Map([
  ['image/jpeg', 'jpg'],
  ['image/png', 'png'],
  ['image/webp', 'webp']
]);

export async function onRequestGet({ request, env }) {
  const missing = requireBindings(env, ['DB', 'JOB_IMAGES']);
  if (missing) return missing;
  const id = Number(new URL(request.url).searchParams.get('id'));
  if (!Number.isSafeInteger(id) || id < 1) return jsonResponse({ error: 'A valid job ID is required.' }, 400);
  const job = await env.DB.prepare('SELECT image_key FROM jobs WHERE id = ?').bind(id).first();
  if (!job?.image_key) return jsonResponse({ error: 'Image not found.' }, 404);
  const image = await env.JOB_IMAGES.get(job.image_key);
  if (!image) return jsonResponse({ error: 'Image not found.' }, 404);
  return new Response(image.body, {
    headers: {
      'Content-Type': image.httpMetadata?.contentType || 'application/octet-stream',
      'Cache-Control': 'public, max-age=3600',
      'X-Content-Type-Options': 'nosniff'
    }
  });
}

export async function onRequestPost({ request, env }) {
  if (!requestIsSameOrigin(request)) return jsonResponse({ error: 'Cross-origin requests are not allowed.' }, 403);
  const missing = requireBindings(env, ['DB', 'JOB_IMAGES']);
  if (missing) return missing;
  const auth = await requireUser(request, env);
  if (auth.error) return auth.error;
  const id = Number(new URL(request.url).searchParams.get('id'));
  if (!Number.isSafeInteger(id) || id < 1) return jsonResponse({ error: 'A valid job ID is required.' }, 400);
  const job = await env.DB.prepare('SELECT owner_id, image_key FROM jobs WHERE id = ?').bind(id).first();
  if (!job || (auth.user.role !== 'admin' && job.owner_id !== auth.user.id)) {
    return jsonResponse({ error: 'Job not found or you do not have permission to change its image.' }, 404);
  }
  const length = Number(request.headers.get('Content-Length') || 0);
  if (length > MAX_IMAGE_BYTES + 10000) return jsonResponse({ error: 'The image must be 5 MB or smaller.' }, 413);
  const form = await request.formData();
  const file = form.get('image');
  if (!(file instanceof File) || !file.size) return jsonResponse({ error: 'Choose an image to upload.' }, 400);
  if (file.size > MAX_IMAGE_BYTES) return jsonResponse({ error: 'The image must be 5 MB or smaller.' }, 413);
  const extension = IMAGE_TYPES.get(file.type);
  if (!extension) return jsonResponse({ error: 'Use a JPEG, PNG, or WebP image.' }, 415);
  const signature = new Uint8Array(await file.slice(0, 12).arrayBuffer());
  const isJpeg = file.type === 'image/jpeg' && signature[0] === 0xff && signature[1] === 0xd8 && signature[2] === 0xff;
  const isPng = file.type === 'image/png' && signature.slice(0, 8).join(',') === '137,80,78,71,13,10,26,10';
  const isWebp = file.type === 'image/webp' &&
    String.fromCharCode(...signature.slice(0, 4)) === 'RIFF' &&
    String.fromCharCode(...signature.slice(8, 12)) === 'WEBP';
  if (!isJpeg && !isPng && !isWebp) return jsonResponse({ error: 'The selected file does not match its image type.' }, 415);

  const key = `jobs/${id}/${crypto.randomUUID()}.${extension}`;
  await env.JOB_IMAGES.put(key, file.stream(), { httpMetadata: { contentType: file.type } });
  await env.DB.prepare(
    'UPDATE jobs SET image_key = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?'
  ).bind(key, id).run();
  if (job.image_key) await env.JOB_IMAGES.delete(job.image_key);
  return jsonResponse({ imageUrl: `/api/job-images?id=${id}` });
}

export async function onRequestDelete({ request, env }) {
  if (!requestIsSameOrigin(request)) return jsonResponse({ error: 'Cross-origin requests are not allowed.' }, 403);
  const missing = requireBindings(env, ['DB', 'JOB_IMAGES']);
  if (missing) return missing;
  const auth = await requireUser(request, env);
  if (auth.error) return auth.error;
  const id = Number(new URL(request.url).searchParams.get('id'));
  if (!Number.isSafeInteger(id) || id < 1) return jsonResponse({ error: 'A valid job ID is required.' }, 400);
  const job = await env.DB.prepare('SELECT owner_id, image_key FROM jobs WHERE id = ?').bind(id).first();
  if (!job || (auth.user.role !== 'admin' && job.owner_id !== auth.user.id)) {
    return jsonResponse({ error: 'Job not found or you do not have permission to change its image.' }, 404);
  }
  if (job.image_key) await env.JOB_IMAGES.delete(job.image_key);
  await env.DB.prepare(
    'UPDATE jobs SET image_key = NULL, updated_at = CURRENT_TIMESTAMP WHERE id = ?'
  ).bind(id).run();
  return jsonResponse({ imageUrl: '' });
}
