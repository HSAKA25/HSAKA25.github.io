#!/usr/bin/env node
/* Runs eval/assistant-questions.json against the assistant and prints PASS or FAIL per case.

   Offline (default): loads the site from this folder in headless Chrome with all external requests
   blocked, so only the rule-based fallback answers and results are repeatable.
   Live: also asks your deployed Worker when ASK_WORKER_URL is set.

     node scripts/eval-assistant.mjs
     ASK_MODEL=1 node scripts/eval-assistant.mjs   (lets the page download its in-browser model)
     ASK_WORKER_URL=https://portfolio-ask.<you>.workers.dev node scripts/eval-assistant.mjs

   Needs Node 22+ and Chrome or Chromium (set CHROME_PATH if it is not in the usual place). */
import { spawn } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import { extname, join, normalize, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = normalize(join(fileURLToPath(import.meta.url), '..', '..'));
const suite = JSON.parse(readFileSync(join(ROOT, 'eval', 'assistant-questions.json'), 'utf8'));
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// Words the site must never use. Read from the health workflow so they are listed in one place only.
const workflow = readFileSync(join(ROOT, '.github', 'workflows', 'portfolio-health.yml'), 'utf8');
const listed = workflow.match(/words = (\[[^\]]+\])/);
const BANNED = listed ? JSON.parse(listed[1]) : [];

const WITH_MODEL = process.env.ASK_MODEL === '1';

/* `ui` (offline only) holds the link buttons and follow-up chips shown with the last reply. */
const grade = (testCase, answer, ui) => {
  const problems = [];
  const pattern = (p) => new RegExp(suite.patterns[p] || p, 'i');
  for (const p of testCase.all || []) if (!pattern(p).test(answer)) problems.push(`missing ${p}`);
  for (const p of testCase.none || []) if (pattern(p).test(answer)) problems.push(`must not match ${p}`);
  if (ui) {
    const links = ui.links.join(' | ');
    for (const p of testCase.links || []) if (!pattern(p).test(links)) problems.push(`missing link button ${p} (got: ${links || 'none'})`);
    for (const p of testCase.noLinks || []) if (pattern(p).test(links)) problems.push(`link button must not match ${p}`);
    if (ui.chips.length < 2 || ui.chips.length > 3) problems.push(`expected 2-3 follow-up chips, got ${ui.chips.length}`);
    const chips = ui.chips.join(' | ');
    for (const p of testCase.chips || []) if (!pattern(p).test(chips)) problems.push(`missing chip ${p} (got: ${chips})`);
  }
  // A word the visitor typed may be echoed back; the assistant must not bring one in itself.
  const asked = testCase.turns.join(' ').toLowerCase();
  for (const word of BANNED) {
    if (answer.toLowerCase().includes(word.toLowerCase()) && !asked.includes(word.toLowerCase())) problems.push('uses a banned word');
  }
  return problems;
};

const report = (title, results) => {
  console.log(`\n== ${title} ==`);
  for (const r of results) {
    console.log(`${r.problems.length ? 'FAIL' : 'PASS'}  ${r.id} [${r.category}] ${r.question}`);
    if (r.problems.length) console.log(`      ${r.problems.join('; ')}\n      reply: ${r.answer.replace(/\s+/g, ' ').slice(0, 200)}`);
  }
  const passed = results.filter((r) => !r.problems.length).length;
  console.log(`${title}: ${passed}/${results.length} passed`);
  return passed === results.length;
};

const record = (c, answer, ui) => ({ id: c.id, category: c.category, question: c.turns.join(' -> '), answer, problems: grade(c, answer, ui) });

