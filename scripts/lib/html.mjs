// Tiny HTML templating: interpolated values are escaped unless they are
// the result of html`` or raw(), so content data can never inject markup.

class Safe {
  constructor(value) {
    this.value = value;
  }
  toString() {
    return this.value;
  }
}

const ESCAPES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };

export const esc = (value) => String(value).replace(/[&<>"']/g, (ch) => ESCAPES[ch]);

export const raw = (value) => new Safe(String(value));

// Content marks key figures with **double asterisks**. The text is escaped
// first, so <strong> is the only markup that can ever come out of it. The
// metric class keeps a figure such as 30–45/s from wrapping mid-number.
const BOLD = /\*\*(?=\S)(.+?)(?<=\S)\*\*/g;

export const rich = (value) => (value instanceof Safe ? value : new Safe(esc(value).replace(BOLD, '<strong class="metric">$1</strong>')));

// Plain-text form for places that cannot hold markup (meta tags, search index).
export const plain = (value) => String(value).replace(BOLD, '$1');

function render(value) {
  if (value === null || value === undefined || value === false || value === true) return '';
  if (value instanceof Safe) return value.value;
  if (Array.isArray(value)) return value.map(render).join('');
  return esc(value);
}

export function html(strings, ...values) {
  let out = strings[0];
  for (let i = 0; i < values.length; i += 1) {
    out += render(values[i]) + strings[i + 1];
  }
  return new Safe(out);
}

export const toString = (value) => render(value);
