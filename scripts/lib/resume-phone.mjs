import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

// The downloadable résumé PDF is the only place the owner's phone number is
// published. It is read at PDF build time from an untracked file or the
// environment, so it is never present in tracked source or in any web page.
export const PHONE_FILE = '.resume-phone';

const PHONE_FORMAT = /^\+\d{1,3}[\s-]?\d{6,14}$/;

export function readResumePhone({ root, env = process.env }) {
  const file = join(root, PHONE_FILE);
  const value = (env.RESUME_PHONE || (existsSync(file) ? readFileSync(file, 'utf8') : '')).trim();
  if (!value) {
    throw new Error(`No phone number for the résumé PDF. Put it in the untracked ${PHONE_FILE} file or set RESUME_PHONE (format: +CC-NNNNNNNNNN).`);
  }
  if (!PHONE_FORMAT.test(value)) {
    throw new Error(`The résumé phone number must start with a country code, as in +CC-NNNNNNNNNN (check ${PHONE_FILE} or RESUME_PHONE).`);
  }
  return value;
}

export const phoneHref = (phone) => `tel:${phone.replace(/[^\d+]/g, '')}`;
