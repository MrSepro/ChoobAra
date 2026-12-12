import { copyFile, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import { dirname, extname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const OUTPUT = join(ROOT, 'dist');
const TEXT_EXTENSIONS = new Set([
  '.css',
  '.html',
  '.js',
  '.json',
  '.mjs',
  '.svg',
  '.webmanifest'
]);
const RESOURCE_URL = /(?<![\w/:])((?:(?:\.\.?\/)|\/)*(?:[\w.-]+\/)*[\w.-]+\.(?:webmanifest|woff2?|jpe?g|mjs|json|css|js|png|webp|gif|svg|ico|ttf))(?=$|[?#\s'"`)>),;])(?:\?([^'"`\s)>#]*))?(#[^'"`\s)>]*)?/gi;

function versionResources(content, buildId) {
  return content.replace(RESOURCE_URL, (match, path, query, fragment) => {
    const parameters = (query || '')
      .split('&')
      .filter((parameter) => parameter && !/^v=/i.test(parameter));
    parameters.push('v=' + buildId);
    return path + '?' + parameters.join('&') + (fragment || '');
  });
}

function addBuildCheck(content, buildId) {
  const headEnd = content.indexOf('</head>');
  if (headEnd === -1) throw new Error('Cannot add build check: HTML has no </head>.');

  const checkTags =
    '  <meta name="choobara-build" content="' + buildId + '">\n' +
    '  <script src="assets/js/build-check.js?v=' + buildId + '" defer></script>\n';
  return content.slice(0, headEnd) + checkTags + content.slice(headEnd);
}

function trackedFiles() {
  return execFileSync('git', ['ls-files', '-z'], {
    cwd: ROOT,
    encoding: 'utf8'
  }).split('\0').filter(Boolean);
}

async function build() {
  const buildId = process.env.GITHUB_SHA;
  if (!buildId || !/^[a-f0-9]{40}$/i.test(buildId)) {
    throw new Error('GITHUB_SHA must contain the full commit hash.');
  }

  await rm(OUTPUT, { recursive: true, force: true });

  const files = trackedFiles();
  let copiedFiles = 0;
  for (const relativePath of files) {
    if (relativePath.split('/').some((part) => part.startsWith('.'))) continue;

    const sourcePath = join(ROOT, ...relativePath.split('/'));
    const outputPath = join(OUTPUT, ...relativePath.split('/'));
    await mkdir(dirname(outputPath), { recursive: true });

    if (TEXT_EXTENSIONS.has(extname(relativePath).toLowerCase())) {
      const source = await readFile(sourcePath, 'utf8');
      let output = versionResources(source, buildId);
      const isPage =
        relativePath === 'index.html' || relativePath.startsWith('pages/');
      if (isPage && extname(relativePath).toLowerCase() === '.html') {
        output = addBuildCheck(output, buildId);
      }
      await writeFile(outputPath, output, 'utf8');
    } else {
      await copyFile(sourcePath, outputPath);
    }
    copiedFiles += 1;
  }

  await writeFile(
    join(OUTPUT, 'build-version.json'),
    JSON.stringify({ version: buildId }) + '\n',
    'utf8'
  );
  copiedFiles += 1;

  console.log('Built ' + copiedFiles + ' files with asset version ' + buildId.slice(0, 12) + '.');
}

build().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
