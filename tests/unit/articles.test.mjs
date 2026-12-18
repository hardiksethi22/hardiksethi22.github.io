import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { loadLocalArticles, allArticles } from '../../content/articles.mjs';

const fixtures = (name) => fileURLToPath(new URL(`../fixtures/${name}/`, import.meta.url));

test('loads published Markdown articles and skips drafts and underscore files', () => {
  const articles = loadLocalArticles(fixtures('articles'));
  assert.equal(articles.length, 1);
  const [article] = articles;
  assert.equal(article.slug, '2026-01-02-hello-world');
  assert.equal(article.title, 'Hello world');
  assert.deepEqual(article.tags, ['testing', 'markdown']);
  assert.equal(article.kind, 'local');
  assert.ok(article.minutes >= 1);
});

test('a missing articles directory yields no articles', () => {
  assert.deepEqual(loadLocalArticles(fixtures('does-not-exist')), []);
});

test('invalid slugs and dates fail the build loudly', () => {
  assert.throws(() => loadLocalArticles(fixtures('bad-slug')), /slug/);
  assert.throws(() => loadLocalArticles(fixtures('bad-date')), /YYYY-MM-DD/);
});

test('allArticles merges external and local articles newest first', () => {
  const articles = allArticles(fixtures('articles'));
  assert.ok(articles.some((a) => a.kind === 'external'));
  assert.ok(articles.some((a) => a.kind === 'local'));
  const dates = articles.map((a) => a.date);
  assert.deepEqual(dates, [...dates].sort().reverse());
});

test('external articles never invent a URL', () => {
  for (const article of allArticles(fixtures('articles')).filter((a) => a.kind === 'external')) {
    if (article.url) assert.match(article.url, /^https:\/\//);
  }
});
