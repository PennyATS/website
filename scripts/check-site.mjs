import { readdir, readFile, stat } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const pages = (await readdir(root)).filter((file) => file.endsWith('.html'));
const errors = [];

for (const page of pages) {
  const html = await readFile(resolve(root, page), 'utf8');
  const ids = new Set([...html.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]));

  if (!/<title>[^<]+<\/title>/.test(html)) errors.push(`${page}: missing title`);
  if (!/<meta name="description"/.test(html)) errors.push(`${page}: missing description`);
  if (!/<main id="main"/.test(html)) errors.push(`${page}: missing main landmark`);
  if (!/class="mobile-menu"/.test(html)) errors.push(`${page}: missing mobile menu`);

  for (const match of html.matchAll(/\b(?:href|src)="([^"]+)"/g)) {
    const href = match[1];
    if (href.startsWith('#')) {
      if (!ids.has(href.slice(1))) errors.push(`${page}: missing anchor ${href}`);
      continue;
    }
    if (/^(?:https?:|mailto:)/.test(href)) continue;

    const [target, hash] = href.split('#');
    const local = resolve(dirname(resolve(root, page)), target);
    try {
      await stat(local);
    } catch {
      errors.push(`${page}: missing local target ${href}`);
      continue;
    }
    if (hash && target.endsWith('.html')) {
      const targetHtml = await readFile(local, 'utf8');
      if (!targetHtml.includes(`id="${hash}"`)) errors.push(`${page}: missing target anchor ${href}`);
    }
  }

  for (const match of html.matchAll(/<img\b[^>]*>/g)) {
    if (!/\balt="[^"]*"/.test(match[0])) errors.push(`${page}: image missing alt`);
  }
}

const references = (await readdir(resolve(root, 'public/design-references'))).filter((file) => file.endsWith('.png'));
if (references.length !== 11) errors.push(`Expected 11 reference images; found ${references.length}`);

if (errors.length) {
  console.error(errors.join('\n'));
  process.exitCode = 1;
} else {
  console.log(`Checked ${pages.length} pages, local links, images, metadata, and ${references.length} reference images.`);
}
