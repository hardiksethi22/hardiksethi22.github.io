import { test } from 'node:test';
import assert from 'node:assert/strict';
import { esc, html, plain, raw, rich, toString } from '../../scripts/lib/html.mjs';
import { dotted } from '../../templates/components.mjs';

test('esc escapes the five HTML-significant characters', () => {
  assert.equal(esc(`<a href="x" title='y'>&</a>`), '&lt;a href=&quot;x&quot; title=&#39;y&#39;&gt;&amp;&lt;/a&gt;');
});

test('html`` escapes interpolated strings', () => {
  const evil = '<script>alert(1)</script>';
  assert.equal(toString(html`<p>${evil}</p>`), '<p>&lt;script&gt;alert(1)&lt;/script&gt;</p>');
});

test('html`` leaves nested html`` and raw() output untouched', () => {
  const inner = html`<b>${'a & b'}</b>`;
  assert.equal(toString(html`<p>${inner}${raw('<i>ok</i>')}</p>`), '<p><b>a &amp; b</b><i>ok</i></p>');
});

test('html`` renders arrays and drops null, undefined and booleans', () => {
  const items = ['x', 'y'].map((v) => html`<li>${v}</li>`);
  assert.equal(toString(html`<ul>${items}</ul>`), '<ul><li>x</li><li>y</li></ul>');
  assert.equal(toString(html`[${null}${undefined}${false}${true}]`), '[]');
});

test('html`` keeps zero and empty strings predictable', () => {
  assert.equal(toString(html`${0}|${''}`), '0|');
});

test('rich() bolds **key figures** but still escapes everything else', () => {
  assert.equal(toString(html`<li>${rich('Covers **300K+** identities & **8+** systems')}</li>`), '<li>Covers <strong class="metric">300K+</strong> identities &amp; <strong class="metric">8+</strong> systems</li>');
  assert.equal(toString(rich('<img src=x onerror=alert(1)> **7**')), '&lt;img src=x onerror=alert(1)&gt; <strong class="metric">7</strong>');
  assert.equal(toString(rich('a ** b ** c')), 'a ** b ** c', 'spaced asterisks are literal text');
  assert.equal(toString(rich(raw('<i>kept</i>'))), '<i>kept</i>', 'html`` and raw() output passes through untouched');
});

test('plain() strips the bold markers for places that cannot hold markup', () => {
  assert.equal(plain('**8+** years and **99.9%** uptime'), '8+ years and 99.9% uptime');
  assert.equal(plain('nothing to strip'), 'nothing to strip');
});

test('dotted() makes separator lists wrap by whole part and leaves single values alone', () => {
  const out = toString(dotted('Java · Spring Boot · Kafka'));
  assert.equal(out.match(/class="dot"/g).length, 2, 'no separator before the first part');
  assert.equal(out.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim(), 'Java · Spring Boot · Kafka', 'the text still reads as one list');
  assert.equal(toString(dotted('since Jul 2018')), 'since Jul 2018');
});
