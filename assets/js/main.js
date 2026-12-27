// Site-wide behaviour: theme, navigation, years, copy and print buttons,
// and the lazy-loaded command palette. Everything degrades without JavaScript.

const root = document.documentElement;
const THEME_KEY = 'theme';

/* Years of experience, recomputed so the page never goes stale between builds. */
function completedYears(since, now = new Date()) {
  const [year, month] = since.split('-').map(Number);
  let years = now.getFullYear() - year;
  if (now.getMonth() + 1 < month) years -= 1;
  return Math.max(years, 0);
}

document.querySelectorAll('[data-years][data-since]').forEach((el) => {
  el.textContent = String(completedYears(el.dataset.since));
});

/* Theme */
const themeButton = document.querySelector('[data-theme-toggle]');

function applyTheme(theme, persist) {
  root.setAttribute('data-theme', theme);
  if (themeButton) themeButton.setAttribute('aria-label', theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
  if (persist) {
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      /* Storage can be unavailable in private modes; the choice just won't persist. */
    }
  }
}

applyTheme(root.getAttribute('data-theme') === 'light' ? 'light' : 'dark', false);

themeButton?.addEventListener('click', () => {
  applyTheme(root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark', true);
});

const media = window.matchMedia('(prefers-color-scheme: light)');
media.addEventListener?.('change', (event) => {
  let stored = null;
  try {
    stored = localStorage.getItem(THEME_KEY);
  } catch {
    /* ignore */
  }
  if (!stored) applyTheme(event.matches ? 'light' : 'dark', false);
});

/* Mobile navigation */
const nav = document.getElementById('primary-nav');
const navToggle = document.querySelector('[data-nav-toggle]');

function setNav(open, { restoreFocus = false } = {}) {
  if (!nav || !navToggle) return;
  nav.classList.toggle('is-open', open);
  navToggle.setAttribute('aria-expanded', String(open));
  navToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  if (!open && restoreFocus) navToggle.focus();
}

navToggle?.addEventListener('click', () => setNav(navToggle.getAttribute('aria-expanded') !== 'true'));

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && navToggle?.getAttribute('aria-expanded') === 'true') setNav(false, { restoreFocus: true });
});

document.addEventListener('click', (event) => {
  if (!nav?.classList.contains('is-open')) return;
  if (nav.contains(event.target) || navToggle.contains(event.target)) {
    if (event.target.closest('a')) setNav(false);
    return;
  }
  setNav(false);
});

window.matchMedia('(min-width: 55rem)').addEventListener?.('change', (event) => {
  if (event.matches) setNav(false);
});

/* Copy buttons */
const liveRegion = document.createElement('p');
liveRegion.className = 'visually-hidden';
liveRegion.setAttribute('role', 'status');
document.body.append(liveRegion);

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const field = document.createElement('textarea');
    field.value = text;
    field.setAttribute('readonly', '');
    field.className = 'visually-hidden';
    document.body.append(field);
    field.select();
    const ok = document.execCommand?.('copy') ?? false;
    field.remove();
    return ok;
  }
}

const isMac = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);

document.querySelectorAll('[data-copy]').forEach((button) => {
  const label = button.querySelector('[data-copy-text]');
  const original = label?.textContent ?? '';
  button.addEventListener('click', async () => {
    const ok = await copyText(button.dataset.copy);
    if (label) label.textContent = ok ? 'Copied' : (isMac ? 'Press ⌘C to copy' : 'Press Ctrl+C to copy');
    liveRegion.textContent = ok ? 'Email address copied to clipboard' : 'Copy failed. Select the address and copy it manually.';
    setTimeout(() => {
      if (label) label.textContent = original;
    }, 2200);
  });
});

/* Print button on the résumé page */
document.querySelectorAll('[data-print]').forEach((button) => {
  button.hidden = false;
  button.addEventListener('click', () => window.print());
});

/* Command palette (Ctrl+K / Cmd+K), loaded on first use */
document.querySelectorAll('[data-kbd]').forEach((el) => {
  el.textContent = isMac ? '⌘ K' : 'Ctrl K';
});

let palettePromise;
function openPalette(trigger) {
  palettePromise ??= import('./palette.js');
  palettePromise.then((mod) => mod.openPalette(trigger)).catch(() => {
    palettePromise = undefined;
  });
}

document.querySelectorAll('[data-palette-open]').forEach((button) => button.addEventListener('click', () => openPalette(button)));

document.addEventListener('keydown', (event) => {
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k' && !event.altKey && !event.shiftKey) {
    event.preventDefault();
    openPalette(document.activeElement);
  }
});

console.info('Hello, fellow inspector. The CSS is hand-written and there is no framework. If something looks off, tell me.');
