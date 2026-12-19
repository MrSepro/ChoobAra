// بررسی سرور-side اتصال camelRun با API سازگار با Claude Managed Agents
// اجرا: $env:CAMELRUN_API_KEY = 'cr_live_...'; node dev/camelrun.mjs
// کلید فقط از محیط خوانده می‌شود و هرگز چاپ یا ذخیره نمی‌شود.

import Anthropic from '@anthropic-ai/sdk';

const CAMELRUN_BASE_URL = 'https://run.camelai.com/anthropic';
const MODEL = 'claude-sonnet-5-5';
const TURN_TIMEOUT_MS = 120000;
const FIRST_MESSAGE = 'Reply with the single word: ready.';
const FOLLOW_UP_MESSAGE = 'Repeat the single word you sent in your previous message.';

const apiKey = (process.env.CAMELRUN_API_KEY || '').trim();
if (!apiKey) {
  console.error('CAMELRUN_API_KEY تنظیم نشده است. کلید را در محیط یا .env بگذارید و دوباره اجرا کنید.');
  process.exit(1);
}

const client = new Anthropic({ baseURL: CAMELRUN_BASE_URL, apiKey });

async function runTurn(sessionId, text) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TURN_TIMEOUT_MS);
  const replies = [];
  let idleReason = null;
  let failure = null;

  try {
    // استریم قبل از ارسال پیام باز می‌شود تا همه رویدادهای نوبت دریافت شوند.
    const stream = await client.beta.sessions.events.stream(
      sessionId,
      { event_deltas: ['agent.message'] },
      { signal: controller.signal }
    );
    await client.beta.sessions.events.send(
      sessionId,
      { events: [{ type: 'user.message', content: [{ type: 'text', text }] }] },
      { signal: controller.signal }
    );

    for await (const event of stream) {
      if (event.type === 'agent.message') {
        const reply = event.content
          .filter((block) => block.type === 'text')
          .map((block) => block.text)
          .join('');
        if (reply.trim()) replies.push(reply);
      } else if (event.type === 'session.error') {
        const detail = event.error || {};
        failure = (detail.type || 'unknown_error') + (detail.message ? ': ' + detail.message : '');
      } else if (event.type === 'session.status_idle') {
        idleReason = event.stop_reason ? event.stop_reason.type : 'unknown';
        break;
      } else if (event.type === 'session.status_terminated') {
        failure = 'session terminated before it went idle';
        break;
      }
    }
  } catch (error) {
    if (controller.signal.aborted) {
      throw new Error('پاسخی از عامل در ' + (TURN_TIMEOUT_MS / 1000) + ' ثانیه نرسید.');
    }
    throw error;
  } finally {
    clearTimeout(timer);
    controller.abort();
  }

  if (failure) throw new Error('خطای نشست: ' + failure);
  if (idleReason !== 'end_turn') {
    throw new Error('نشست بدون پایان تمیز idle شد (stop_reason: ' + idleReason + ').');
  }
  const reply = replies.join('\n').trim();
  if (!reply) throw new Error('عامل بدون agent.message به حالت idle رفت.');
  return reply;
}

async function main() {
  const environment = await client.beta.environments.create({
    name: 'choobara-camelrun-check',
    config: { type: 'cloud' },
  });
  const agent = await client.beta.agents.create({
    name: 'Choobara Helper',
    model: MODEL,
    tools: [{ type: 'agent_toolset_20260401' }],
  });
  const session = await client.beta.sessions.create({
    agent: agent.id,
    environment_id: environment.id,
  });
  console.log('نشست ساخته شد:', session.id, '| عامل camelRun:', session.camelrun_agent_key);

  const firstReply = await runTurn(session.id, FIRST_MESSAGE);
  console.log('پاسخ اول:', firstReply);

  const followUpReply = await runTurn(session.id, FOLLOW_UP_MESSAGE);
  console.log('پاسخ پیگیری:', followUpReply);

  console.log('OK — دو نوبت در همان نشست با agent.message و idle بدون خطا تمام شدند.');
}

main().catch((error) => {
  console.error('بررسی camelRun شکست خورد:', error.message || String(error));
  process.exitCode = 1;
});