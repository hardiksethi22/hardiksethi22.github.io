import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseFrontMatter, renderMarkdown, wordCount } from '../../scripts/lib/markdown.mjs';

test('parseFrontMatter reads strings, arrays and booleans', () => {
  const { data, body } = parseFrontMatter('---\ntitle: "Hello"\ntags: [a, "b c"]\ndraft: true\n---\nBody text');
  assert.deepEqual(data, { title: 'Hello', tags: ['a', 'b c'], draft: true });
  assert.equal(body, 'Body text');
});

test('parseFrontMatter returns the whole source when there is no front matter', () => {
  const { data, body } = parseFrontMatter('Just text');
  assert.deepEqual(data, {});
  assert.equal(body, 'Just text');
});

test('headings are shifted down so the page keeps a single h1', () => {
  assert.equal(renderMarkdown('# Title\n\n## Sub'), '<h2>Title</h2>\n<h3>Sub</h3>');
});

test('paragraphs, emphasis, strong and inline code render', () => {
  assert.equal(renderMarkdown('One **bold** and *em* and `code`.\nSame paragraph.'), '<p>One <strong>bold</strong> and <em>em</em> and <code>code</code>. Same paragraph.</p>');
});

test('lists and block quotes render', () => {
  assert.equal(renderMarkdown('- a\n- b'), '<ul><li>a</li><li>b</li></ul>');
  assert.equal(renderMarkdown('1. a\n2. b'), '<ol><li>a</li><li>b</li></ol>');
  assert.equal(renderMarkdown('> quoted\n> text'), '<blockquote>quoted text</blockquote>');
});

test('fenced code is escaped and not interpreted', () => {
  assert.equal(renderMarkdown('```js\nconst a = "<b>";\n```'), '<pre><code class="language-js">const a = &quot;&lt;b&gt;&quot;;</code></pre>');
});

test('inline code content is not parsed as Markdown', () => {
  assert.equal(renderMarkdown('`**x**`'), '<p><code>**x**</code></p>');
});

test('raw HTML is escaped, never passed through', () => {
  const out = renderMarkdown('<script>alert(1)</script>\n\n<img src=x onerror=alert(1)>');
  assert.ok(!out.includes('<script'));
  assert.ok(!out.includes('<img'));
  assert.match(out, /&lt;script&gt;/);
});

test('unsafe link schemes are dropped but the label is kept', () => {
  assert.equal(renderMarkdown('[x](javascript:alert)'), '<p>x</p>');
  assert.equal(renderMarkdown('[x](data:text/html,hi)'), '<p>x</p>');
  assert.ok(!renderMarkdown('[x](javascript:alert(1))').includes('href'));
  assert.ok(!renderMarkdown('[x](JaVaScRiPt:alert)').includes('href'));
});

test('safe links render, and external links get rel attributes', () => {
  assert.equal(renderMarkdown('[a](https://example.com/?q=1&r=2)'), '<p><a href="https://example.com/?q=1&amp;r=2" rel="noopener noreferrer">a</a></p>');
  assert.equal(renderMarkdown('[b](/writing/)'), '<p><a href="/writing/">b</a></p>');
});

test('wordCount counts words in the body', () => {
  assert.equal(wordCount('one two  three\nfour'), 4);
});
