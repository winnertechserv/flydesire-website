/**
 * Keeps the header, menu and footer of the hand-written pages identical to the
 * generated ones. The menu is defined once in tools/template.mjs; this script
 * rewrites the corresponding regions of each hand-written page in place.
 *
 * Usage: node tools/sync-shell.mjs
 */
import { readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { nav, footer, headerActions } from './template.mjs';
import c1 from './content/countries-1.mjs';
import c2 from './content/countries-2.mjs';
import c3 from './content/countries-3.mjs';
import c4 from './content/countries-4.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const COUNTRIES = [...c1, ...c2, ...c3, ...c4];

// page file -> which menu item is highlighted
const PAGES = {
  'index.html': 'home',
  'about.html': 'about',
  'services.html': '',
  'contact.html': 'contact',
  'testimonials.html': 'stories',
  'success-stories.html': 'stories',
  'check-my-profile/index.html': ''
};

const between = (source, startRe, endTag, replacement) => {
  const start = source.search(startRe);
  if (start === -1) throw new Error('start marker not found');
  const end = source.indexOf(endTag, start);
  if (end === -1) throw new Error('end marker not found');
  return source.slice(0, start) + replacement + source.slice(end + endTag.length);
};

for (const [file, active] of Object.entries(PAGES)) {
  const path = join(ROOT, file);
  let html = await readFile(path, 'utf8');

  html = between(html, /^ *<nav class="nav" id="main-nav">/m, '</nav>', nav(active, COUNTRIES));
  html = between(html, /^ *<div class="header-actions">/m, '</div>', headerActions());
  html = between(html, /^ *<footer class="site-footer">/m, '</footer>', footer());

  await writeFile(path, html);
  console.log('synced', file);
}
