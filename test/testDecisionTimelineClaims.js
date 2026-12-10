/**
 * Decision-timeline copy test
 *
 * Rule (Peter, Dec 10 2026): the site must never promise a financing decision
 * in seconds. It must say decisions come quickly, in less than 24 hours.
 *
 * Run: node test/testDecisionTimelineClaims.js
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SRC = path.join(__dirname, '..', 'src');

// Anything that promises a decision/approval in seconds or "instantly".
const BANNED = [
  /30[-\s]*sec/i, // "30 seconds", "30 sec", "30-second"
  /30[-\s]*segundos/i,
  /60[-\s]*sec/i, // "under 60 seconds"
  /<\s*30\b/, // "<30"
  /second decisions/i,
  /\bin seconds\b/i,
  /\ben segundos\b/i,
  /within minutes/i,
  /\ben minutos\b/i,
  /instant (approval|decisions?|pre[-\s]?approval|pre[-\s]?qualification)/i,
  /aprobaci[oó]n instantánea/i,
  /decisiones instantáneas/i,
];

// Echo replying to questions instantly is not a financing-decision claim.
const EXEMPT = /echo/i;

const SKIP_DIRS = new Set(['node_modules', 'widget']);
const SKIP_FILES = new Set(['types.ts']);
const TEXT_EXT = new Set(['.ts', '.tsx', '.js', '.jsx', '.json', '.css', '.html', '.md']);

function walk(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (!SKIP_DIRS.has(entry.name)) walk(full, out);
    } else if (!SKIP_FILES.has(entry.name) && TEXT_EXT.has(path.extname(entry.name))) {
      out.push(full);
    }
  }
  return out;
}

const failures = [];

for (const file of walk(SRC)) {
  const lines = fs.readFileSync(file, 'utf8').split('\n');
  lines.forEach((line, i) => {
    if (EXEMPT.test(line)) return;
    const hit = BANNED.find((re) => re.test(line));
    if (hit) {
      failures.push(
        `${path.relative(path.join(__dirname, '..'), file)}:${i + 1}  ${line.trim().slice(0, 110)}  <-- ${hit}`,
      );
    }
  });
}

const en = fs.readFileSync(path.join(SRC, 'i18n/locales/en/marketing.json'), 'utf8');
const es = fs.readFileSync(path.join(SRC, 'i18n/locales/es/marketing.json'), 'utf8');

if (!/less than 24 hours/i.test(en)) {
  failures.push('src/i18n/locales/en/marketing.json: missing "less than 24 hours"');
}
if (!/menos de 24 horas/i.test(es)) {
  failures.push('src/i18n/locales/es/marketing.json: missing "menos de 24 horas"');
}

if (failures.length) {
  console.error(`FAIL: ${failures.length} decision-timeline claim(s) found\n`);
  failures.forEach((f) => console.error('  ' + f));
  process.exit(1);
}

console.log('OK: no second-based decision claims; 24-hour wording present in both locales.');
