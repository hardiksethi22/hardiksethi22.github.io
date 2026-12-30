import { html, raw } from '../scripts/lib/html.mjs';
import { renderMarkdown } from '../scripts/lib/markdown.mjs';
import { site } from '../content/site.mjs';
import { writingNote } from '../content/writing.mjs';
import { allArticles } from '../content/articles.mjs';
import { icon, ext, link, sectionHead, tags, formatDate } from './components.mjs';

function articleLink(article) {
  if (article.kind === 'local') {
    return link(`/writing/${article.slug}/`, ['Read the article ', icon('arrow', { size: 16 })], 'text-link');
  }
  if (article.url) {
    return ext(article.url, [`Read on ${article.venue} `, icon('external', { size: 16 })], { className: 'text-link' });
  }
  return ext(site.links.linkedin, [`Find it on ${article.venue} `, icon('external', { size: 16 })], { className: 'text-link' });
}

export function articleCards({ limit, level = 3 } = {}) {
  const items = allArticles().slice(0, limit ?? undefined);
  const open = raw(`<h${level}>`);
  const close = raw(`</h${level}>`);
  return html`<ul class="rows rows-articles article-ledger">
    ${items.map((article) => html`<li class="row row-article article-row">
      <div class="article-side mono">
        <time datetime="${article.date}">${formatDate(article.date, { month: 'short' })}</time>
        <span class="status">${article.venue}</span>
        ${article.minutes ? html`<span class="muted">${article.minutes} min read</span>` : ''}
      </div>
      <div class="row-main">
        ${open}${article.kind === 'local' ? link(`/writing/${article.slug}/`, article.title) : article.title}${close}
        <p>${article.summary}</p>
        <div class="article-foot">
          ${tags(article.tags, { label: 'Topics' })}
          <p>${articleLink(article)}</p>
        </div>
      </div>
    </li>`)}
  </ul>`;
}

export function writingIndexPage() {
  const articles = allArticles();
  const pending = articles.some((a) => a.kind === 'external' && !a.url);
  return {
    path: '/writing/',
    title: 'Writing',
    description: 'Technical writing by Hardik Sethi on MCP servers and governed AI tooling, caching, and Kafka versus message queues.',
    jsonld: {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: `Writing by ${site.name}`,
      url: `${site.url}/writing/`,
      hasPart: articles.map((a) => ({
        '@type': 'Article',
        headline: a.title,
        datePublished: a.date,
        author: { '@type': 'Person', name: site.name },
        ...(a.kind === 'local' ? { url: `${site.url}/writing/${a.slug}/` } : a.url ? { url: a.url } : {}),
      })),
    },
    body: html`<section class="page-head page-head-sheet">
      <div class="container">
        ${sectionHead({
          eyebrow: 'Writing',
          title: 'Notes on systems, trade-offs and AI tooling',
          lede: 'Short, original summaries of what I have written about distributed systems and AI tool governance, with a link to the full piece.',
          id: 'writing-title',
          level: 1,
          action: ext(site.links.linkedin, [icon('linkedin', { size: 16 }), ' LinkedIn'], { className: 'text-link' }),
        })}
      </div>
    </section>
    <section class="section">
      <div class="container">
        <div class="section-rail">
          <h2 class="ref-tag ref-heading">Publications &amp; notes</h2>
          <span class="mono muted ref-meta">${articles.length} entries · newest first</span>
        </div>
        ${articleCards({ level: 3 })}
        ${pending ? html`<p class="callout writing-note">${writingNote}</p>` : ''}
        <p class="footnote">Summaries are my own. Full articles stay on their original platform.</p>
      </div>
    </section>`,
  };
}

export function articlePage(article) {
  const url = `${site.url}/writing/${article.slug}/`;
  return {
    path: `/writing/${article.slug}/`,
    title: article.title,
    description: article.summary,
    type: 'article',
    jsonld: {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: article.title,
      datePublished: article.date,
      description: article.summary,
      url,
      author: { '@type': 'Person', name: site.name, url: site.url },
    },
    body: html`<article class="article">
      <header class="page-head">
        <div class="container prose">
          <p class="eyebrow"><a href="/writing/">Writing</a></p>
          <h1 class="section-title">${article.title}</h1>
          <p class="row-meta mono"><time datetime="${article.date}">${formatDate(article.date, { month: 'long' })}</time> · ${article.minutes} min read</p>
          ${tags(article.tags, { label: 'Topics' })}
        </div>
      </header>
      <div class="container prose article-body">${raw(renderMarkdown(article.body))}</div>
      <div class="container prose"><p><a class="text-link" href="/writing/">← All writing</a></p></div>
    </article>`,
  };
}
