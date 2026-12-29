import { test } from 'node:test';
import assert from 'node:assert/strict';
import { collectPages, outputPath, searchIndex } from '../../scripts/build.mjs';

test('outputPath maps URL paths to files GitHub Pages can serve', () => {
  assert.equal(outputPath('/'), 'index.html');
  assert.equal(outputPath('/work/'), 'work/index.html');
  assert.equal(outputPath('/work/porchlight/'), 'work/porchlight/index.html');
  assert.equal(outputPath('/404.html'), '404.html');
});

test('every page has a unique path, a title and a description', () => {
  const pages = collectPages();
  const paths = pages.map((p) => p.path);
  assert.equal(new Set(paths).size, paths.length);
  for (const page of pages) {
    assert.ok(page.title, `${page.path} needs a title`);
    assert.ok(page.description && page.description.length > 40, `${page.path} needs a real description`);
    assert.ok(page.description.length <= 160, `${page.path} description is too long`);
  }
});

test('the homepage and the planned sections all exist', () => {
  const paths = new Set(collectPages().map((p) => p.path));
  for (const expected of ['/', '/experience/', '/work/', '/work/mcp-hub/', '/work/porchlight/', '/work/mcp-label/', '/open-source/', '/lab/', '/writing/', '/about/', '/resume/', '/contact/', '/404.html']) {
    assert.ok(paths.has(expected), `missing ${expected}`);
  }
});

test('search index entries are well formed', () => {
  const entries = searchIndex();
  assert.ok(entries.length > 20);
  for (const entry of entries) {
    assert.ok(entry.group && entry.title && entry.url, JSON.stringify(entry));
    assert.ok(/^(\/|https:\/\/|mailto:)/.test(entry.url), `bad url ${entry.url}`);
  }
});

test('generated pages use document-relative URLs so any base path works', async () => {
  const { relativizeUrls } = await import('../../templates/layout.mjs');
  const markup = '<a href="/">h</a><a href="/work/">w</a><link href="/assets/css/site.css"><img src="/a.webp"><a href="https://x.dev/">e</a><a href="//cdn.x/y">p</a><a href="#top">t</a>';
  assert.equal(
    relativizeUrls(markup, '/'),
    '<a href="./">h</a><a href="./work/">w</a><link href="./assets/css/site.css"><img src="./a.webp"><a href="https://x.dev/">e</a><a href="//cdn.x/y">p</a><a href="#top">t</a>',
  );
  assert.match(relativizeUrls('<a href="/lab/">l</a>', '/work/'), /href="\.\.\/lab\/"/);
  assert.match(relativizeUrls('<a href="/lab/">l</a>', '/work/porchlight/'), /href="\.\.\/\.\.\/lab\/"/);
  assert.match(relativizeUrls('<a href="/lab/">l</a>', '/about.html'), /href="\.\/lab\/"/);
});

test('the 404 page keeps root-relative URLs because it is served at any depth', async () => {
  const { relativizeUrls } = await import('../../templates/layout.mjs');
  assert.equal(relativizeUrls('<a href="/">h</a>', '/404.html'), '<a href="/">h</a>');
});

test('no built page except 404 has a root-relative href or src', async () => {
  const { readFileSync } = await import('node:fs');
  for (const page of collectPages()) {
    if (page.path === '/404.html') continue;
    const html = readFileSync(new URL(`../../${outputPath(page.path)}`, import.meta.url), 'utf8');
    assert.doesNotMatch(html, /\s(?:href|src)="\/(?!\/)/, `${page.path} has a root-relative URL`);
  }
});
