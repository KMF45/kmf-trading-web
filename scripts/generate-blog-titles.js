/**
 * Collects translated article titles and descriptions so the blog index and
 * "related" links can show them in the reader's language, plus a small
 * slug -> category map for the covers. Re-run after adding an article:
 *   node scripts/generate-blog-titles.js
 */
import { readdirSync, readFileSync, writeFileSync, mkdirSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const out = join(root, 'src/i18n/blogTitles');
mkdirSync(out, { recursive: true });

const unq = (s) => s && s.replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&amp;/g, '&');
const prop = (src, name) => {
  const m = src.match(new RegExp(`\\n\\s+${name}=(?:"([^"]*)"|\\{"((?:[^"\\\\]|\\\\.)*)"\\}|\\{'((?:[^'\\\\]|\\\\.)*)'\\}|\\{\`([^\`]*)\`\\})`));
  if (!m) return null;
  return unq(m[1]) ?? m.slice(2).find(Boolean)?.replace(/\\(.)/g, '$1') ?? null;
};
const konst = (src, name) => {
  const m = src.match(new RegExp(`const ${name} =\\s*(?:"((?:[^"\\\\]|\\\\.)*)"|'((?:[^'\\\\]|\\\\.)*)')`));
  return m ? (m[1] ?? m[2]).replace(/\\(.)/g, '$1') : null;
};

for (const lang of ['ro', 'de', 'fr']) {
  const map = {};
  const dir = join(root, 'src/pages/blog', lang);
  for (const f of readdirSync(dir).sort()) {
    const src = readFileSync(join(dir, f), 'utf8');
    const custom = !src.includes('<BlogArticleLayout');
    const slug = custom ? 'best-free-trading-journal-app-android-2026' : prop(src, 'slug');
    const t = custom ? konst(src, 'PAGE_TITLE')?.replace(/ \| K\.M\.F\.$/, '') : prop(src, 'title');
    const d = custom ? konst(src, 'PAGE_DESC') || konst(src, 'PAGE_DESCRIPTION') : prop(src, 'metaDescription');
    if (!slug || !t) { console.warn(`skip ${lang}/${f}`); continue; }
    map[slug] = d ? { t, d } : { t };
  }
  writeFileSync(join(out, `${lang}.json`), `${JSON.stringify(map, null, 1)}\n`);
  console.log(lang, Object.keys(map).length, 'no desc:', Object.values(map).filter((x) => !x.d).length);
}

const blog = readFileSync(join(root, 'src/pages/BlogPage.jsx'), 'utf8');
const kinds = {};
for (const m of blog.matchAll(/slug: '([^']+)',[\s\S]*?category: '([^']+)'/g)) {
  if (m[0].split('slug:').length === 2) kinds[m[1]] = m[2].toLowerCase().replace(/\s+/g, '-');
}
writeFileSync(join(root, 'src/data/blogKinds.json'), `${JSON.stringify(kinds, null, 1)}\n`);
console.log('kinds', Object.keys(kinds).length);
