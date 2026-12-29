export const PAGES = [
  '/',
  '/experience/',
  '/work/',
  '/work/mcp-hub/',
  '/work/porchlight/',
  '/work/mcp-label/',
  '/open-source/',
  '/lab/',
  '/writing/',
  '/about/',
  '/resume/',
  '/contact/',
];

export const ALL_PAGES = [...PAGES, '/404.html'];

// Fails a test when the page logs console errors, throws, or a request fails.
export function watchErrors(page) {
  const errors = [];
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(`console: ${msg.text()}`);
  });
  page.on('pageerror', (error) => errors.push(`pageerror: ${error.message}`));
  page.on('requestfailed', (request) => errors.push(`requestfailed: ${request.url()}`));
  page.on('response', (response) => {
    if (response.status() >= 400 && !response.url().endsWith('/favicon.ico')) errors.push(`HTTP ${response.status()}: ${response.url()}`);
  });
  return errors;
}
