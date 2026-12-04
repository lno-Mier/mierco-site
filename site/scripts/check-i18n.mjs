// Translation and output checks (TC-03, TC-05).
//   node scripts/check-i18n.mjs            → errors for missing keys / wrong lang; TODO only reported
//   node scripts/check-i18n.mjs --release  → TODO placeholders are errors too
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const release = process.argv.includes('--release');
const root = fileURLToPath(new URL('..', import.meta.url));
const langs = ['kk', 'ru', 'en'];
const errors = [];
const warnings = [];

// 1. Same key structure in every language (objects and arrays), compared with English.
function shape(value, prefix = '') {
  if (Array.isArray(value)) return value.flatMap((v, i) => shape(v, `${prefix}[${i}]`));
  if (value && typeof value === 'object') return Object.entries(value).flatMap(([k, v]) => shape(v, prefix ? `${prefix}.${k}` : k));
  return [prefix];
}

for (const dir of ['i18n', 'data']) {
  const files = Object.fromEntries(langs.map((l) => [l, JSON.parse(readFileSync(join(root, 'src', dir, `${l}.json`), 'utf8'))]));
  const reference = new Set(shape(files.en));
  for (const l of langs) {
    const keys = new Set(shape(files[l]));
    for (const k of reference) if (!keys.has(k)) errors.push(`src/${dir}/${l}.json: missing "${k}"`);
    for (const k of keys) if (!reference.has(k)) errors.push(`src/${dir}/${l}.json: extra "${k}" (not in en.json)`);
    const todos = shape(files[l]).filter((k) => {
      const v = k.split(/\.|\[|\]\.?/).filter(Boolean).reduce((o, p) => o?.[p], files[l]);
      return typeof v === 'string' && v.includes('TODO');
    });
    if (todos.length) (release ? errors : warnings).push(`src/${dir}/${l}.json: ${todos.length} TODO placeholder(s)`);
  }
}

// 2. Built HTML: lang attribute, unique titles, one h1, hreflang alternates, no TODO in release.
const dist = join(root, 'dist');
function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? walk(path) : path.endsWith('.html') ? [path] : [];
  });
}

if (existsSync(dist)) {
  const titles = new Map();
  let pages = 0;
  for (const file of walk(dist)) {
    pages++;
    const rel = relative(dist, file).replaceAll('\\', '/');
    const html = readFileSync(file, 'utf8');
    const folder = rel.split('/')[0];
    const lang = html.match(/<html[^>]*\slang="([^"]+)"/)?.[1];
    const title = html.match(/<title>([^<]*)<\/title>/)?.[1]?.trim();
    const h1 = (html.match(/<h1[\s>]/g) ?? []).length;

    if (!html.includes('charset="utf-8"')) errors.push(`${rel}: no UTF-8 charset`);
    if (!title) errors.push(`${rel}: empty <title>`);
    if (h1 !== 1) errors.push(`${rel}: ${h1} <h1> elements (expected 1)`);
    if (langs.includes(folder)) {
      if (lang !== folder) errors.push(`${rel}: lang="${lang}" but folder is /${folder}/`);
      const alternates = (html.match(/rel="alternate" hreflang=/g) ?? []).length;
      if (alternates !== 4) errors.push(`${rel}: ${alternates} hreflang links (expected 4)`);
      const key = `${folder}:${title}`;
      if (titles.has(key)) errors.push(`${rel}: duplicate title "${title}" (also ${titles.get(key)})`);
      titles.set(key, rel);
    }
    if (html.includes('TODO')) (release ? errors : warnings).push(`${rel}: contains TODO`);
  }
  console.log(`Checked ${pages} HTML files in dist/.`);
} else {
  (release ? errors : warnings).push('dist/ not found: run "npm run build" to check the generated pages');
}

for (const w of warnings) console.warn(`warning  ${w}`);
for (const e of errors) console.error(`error    ${e}`);
console.log(errors.length ? `\n${errors.length} error(s).` : '\nNo errors.');
process.exit(errors.length ? 1 : 0);
