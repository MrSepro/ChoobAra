// دودی‌تست صفحه‌های چوب‌آرا با کروم headless — بدون هیچ وابستگی
// اجرا: اول `node dev/serve.mjs` در یک ترمینال، بعد `node dev/smoke.mjs`
// هر صفحه در عرض‌های ۳۶۰/۷۶۸/۱۲۸۰ باز می‌شود و بررسی می‌شود:
// خطای کنسول یا استثنا نداشته باشد و سرریز افقی نداشته باشد.
// کد خروج ۱ یعنی مشکلی پیدا شد.

import { spawn } from 'node:child_process';
import { existsSync } from 'node:fs';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const CHROME_PATHS = [
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
];
const BASE = (process.env.CHOOBARA_BASE || 'http://127.0.0.1:8765').replace(/\/$/, '');
const PORT = 9340;
const PAGES = [
  '/',
  '/pages/products/',
  '/pages/product-detail/?id=mdf-raw-18',
  '/pages/contact/'
];
const WIDTHS = [360, 768, 1280];

const chromePath = CHROME_PATHS.find((path) => existsSync(path));
if (!chromePath) {
  console.error('کروم پیدا نشد.');
  process.exit(1);
}

try {
  const res = await fetch(BASE + '/');
  if (!res.ok) throw new Error(String(res.status));
} catch {
  console.error('سرور در ' + BASE + ' پاسخ نمی‌دهد. اول `node dev/serve.mjs` را اجرا کن.');
  process.exit(1);
}

const profile = await mkdtemp(join(tmpdir(), 'choobara-smoke-'));
const chrome = spawn(
  chromePath,
  [
    '--headless=new',
    '--disable-gpu',
    '--no-first-run',
    '--no-default-browser-check',
    '--remote-debugging-port=' + PORT,
    '--user-data-dir=' + profile,
    'about:blank'
  ],
  { stdio: 'ignore' }
);

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function pageSocketUrl() {
  for (let i = 0; i < 60; i++) {
    try {
      const list = await (await fetch('http://127.0.0.1:' + PORT + '/json/list')).json();
      const page = list.find((target) => target.type === 'page');
      if (page) return page.webSocketDebuggerUrl;
    } catch {}
    await sleep(250);
  }
  throw new Error('کروم headless آماده نشد.');
}

const problems = [];

try {
  const ws = new WebSocket(await pageSocketUrl());
  await new Promise((resolve, reject) => {
    ws.onopen = resolve;
    ws.onerror = reject;
  });

  let seq = 0;
  const pending = new Map();
  const listeners = new Map();
  let consoleErrors = [];

  ws.onmessage = (event) => {
    const msg = JSON.parse(event.data);
    if (msg.id && pending.has(msg.id)) {
      const { resolve, reject } = pending.get(msg.id);
      pending.delete(msg.id);
      if (msg.error) reject(new Error(JSON.stringify(msg.error)));
      else resolve(msg.result);
      return;
    }
    const list = listeners.get(msg.method);
    if (list) list.forEach((fn) => fn(msg.params));
  };

  function send(method, params = {}) {
    const id = ++seq;
    ws.send(JSON.stringify({ id, method, params }));
    return new Promise((resolve, reject) => pending.set(id, { resolve, reject }));
  }

  function once(method) {
    return new Promise((resolve) => {
      if (!listeners.has(method)) listeners.set(method, []);
      const fn = (params) => {
        listeners.set(method, listeners.get(method).filter((item) => item !== fn));
        resolve(params);
      };
      listeners.get(method).push(fn);
    });
  }

  listeners.set('Runtime.exceptionThrown', [
    (params) => consoleErrors.push('استثنا: ' + (params.exceptionDetails.text || 'خطای نامشخص'))
  ]);
  listeners.set('Runtime.consoleAPICalled', [
    (params) => {
      if (params.type !== 'error') return;
      const text = (params.args || []).map((arg) => arg.value || arg.description || '').join(' ');
      consoleErrors.push('کنسول: ' + text);
    }
  ]);

  await send('Page.enable');
  await send('Runtime.enable');

  async function evaluate(expression) {
    const result = await send('Runtime.evaluate', {
      expression,
      awaitPromise: true,
      returnByValue: true
    });
    if (result.exceptionDetails) throw new Error('خطای ارزیابی صفحه');
    return result.result.value;
  }

  for (const page of PAGES) {
    for (const width of WIDTHS) {
      consoleErrors = [];
      await send('Emulation.setDeviceMetricsOverride', {
        width,
        height: 800,
        deviceScaleFactor: 1,
        mobile: width < 500
      });
      const loaded = once('Page.loadEventFired');
      await send('Page.navigate', { url: BASE + page });
      await loaded;
      await sleep(650);

      const metrics = await evaluate(
        '(() => { const d = document.documentElement; return { scroll: d.scrollWidth, inner: window.innerWidth }; })()'
      );
      const label = page + ' @' + width;
      if (metrics.scroll > metrics.inner + 1) {
        problems.push(label + ': سرریز افقی ' + metrics.scroll + ' > ' + metrics.inner);
      }
      for (const error of consoleErrors) problems.push(label + ': ' + error);
    }
  }

  ws.close();
} finally {
  chrome.kill();
  await sleep(300);
  await rm(profile, { recursive: true, force: true });
}

if (problems.length === 0) {
  console.log(
    'OK — ' + PAGES.length + ' صفحه × ' + WIDTHS.join('/') + ' پیکسل: بدون خطای کنسول و بدون سرریز افقی.'
  );
  process.exit(0);
}

console.log('مشکل پیدا شد (' + problems.length + '):');
for (const problem of problems) console.log(' - ' + problem);
process.exit(1);
