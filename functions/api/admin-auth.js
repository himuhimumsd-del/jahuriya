/**
 * Cloudflare Pages Function: POST /api/admin-auth
 * Validates Admin Console passcode against context.env.ADMIN_PASSCODE
 * without exposing any secret key in client-side JavaScript.
 */
function timingSafeEqual(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string') return false;
  const maxLen = Math.max(a.length, b.length);
  let diff = a.length ^ b.length;
  for (let i = 0; i < maxLen; i++) {
    const ca = i < a.length ? a.charCodeAt(i) : 0;
    const cb = i < b.length ? b.charCodeAt(i) : 0;
    diff |= ca ^ cb;
  }
  return diff === 0;
}

export async function onRequestPost(context) {
  try {
    const expected = context.env && context.env.ADMIN_PASSCODE;
    if (!expected) {
      return new Response(
        JSON.stringify({ ok: false, error: 'ADMIN_PASSCODE not configured on server.' }),
        { status: 500, headers: { 'Content-Type': 'application/json' } }
      );
    }

    const body = await context.request.json().catch(() => ({}));
    const passcode = typeof body.passcode === 'string' ? body.passcode.trim() : '';

    if (passcode && timingSafeEqual(passcode, expected)) {
      return new Response(
        JSON.stringify({ ok: true }),
        { status: 200, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } }
      );
    }

    return new Response(
      JSON.stringify({ ok: false, error: 'Invalid security passcode.' }),
      { status: 401, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } }
    );
  } catch (err) {
    return new Response(
      JSON.stringify({ ok: false, error: 'Authentication error.' }),
      { status: 400, headers: { 'Content-Type': 'application/json' } }
    );
  }
}
