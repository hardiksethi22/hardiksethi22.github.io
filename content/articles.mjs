// Loads the writing list: external articles (metadata only) plus any Markdown
// articles in content/articles/. Files starting with "_" and files with
// `draft: true` are skipped, so a template or work in progress never ships.

import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { parseFrontMatter, wordCount } from '../scripts/lib/markdown.mjs';
import { externalArticles } from './writing.mjs';

const DEFAULT_DIR = fileURLToPath(new URL('./articles/', import.meta.url));
const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const DATE = /^\d{4}-\d{2}-\d{2}$/;

export function loadLocalArticles(dir = DEFAULT_DIR) {
  if (!existsSync(dir)) return [];
  const articles = [];
  for (const file of readdirSync(dir).sort()) {
    if (!file.endsWith('.md') || file.startsWith('_')) continue;
    const { data, body } = parseFrontMatter(readFileSync(join(dir, file), 'utf8'));
    if (data.draft === true) continue;
    const slug = data.slug || file.replace(/\.md$/, '');
    for (const key of ['title', 'date', 'summary']) {
      if (!data[key]) throw new Error(`${file}: missing front matter "${key}"`);
    }
    if (!SLUG.test(slug)) throw new Error(`${file}: slug "${slug}" must be lowercase words separated by hyphens`);
    if (!DATE.test(data.date)) throw new Error(`${file}: date must be YYYY-MM-DD`);
    articles.push({
      kind: 'local',
      slug,
      title: data.title,
      date: data.date,
      summary: data.summary,
      tags: Array.isArray(data.tags) ? data.tags : [],
      venue: 'This site',
      body,
      minutes: Math.max(1, Math.round(wordCount(body) / 220)),
    });
  }
  return articles;
}

export function allArticles(dir = DEFAULT_DIR) {
  const external = externalArticles.map((article) => ({ kind: 'external', ...article }));
  return [...external, ...loadLocalArticles(dir)].sort((a, b) => b.date.localeCompare(a.date));
}
