// Runs at the end of `npm run build`. A failure here stops Cloudflare from deploying.
import { existsSync, readdirSync, readFileSync, mkdtempSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import ts from 'typescript';

const errors = [];

// Load lib/templates.ts
const js = ts.transpileModule(readFileSync('lib/templates.ts', 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 },
}).outputText;
const dir = mkdtempSync(join(tmpdir(), 'yesmakr-'));
const file = join(dir, 'templates.mjs');
writeFileSync(file, js);
const { TEMPLATES, FONT_OPTIONS } = await import(pathToFileURL(file).href);
rmSync(dir, { recursive: true });
const fonts = new Set(FONT_OPTIONS.map((f) => f.id));

// Templates are internally consistent
for (const [key, t] of Object.entries(TEMPLATES)) {
  if (t.id !== key) errors.push(`template "${key}" has id "${t.id}"`);
  if (!t.palettes.some((p) => p.id === t.defaultPalette))
    errors.push(`template "${key}": default palette "${t.defaultPalette}" does not exist`);
  for (const p of t.palettes)
    if (!fonts.has(p.font)) errors.push(`template "${key}": palette "${p.id}" uses unknown font "${p.font}"`);
}

// Pages that must always be in the build
for (const f of ['index.html', 'ask.html', 'create.html', '404.html', 'privacy.html', 'valentines.html', 'sitemap.xml', 'robots.txt', 'og.png', 'og-valentines.png', 'og-bella-notte-valentines.png', 'track.js', '_redirects'])
  if (!existsSync(join('out', f))) errors.push(`out/${f} is missing`);

// Every demo page is tracked
for (const f of readdirSync('public').filter((n) => n.endsWith('.html')))
  if (!readFileSync(join('public', f), 'utf8').includes('src="/track.js"')) errors.push(`public/${f} does not load /track.js`);

// Every short link leads somewhere real
const seen = new Set();
const lines = existsSync('out/_redirects') ? readFileSync('out/_redirects', 'utf8').split('\n') : [];
for (const line of lines.map((l) => l.trim()).filter((l) => l && !l.startsWith('#'))) {
  const [from, to, status] = line.split(/\s+/);
  if (seen.has(from)) errors.push(`${from}: listed twice`);
  seen.add(from);
  if (!to || !['200', '301', '302', '307', '308'].includes(status)) {
    errors.push(`${from}: malformed redirect line`);
    continue;
  }
  if (/^https?:/.test(to)) continue;
  const url = new URL(to, 'https://yesmakr.com');
  if (url.pathname === '/ask') {
    const q = url.searchParams;
    const t = Object.hasOwn(TEMPLATES, q.get('template') ?? '') ? TEMPLATES[q.get('template')] : null;
    if (!t) errors.push(`${from}: unknown template "${q.get('template')}"`);
    else if (!t.palettes.some((p) => p.id === q.get('palette')))
      errors.push(`${from}: template "${t.id}" has no palette "${q.get('palette')}"`);
    if (!fonts.has(q.get('font'))) errors.push(`${from}: unknown font "${q.get('font')}"`);
    if (!q.get('question')) errors.push(`${from}: no question`);
  } else {
    const p = join('out', url.pathname);
    if (![p, `${p}.html`, join(p, 'index.html')].some((c) => /\.\w+$/.test(c) && existsSync(c)))
      errors.push(`${from}: target ${url.pathname} is not in the build`);
  }
}
for (const from of seen) {
  const twin = from.endsWith('/') ? from.slice(0, -1) : `${from}/`;
  if (!seen.has(twin)) errors.push(`${from}: add the matching "${twin}" line`);
}

if (errors.length) {
  console.error(`\nSite check failed:\n${errors.map((e) => `  - ${e}`).join('\n')}\n`);
  process.exit(1);
}
console.log(`Site check passed: ${Object.keys(TEMPLATES).length} templates, ${seen.size} short link lines.`);
