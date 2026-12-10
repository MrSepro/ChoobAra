// سرور محلی پروژه چوب‌آرا — بدون هیچ وابستگی
// اجرا: node dev/serve.mjs [port]
// پیش‌فرض روی 127.0.0.1:8765 سرو می‌کند.

import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, normalize, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
// پورت نامعتبر یا صفر (متغیر محیطی خالی) نباید پورت تصادفی بدهد؛ پیش‌فرض ۸۷۶۵.
const REQUESTED = Number(process.argv[2] || process.env.PORT || 0);
const PORT = REQUESTED > 0 ? REQUESTED : 8765;
const HOST = '127.0.0.1';

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain; charset=utf-8'
};

function resolvePath(urlPath) {
  const clean = decodeURIComponent(urlPath.split('?')[0].split('#')[0]);
  const target = normalize(join(ROOT, clean));
  if (!target.startsWith(ROOT.endsWith(sep) ? ROOT : ROOT + sep)) return null;
  return target;
}

async function send(res, status, body, type) {
  res.writeHead(status, {
    'content-type': type || 'text/plain; charset=utf-8',
    // هیچ کشی: تغییر CSS/JS بلافاصله دیده شود
    'cache-control': 'no-store, must-revalidate'
  });
  res.end(body);
}

const server = createServer(async (req, res) => {
  try {
    let file = resolvePath(req.url || '/');
    if (!file) return send(res, 403, 'Forbidden');

    let info = await stat(file).catch(() => null);
    if (info && info.isDirectory()) {
      file = join(file, 'index.html');
      info = await stat(file).catch(() => null);
    }
    if (!info) return send(res, 404, 'Not found: ' + req.url);

    const body = await readFile(file);
    return send(res, 200, body, TYPES[extname(file).toLowerCase()] || 'application/octet-stream');
  } catch (error) {
    return send(res, 500, 'Server error: ' + error.message);
  }
});

server.listen(PORT, HOST, () => {
  console.log('serving ' + ROOT + ' on http://' + HOST + ':' + PORT);
});
