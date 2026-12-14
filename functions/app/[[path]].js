/**
 * Cloudflare Pages Function: SPA Fallback for /app/* routes
 * Ensures deep links and refreshes on /app/explore/, /app/chats/, /app/games/, /app/settings/
 * always serve the root app shell instead of 404.html.
 */
export async function onRequest(context) {
  const url = new URL(context.request.url);
  url.pathname = '/';
  return context.env.ASSETS.fetch(new Request(url.toString(), context.request));
}
