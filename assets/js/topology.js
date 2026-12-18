// Interactive lab diagram. The static text version in the page is the source
// of truth; this script only reveals the matching section on selection.

const nodes = [...document.querySelectorAll('.topo [data-topo]')];
const inspector = document.getElementById('topo-inspector');
const textVersion = document.querySelector('.topo-text');

if (nodes.length && inspector) {
  const details = new Map([...document.querySelectorAll('[data-topo-detail]')].map((el) => [el.dataset.topoDetail, el]));
  let selected = null;

  const clear = () => {
    nodes.forEach((n) => n.setAttribute('aria-pressed', 'false'));
    inspector.hidden = true;
    inspector.replaceChildren();
    selected = null;
  };

  const select = (id) => {
    const source = details.get(id);
    if (!source) return;
    const copy = source.cloneNode(true);
    copy.removeAttribute('id');
    copy.removeAttribute('aria-labelledby');
    copy.querySelectorAll('[id]').forEach((el) => el.removeAttribute('id'));
    copy.classList.remove('topo-detail');
    nodes.forEach((n) => n.setAttribute('aria-pressed', String(n.dataset.topo === id)));
    inspector.replaceChildren(...copy.childNodes);
    inspector.hidden = false;
    selected = id;
  };

  nodes.forEach((node) => {
    node.addEventListener('click', () => (selected === node.dataset.topo ? clear() : select(node.dataset.topo)));
  });

  document.querySelector('.topo')?.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && selected) clear();
  });

  // Collapse the text version once the interactive one works; it stays available.
  if (textVersion) textVersion.open = false;
  select('cloud');
}
