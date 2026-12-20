/* ============================================================
   چوب‌آرا | بهینه‌سازی تصاویر هیرو (dev/hero-images.mjs)
   استفاده: node dev/hero-images.mjs
   سه تصویر منبع را از .cloud-attachments یا مسیرهای داده‌شده
   به webp با کیفیت بالا در assets/img/ تبدیل می‌کند.
   پردازش با canvas در کروم headless انجام می‌شود (بدون وابستگی npm):
   بزرگ‌نمایی ۱٫۵ برابری با درون‌یابی نرم + شارپ ملایم (unsharp mask)
   تا روی نمایشگرهای بزرگ و رتینا تار نشود.
   ============================================================ */

import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const JOBS = [
  {
    input: '.cloud-attachments/ec729c711acf9f7dc8a538bf67f1ad7b926ffad47da6f8b96bd337a40d9e953a.webp',
    output: 'assets/img/hero-sheet-edges.webp'
  },
  {
    input: '.cloud-attachments/ed1558d9cb8275befd5c86e572dd63da66c5cc176b4a7f7bdde7a87dcb298544.webp',
    output: 'assets/img/hero-showroom.webp'
  },
  {
    input: '.cloud-attachments/ed8ff1add1bf3f82dd5cf7f7a68c4a97db1a94edd5c60f2bd68f4e8cbfd44d25.webp',
    output: 'assets/img/hero-panels.webp'
  }
];

const SCALE = 1.5;      // 1376×768 → 2064×1152
const SHARPEN = 0.55;   // شدت شارپ ملایم
const QUALITY = 0.92;   // کیفیت webp
const chrome = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const tmp = os.tmpdir();

JOBS.forEach(function (job, index) {
  if (!fs.existsSync(job.input)) {
    console.error('فایل ورودی پیدا نشد: ' + job.input);
    process.exit(1);
  }
  const mime = 'image/webp';
  const b64 = fs.readFileSync(job.input).toString('base64');
  const html = `<!doctype html><meta charset="utf-8"><body><pre id="out"></pre><script>
const img = new Image();
img.onload = () => {
  const outW = Math.round(img.naturalWidth * ${SCALE});
  const outH = Math.round(img.naturalHeight * ${SCALE});
  const c = document.createElement('canvas');
  c.width = outW; c.height = outH;
  const x = c.getContext('2d');
  x.imageSmoothingEnabled = true;
  x.imageSmoothingQuality = 'high';
  // بزرگ‌نمایی پله‌ای برای درون‌یابی نرم‌تر
  x.drawImage(img, 0, 0, outW, outH);
  // شارپ ملایم (unsharp mask): تصویر + اختلاف با میانگین همسایه‌ها
  const src = x.getImageData(0, 0, outW, outH);
  const d = src.data;
  const out = new Uint8ClampedArray(d.length);
  out.set(d);
  const amt = ${SHARPEN};
  for (let y = 1; y < outH - 1; y++) {
    for (let px = 1; px < outW - 1; px++) {
      const i = (y * outW + px) * 4;
      for (let ch = 0; ch < 3; ch++) {
        const up = d[i - outW * 4 + ch];
        const dn = d[i + outW * 4 + ch];
        const lf = d[i - 4 + ch];
        const rt = d[i + 4 + ch];
        const blur = (up + dn + lf + rt) / 4;
        const orig = d[i + ch];
        out[i + ch] = orig + (orig - blur) * amt;
      }
    }
  }
  x.putImageData(new ImageData(out, outW, outH), 0, 0);
  document.getElementById('out').textContent = JSON.stringify({
    w: outW, h: outH, srcW: img.naturalWidth, srcH: img.naturalHeight,
    data: c.toDataURL('image/webp', ${QUALITY})
  });
};
img.onerror = () => { document.getElementById('out').textContent = JSON.stringify({ error: 'load' }); };
img.src = 'data:${mime};base64,${b64}';
</script>`;
  const htmlPath = path.join(tmp, 'hero-img-' + index + '.html');
  fs.writeFileSync(htmlPath, html, 'utf8');
  const dom = execFileSync(
    chrome,
    ['--headless=new', '--disable-gpu', '--virtual-time-budget=8000', '--dump-dom', 'file:///' + htmlPath.replace(/\\/g, '/')],
    { maxBuffer: 1024 * 1024 * 80, encoding: 'utf8' }
  );
  fs.rmSync(htmlPath, { force: true });
  const m = dom.match(/<pre id="out">([\s\S]*?)<\/pre>/);
  if (!m || !m[1]) {
    console.error('خروجی از کروم گرفته نشد: ' + job.input);
    process.exit(1);
  }
  const res = JSON.parse(m[1]);
  if (res.error) {
    console.error('خطا: ' + res.error + ' — ' + job.input);
    process.exit(1);
  }
  const buf = Buffer.from(res.data.split(',')[1], 'base64');
  fs.mkdirSync(path.dirname(job.output), { recursive: true });
  fs.writeFileSync(job.output, buf);
  console.log(job.output + ' — ' + res.w + '×' + res.h + ' (منبع ' + res.srcW + '×' + res.srcH + ') — ' + Math.round(buf.length / 1024) + 'KB');
});
