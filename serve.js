const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 3000;

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8'
};

const APP_SPA_ROUTES = [
  '/register',
  '/login',
  '/profile-setup',
  '/app',
  '/app/explore',
  '/app/chats',
  '/app/games',
  '/app/settings',
  '/app/edit-profile',
  '/admin'
];

function handleRequest(req, res) {
  let reqPath = decodeURIComponent(req.url.split('?')[0]);

  // Security Headers
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'SAMEORIGIN');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');

  // Local Dev API endpoint mirroring Cloudflare Pages Function /api/admin-auth
  if (reqPath === '/api/admin-auth' && req.method === 'POST') {
    let body = '';
    req.on('data', (chunk) => { body += chunk; });
    req.on('end', () => {
      try {
        const parsed = JSON.parse(body || '{}');
        const expected = process.env.ADMIN_PASSCODE || 'admin2026';
        if (parsed.passcode && parsed.passcode.trim() === expected) {
          res.writeHead(200, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ ok: true }));
        } else {
          res.writeHead(401, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ ok: false, error: 'Invalid security passcode.' }));
        }
      } catch (e) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ ok: false, error: 'Bad request' }));
      }
    });
    return;
  }

  // Service Worker Header
  if (reqPath === '/sw.js') {
    res.setHeader('Service-Worker-Allowed', '/');
    res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
  }

  // Trailing slash normalization for directory lookups
  if (reqPath === '/') {
    reqPath = '/index.html';
  }

  let filePath = path.join(__dirname, reqPath);

  // If path is a directory, check for index.html
  if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
    filePath = path.join(filePath, 'index.html');
  } else if (!fs.existsSync(filePath) && !path.extname(filePath)) {
    // Try folder/index.html
    const dirWithIndex = path.join(filePath, 'index.html');
    if (fs.existsSync(dirWithIndex)) {
      filePath = dirWithIndex;
    } else if (fs.existsSync(filePath + '.html')) {
      filePath = filePath + '.html';
    }
  }

  // SPA Route Fallback for in-app client views
  const normalizedReqPath = reqPath.replace(/\/$/, '');
  const isSpaRoute = APP_SPA_ROUTES.some(r => normalizedReqPath === r || normalizedReqPath.startsWith(r + '/'));

  if (!fs.existsSync(filePath) && isSpaRoute) {
    filePath = path.join(__dirname, 'index.html');
  }

  // Handle nested static asset lookups from sub-paths (e.g. /admin/css/style.css, /admin/assets/..., /app/explore/js/...)
  if (!fs.existsSync(filePath)) {
    const staticMatch = reqPath.match(/\/(css|assets|js|components)\/(.+)$/i);
    if (staticMatch) {
      const fallbackCandidate = path.join(__dirname, staticMatch[1], staticMatch[2]);
      if (fs.existsSync(fallbackCandidate) && !fs.statSync(fallbackCandidate).isDirectory()) {
        filePath = fallbackCandidate;
      }
    }
  }

  // Check file existence
  if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    const errorPagePath = path.join(__dirname, '404.html');
    if (fs.existsSync(errorPagePath)) {
      res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
      fs.createReadStream(errorPagePath).pipe(res);
    } else {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('404 Not Found');
    }
    return;
  }

  // Determine MIME type & Cache-Control
  const ext = path.extname(filePath).toLowerCase();
  const contentType = MIME_TYPES[ext] || 'application/octet-stream';

  if (['.png', '.jpg', '.jpeg', '.webp', '.svg', '.css', '.js'].includes(ext)) {
    res.setHeader('Cache-Control', 'public, max-age=3600');
  } else {
    res.setHeader('Cache-Control', 'no-cache');
  }

  res.writeHead(200, { 'Content-Type': contentType });
  fs.createReadStream(filePath).pipe(res);
}

const server = http.createServer(handleRequest);

if (require.main === module) {
  server.listen(PORT, () => {
    console.log(`Production-ready server running at http://localhost:${PORT}`);
  });
}

module.exports = { handleRequest, server };
