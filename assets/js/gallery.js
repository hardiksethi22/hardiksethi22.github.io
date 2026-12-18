// Screenshot lightbox. Without JavaScript each thumbnail is a plain link to the image.

const links = [...document.querySelectorAll('a[data-gallery]')];

if (links.length) {
  let dialog;
  let image;
  let titleEl;
  let captionEl;
  let index = 0;
  let opener = null;

  const show = (i) => {
    index = (i + links.length) % links.length;
    const link = links[index];
    const thumb = link.querySelector('img');
    image.src = link.getAttribute('href');
    image.alt = thumb?.alt ?? '';
    titleEl.textContent = `${link.dataset.title} (${index + 1} of ${links.length})`;
    captionEl.textContent = link.dataset.caption;
  };

  const build = () => {
    dialog = document.createElement('dialog');
    dialog.className = 'lightbox';
    dialog.setAttribute('aria-labelledby', 'lightbox-title');
    dialog.innerHTML = `
      <div class="lightbox-bar">
        <strong id="lightbox-title"></strong>
        <span>
          <button type="button" class="btn btn-ghost btn-sm" data-prev>Previous</button>
          <button type="button" class="btn btn-ghost btn-sm" data-next>Next</button>
          <button type="button" class="btn btn-outline btn-sm" data-close>Close</button>
        </span>
      </div>
      <div class="lightbox-body"><img width="1440" height="900" alt=""><p></p></div>`;
    document.body.append(dialog);
    image = dialog.querySelector('img');
    titleEl = dialog.querySelector('#lightbox-title');
    captionEl = dialog.querySelector('p');
    dialog.querySelector('[data-prev]').addEventListener('click', () => show(index - 1));
    dialog.querySelector('[data-next]').addEventListener('click', () => show(index + 1));
    dialog.querySelector('[data-close]').addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', (event) => {
      if (event.target === dialog) dialog.close();
    });
    dialog.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowLeft') show(index - 1);
      if (event.key === 'ArrowRight') show(index + 1);
    });
    dialog.addEventListener('close', () => opener?.focus());
  };

  links.forEach((link, i) => {
    link.addEventListener('click', (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
      event.preventDefault();
      if (!dialog) build();
      opener = link;
      show(i);
      dialog.showModal();
      dialog.querySelector('[data-close]').focus();
    });
  });
}
