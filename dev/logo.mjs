/* ============================================================
   چوب‌آرا | ساخت لوگوی برند (dev/logo.mjs)
   استفاده: node dev/logo.mjs <مسیر تصویر ورودی> <نام برند>
   خروجی: assets/img/brands/<نام برند>.webp
   پس‌زمینه سفید را شفاف می‌کند، حاشیه خالی را می‌بُرد و اندازه نهایی
   را برای فیلدهای imageWidth/imageHeight چاپ می‌کند.
   پردازش با canvas در کروم headless انجام می‌شود (بدون وابستگی npm).
   ============================================================ */

import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const [input, name] = process.argv.slice(2);
if (!input || !name) {
  console.error('استفاده: node dev/logo.mjs <ورودی> <نام>');
  process.exit(1);
}
if (!fs.existsSync(input)) {
  console.error('فایل ورودی پیدا نشد: ' + input);
  process.exit(1);
}

const ext = path.extname(input).toLowerCase();
const mime = ext === '.png' ? 'image/png' : ext === '.jpg' || ext === '.jpeg' ? 'image/jpeg' : 'image/webp';
const b64 = fs.readFileSync(input).toString('base64');

const html = `<!doctype html><meta charset="utf-8"><body><pre id="out"></pre><script>
const img = new Image();
img.onload = () => {
  const c = document.createElement('canvas');
  c.width = img.naturalWidth; c.height = img.naturalHeight;
  const x = c.getContext('2d');
  x.drawImage(img, 0, 0);
  const d = x.getImageData(0, 0, c.width, c.height);
  const p = d.data, W = c.width, H = c.height;
  // حذف پس‌زمینه سفید با لبه نرم
  for (let i = 0; i < p.length; i += 4) {
    const m = Math.min(p[i], p[i + 1], p[i + 2]);
    if (m >= 250) { p[i + 3] = 0; }
    else if (m > 225) { p[i + 3] = Math.round(255 * (250 - m) / 25); }
  }
  // بریدن حاشیه خالی
  let x0 = W, y0 = H, x1 = -1, y1 = -1;
  for (let yy = 0; yy < H; yy++) for (let xx = 0; xx < W; xx++) {
    if (p[(yy * W + xx) * 4 + 3] > 24) {
      if (xx < x0) x0 = xx; if (xx > x1) x1 = xx;
      if (yy < y0) y0 = yy; if (yy > y1) y1 = yy;
    }
  }
  if (x1 < 0) { document.getElementById('out').textContent = JSON.stringify({ error: 'empty' }); return; }
  x.putImageData(d, 0, 0);
  const w = x1 - x0 + 1, h = y1 - y0 + 1;
  const MAXW = 520;
  const outW = w > MAXW ? MAXW : w;
  const outH = Math.round(h * outW / w);
  const t = document.createElement('canvas'); t.width = outW; t.height = outH;
  const tx = t.getContext('2d');
  tx.imageSmoothingQuality = 'high';
  tx.drawImage(c, x0, y0, w, h, 0, 0, outW, outH);
  document.getElementById('out').textContent = JSON.stringify({ w: outW, h: outH, data: t.toDataURL('image/webp', 0.92) });
};
img.onerror = () => { document.getElementById('out').textContent = JSON.stringify({ error: 'load' }); };
img.src = 'data:${mime};base64,${b64}';
</script>`;

const chrome = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const tmp = os.tmpdir();
const htmlPath = path.join(tmp, 'logo-' + name + '.html');
fs.writeFileSync(htmlPath, html, 'utf8');
const dom = execFileSync(chrome, ['--headless=new', '--disable-gpu', '--virtual-time-budget=8000', '--dump-dom', 'file:///' + htmlPath.replace(/\\/g, '/')], { maxBuffer: 1024 * 1024 * 80, encoding: 'utf8' });
fs.rmSync(htmlPath, { force: true });
const m = dom.match(/<pre id="out">([\s\S]*?)<\/pre>/);
if (!m || !m[1]) { console.error('خروجی از کروم گرفته نشد'); process.exit(1); }
const res = JSON.parse(m[1]);
if (res.error) { console.error('خطا: ' + res.error); process.exit(1); }
const out = path.join('assets/img/brands', name + '.webp');
fs.mkdirSync(path.dirname(out), { recursive: true });
const buf = Buffer.from(res.data.split(',')[1], 'base64');
fs.writeFileSync(out, buf);
console.log(out + ' — ' + res.w + '×' + res.h + ' — ' + buf.length + ' بایت');
