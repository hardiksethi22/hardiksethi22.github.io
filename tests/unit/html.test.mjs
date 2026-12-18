import { test } from 'node:test';
import assert from 'node:assert/strict';
import { esc, html, raw, toString } from '../../scripts/lib/html.mjs';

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
