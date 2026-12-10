import { spawnSync } from 'node:child_process';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('..', import.meta.url));

function run(command, args, captureOutput) {
  const result = spawnSync(command, args, {
    cwd: ROOT,
    encoding: 'utf8',
    stdio: captureOutput ? ['ignore', 'pipe', 'pipe'] : 'inherit'
  });

  if (result.error) throw result.error;
  if (result.status !== 0) {
    const details = captureOutput ? result.stderr.trim() : '';
    throw new Error(details || command + ' failed with exit code ' + result.status + '.');
  }

  return captureOutput ? result.stdout.trim() : '';
}

function branchDivergence() {
  const counts = run('git', ['rev-list', '--left-right', '--count', 'HEAD...@{u}'], true)
    .split(/\s+/)
    .map(Number);
  return { ahead: counts[0], behind: counts[1] };
}

function publish() {
  if (run('git', ['status', '--porcelain'], true)) {
    throw new Error('Uncommitted changes found. Review and commit them before pushing.');
  }

  run(process.execPath, [join(ROOT, 'dev', 'check.mjs')], false);

  const upstream = run(
    'git',
    ['rev-parse', '--abbrev-ref', '--symbolic-full-name', '@{u}'],
    true
  );
  if (!upstream) throw new Error('This branch has no upstream configured.');

  run('git', ['fetch', '--quiet'], false);

  const beforePush = branchDivergence();
  if (beforePush.behind > 0) {
    throw new Error('The branch is behind ' + upstream + '. Sync it before pushing.');
  }
  if (beforePush.ahead === 0) {
    console.log('The branch is already synchronized with ' + upstream + '.');
    return;
  }

  run('git', ['push'], false);
  run('git', ['fetch', '--quiet'], false);

  const afterPush = branchDivergence();
  if (afterPush.ahead !== 0 || afterPush.behind !== 0) {
    throw new Error('Push completed, but the branch is not synchronized with ' + upstream + '.');
  }
  if (run('git', ['status', '--porcelain'], true)) {
    throw new Error('Push completed, but the working tree is not clean.');
  }

  console.log('Pushed successfully; the branch is synchronized with ' + upstream + '.');
}

try {
  publish();
} catch (error) {
  console.error('Push aborted: ' + error.message);
  process.exitCode = 1;
}