/* ---------- Offline: the real page in headless Chrome ---------- */
async function runOffline() {
  const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.jpg': 'image/jpeg', '.pdf': 'application/pdf' };
  const server = createServer((req, res) => {
    const path = normalize(join(ROOT, decodeURIComponent(req.url.split('?')[0]).replace(/\/$/, '/index.html')));
    if (!path.startsWith(ROOT + sep) || !existsSync(path)) { res.writeHead(404).end(); return; }
    res.writeHead(200, { 'Content-Type': types[extname(path)] || 'application/octet-stream' }).end(readFileSync(path));
  });
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));

  const chromePath = [process.env.CHROME_PATH, '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser']
    .find((p) => p && existsSync(p));
  if (!chromePath) throw new Error('Chrome not found. Set CHROME_PATH.');
  const profile = mkdtempSync(join(tmpdir(), 'ask-eval-'));
  const chrome = spawn(chromePath, ['--headless=new', '--disable-gpu', '--no-first-run', '--remote-debugging-port=0', `--user-data-dir=${profile}`, 'about:blank'], { stdio: 'ignore' });

  try {
    const portFile = join(profile, 'DevToolsActivePort');
    for (let i = 0; i < 100 && !existsSync(portFile); i++) await sleep(100);
    const port = readFileSync(portFile, 'utf8').split('\n')[0];
    const target = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find((t) => t.type === 'page');
    const socket = new WebSocket(target.webSocketDebuggerUrl);
    await new Promise((resolve) => { socket.onopen = resolve; });
    let id = 0;
    const waiting = new Map();
    socket.onmessage = (m) => { const d = JSON.parse(m.data); if (d.id) waiting.get(d.id)?.(d); };
    // A lost reply must fail the run, not leave it hanging.
    const send = (method, params = {}) => new Promise((resolve, reject) => {
      const timer = setTimeout(() => reject(new Error(`No reply from the browser for ${method}`)), 30000);
      waiting.set(++id, (reply) => { clearTimeout(timer); resolve(reply); });
      socket.send(JSON.stringify({ id, method, params }));
    });
    const evaluate = async (expression) => (await send('Runtime.evaluate', { expression, returnByValue: true })).result.result.value;
    const until = async (expression) => {
      for (let i = 0; i < 600; i++) { if (await evaluate(expression)) return; await sleep(50); }
      throw new Error(`Timed out waiting for: ${expression}`);
    };

    await send('Network.enable');
    if (!WITH_MODEL) await send('Network.setBlockedURLs', { urls: ['https://*'] });
    const results = [];
    for (const c of suite.cases) {
      await send('Page.navigate', { url: `http://127.0.0.1:${server.address().port}/index.html` });
      await sleep(150);
      await until(`!!document.getElementById('ask-open-btn')`);
      await evaluate(`document.getElementById('ask-open-btn').click()`);
      if (WITH_MODEL) await until(`/^Ready/.test(document.querySelector('.ask-status').textContent)`);
      for (const turn of c.turns) {
        const before = await evaluate(`document.querySelectorAll('.ask-user').length`);
        await evaluate(`(()=>{const f=document.querySelector('.ask-form');f.querySelector('input').value=${JSON.stringify(turn)};f.requestSubmit()})()`);
        await until(`document.querySelectorAll('.ask-user').length > ${before} && !document.querySelector('.ask-typing')`);
      }
      const answer = await evaluate(`(()=>{const out=[];let n=[...document.querySelectorAll('.ask-user')].pop().nextElementSibling;while(n){const copy=n.cloneNode(true);copy.querySelectorAll('button').forEach(b=>b.remove());out.push([...copy.querySelectorAll('p,li')].map(e=>e.textContent).join(' '));n=n.nextElementSibling}return out.join(' ')})()`);
      const ui = JSON.parse(await evaluate(`(()=>{const links=[];let n=[...document.querySelectorAll('.ask-user')].pop().nextElementSibling;while(n){links.push(...[...n.querySelectorAll('.ask-link')].map(b=>b.textContent));n=n.nextElementSibling}return JSON.stringify({links,chips:[...document.querySelectorAll('.ask-chips button:not(.ask-job-chip)')].map(b=>b.textContent)})})()`));
      results.push(record(c, answer, ui));
      process.stderr.write('.');
    }
    socket.close();
    return report(WITH_MODEL ? 'In-browser rules and model' : 'Offline (rule-based fallback)', results);
  } finally {
    chrome.kill();
    server.close();
    await sleep(300);
    rmSync(profile, { recursive: true, force: true });
  }
}

/* ---------- Live: the deployed Worker ---------- */
async function runLive(url) {
  const results = [];
  for (const c of suite.cases) {
    const history = [];
    let answer = '';
    for (const turn of c.turns) {
      for (let attempt = 0; attempt < 2; attempt++) {
        const response = await fetch(url, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Origin: 'https://hsaka25.github.io' },
          body: JSON.stringify({ question: turn, history: history.slice(-4) })
        });
        const data = await response.json().catch(() => ({}));
        answer = data.answer || `[HTTP ${response.status} ${data.error || ''}]`;
        if (response.status !== 429) break;
        await sleep(61000);
      }
      history.push({ role: 'user', text: turn }, { role: 'assistant', text: answer });
      await sleep(6500); // stay under 10 requests a minute
    }
    results.push(record(c, answer));
  }
  return report('Live (Gemini through your Worker)', results);
}

let ok = await runOffline();
if (process.env.ASK_WORKER_URL) ok = (await runLive(process.env.ASK_WORKER_URL)) && ok;
else console.log('\nLive run skipped: set ASK_WORKER_URL to test your deployed Worker.');
process.exit(ok ? 0 : 1);
