// بررسی سریع پروژه چوب‌آرا — بدون هیچ وابستگی
// اجرا: node dev/check.mjs
// ۱) سینتکس همه فایل‌های JS
// ۲) هیچ رنگ خامی (hex/rgb/hsl) بیرون از design-tokens.css نباشد
// ۳) یکپارچگی داده: تصاویر products.js روی دیسک باشند و group کارت‌های راهنما معتبر باشد
// کد خروج ۱ یعنی خطا پیدا شد.

import { execFileSync } from 'node:child_process';
import { access, readdir, readFile } from 'node:fs/promises';
import { extname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const SCAN_DIRS = ['assets', 'pages', 'dev'];
const SKIP_DIRS = new Set(['.git', 'node_modules']);
const TOKENS_FILE = 'assets/css/design-tokens.css';
const EXTS = new Set(['.js', '.mjs', '.css', '.html']);
const COLOR = /#[0-9a-fA-F]{3,8}\b|\brgba?\(|\bhsla?\(/;

const problems = [];
const files = [];

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  for (const entry of entries) {
    if (SKIP_DIRS.has(entry.name)) continue;
    const full = join(dir, entry.name);
    if (entry.isDirectory()) await walk(full);
    else if (EXTS.has(extname(full).toLowerCase())) files.push(full);
  }
}

for (const dir of SCAN_DIRS) await walk(join(ROOT, dir));

// فایل‌های ریشه (index.html، home.css، home.js) هم بررسی می‌شوند.
for (const entry of await readdir(ROOT, { withFileTypes: true })) {
  if (entry.isFile() && EXTS.has(extname(entry.name).toLowerCase())) {
    files.push(join(ROOT, entry.name));
  }
}

for (const full of files) {
  const ext = extname(full).toLowerCase();
  const rel = relative(ROOT, full).replace(/\\/g, '/');

  if (ext === '.js' || ext === '.mjs') {
    try {
      execFileSync(process.execPath, ['--check', full], { stdio: 'pipe' });
    } catch (error) {
      problems.push(rel + ': سینتکس JS خطا دارد');
    }
  }

  // design-tokens.css منبع رنگ‌هاست و dev/ پیش‌نمایش رنگ‌هاست؛ این دو استثنا هستند.
  if (rel === TOKENS_FILE || rel.startsWith('dev/')) continue;
  const text = await readFile(full, 'utf8');
  text.split('\n').forEach((line, index) => {
    if (COLOR.test(line)) {
      problems.push(rel + ':' + (index + 1) + ': رنگ خام — از توکن استفاده کن: ' + line.trim().slice(0, 80));
    }
  });
}

// ۳) یکپارچگی داده‌ها در products.js
const productsPath = join(ROOT, 'assets/js/data/products.js');
const productsText = await readFile(productsPath, 'utf8');

function dataBlock(name) {
  const start = productsText.indexOf('var ' + name + ' = [');
  if (start === -1) return '';
  const end = productsText.indexOf('\n  ];', start);
  return productsText.slice(start, end === -1 ? undefined : end);
}

const imagePaths = new Set(
  [...productsText.matchAll(/'\/assets\/img\/[^']+'/g)].map((match) => match[0].slice(1, -1))
);
for (const imagePath of imagePaths) {
  try {
    await access(join(ROOT, imagePath));
  } catch {
    problems.push('assets/js/data/products.js: تصویر پیدا نشد: ' + imagePath);
  }
}

const categoryIds = new Set(
  [...dataBlock('categories').matchAll(/id: '([^']+)'/g)].map((match) => match[1])
);
const guideGroups = [...dataBlock('sheetGuides').matchAll(/group: '([^']+)'/g)].map(
  (match) => match[1]
);
if (guideGroups.length === 0) {
  problems.push('assets/js/data/products.js: sheetGuides خالی یا پیدا نشد');
}
for (const group of guideGroups) {
  if (!categoryIds.has(group)) {
    problems.push('assets/js/data/products.js: group نامعتبر در sheetGuides: ' + group);
  }
}

if (problems.length === 0) {
  console.log(
    'OK — ' + files.length + ' فایل بررسی شد: سینتکس JS سالم، رنگ خامی بیرون از design-tokens.css نیست و داده‌ها (' +
      imagePaths.size + ' تصویر، ' + guideGroups.length + ' کارت راهنما) معتبرند.'
  );
  process.exit(0);
}

console.log('مشکل پیدا شد (' + problems.length + '):');
for (const item of problems) console.log(' - ' + item);
process.exit(1);
