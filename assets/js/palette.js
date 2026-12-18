// Command palette: a native <dialog> with a combobox and listbox.
// The index is fetched from /assets/data/search.json the first time it opens.

const ICON_SEARCH =
  '<svg class="icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>';

// Site root derived from this module's URL, so the site works from any base path.
const ROOT = new URL('../../', import.meta.url);
const toUrl = (url) => (url.startsWith('/') ? new URL(url.slice(1), ROOT).href : url);

const ACTIONS = [
  {
    group: 'Actions',
    title: 'Switch theme',
    desc: 'Toggle between light and dark',
    keywords: 'dark light appearance mode',
    run: () => document.querySelector('[data-theme-toggle]')?.click(),
  },
];

let dialog;
let input;
let list;
let entries = [];
let visible = [];
let active = 0;
let returnFocus = null;
let loaded = false;

function tokens(query) {
  return query.toLowerCase().split(/\s+/).filter(Boolean);
}

function score(entry, words) {
  const title = entry.title.toLowerCase();
  const rest = `${entry.desc} ${entry.keywords ?? ''} ${entry.group}`.toLowerCase();
  let total = 0;
  for (const word of words) {
    if (title.startsWith(word)) total += 4;
    else if (title.includes(word)) total += 3;
    else if (rest.includes(word)) total += 1;
    else return 0;
  }
  return total;
}

function filter(query) {
  const words = tokens(query);
  if (!words.length) return entries;
  return entries
    .map((entry) => ({ entry, s: score(entry, words) }))
    .filter((item) => item.s > 0)
    .sort((a, b) => b.s - a.s)
    .map((item) => item.entry);
}

function render() {
  list.replaceChildren();
  visible = filter(input.value);
  active = Math.min(active, Math.max(visible.length - 1, 0));
  if (!visible.length) {
    const empty = document.createElement('li');
    empty.className = 'palette-empty';
    empty.setAttribute('role', 'presentation');
    empty.textContent = 'No matches. Try a project, technology or page name. Have you tried turning it off and on again?';
    list.append(empty);
    input.removeAttribute('aria-activedescendant');
    return;
  }
  let group = '';
  visible.forEach((entry, index) => {
    if (entry.group !== group) {
      group = entry.group;
      const heading = document.createElement('li');
      heading.className = 'palette-group';
      heading.setAttribute('role', 'presentation');
      heading.textContent = group;
      list.append(heading);
    }
    const item = document.createElement('li');
    item.id = `palette-opt-${index}`;
    item.className = 'palette-item';
    item.setAttribute('role', 'option');
    item.setAttribute('aria-selected', String(index === active));
    const title = document.createElement('span');
    title.textContent = entry.external ? `${entry.title} ↗` : entry.title;
    const desc = document.createElement('small');
    desc.textContent = entry.desc;
    item.append(title, desc);
    item.addEventListener('click', () => choose(index));
    item.addEventListener('mousemove', () => setActive(index, false));
    list.append(item);
  });
  input.setAttribute('aria-activedescendant', `palette-opt-${active}`);
}

function setActive(index, scroll = true) {
  if (!visible.length) return;
  active = (index + visible.length) % visible.length;
  list.querySelectorAll('[role="option"]').forEach((el, i) => el.setAttribute('aria-selected', String(i === active)));
  const current = document.getElementById(`palette-opt-${active}`);
  input.setAttribute('aria-activedescendant', `palette-opt-${active}`);
  if (scroll) current?.scrollIntoView({ block: 'nearest' });
}

function choose(index) {
  const entry = visible[index];
  if (!entry) return;
  dialog.close();
  if (entry.run) {
    entry.run();
    return;
  }
  if (entry.external) {
    if (entry.url.startsWith('mailto:')) window.location.href = entry.url;
    else window.open(entry.url, '_blank', 'noopener,noreferrer');
    return;
  }
  window.location.href = toUrl(entry.url);
}

function build() {
  dialog = document.createElement('dialog');
  dialog.className = 'palette';
  dialog.setAttribute('aria-label', 'Command menu');
  dialog.innerHTML = `
    <div class="palette-field">${ICON_SEARCH}
      <input class="palette-input" type="text" role="combobox" aria-expanded="true" aria-controls="palette-list" aria-autocomplete="list"
        aria-label="Search the site" placeholder="Search pages, projects, writing…" autocomplete="off" autocapitalize="off" spellcheck="false">
    </div>
    <ul class="palette-list" id="palette-list" role="listbox" aria-label="Results"></ul>
    <div class="palette-foot" aria-hidden="true"><span>↑↓ navigate</span><span>Enter open</span><span>Esc close</span></div>`;
  document.body.append(dialog);
  input = dialog.querySelector('input');
  list = dialog.querySelector('ul');

  input.addEventListener('input', () => {
    active = 0;
    render();
  });
  input.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActive(active + 1);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActive(active - 1);
    } else if (event.key === 'Enter') {
      event.preventDefault();
      choose(active);
    } else if (event.key === 'Home' && !input.value) {
      event.preventDefault();
      setActive(0);
    } else if (event.key === 'End' && !input.value) {
      event.preventDefault();
      setActive(visible.length - 1);
    }
  });
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener('close', () => {
    if (returnFocus && document.contains(returnFocus)) returnFocus.focus();
  });
}

async function load() {
  if (loaded) return;
  try {
    const response = await fetch(new URL('assets/data/search.json', ROOT));
    const data = await response.json();
    entries = [...ACTIONS, ...data];
    loaded = true;
  } catch {
    entries = [...ACTIONS];
  }
}

export async function openPalette(trigger) {
  if (!dialog) build();
  if (dialog.open) return;
  returnFocus = trigger instanceof HTMLElement ? trigger : null;
  await load();
  input.value = '';
  active = 0;
  render();
  dialog.showModal();
  input.focus();
}
