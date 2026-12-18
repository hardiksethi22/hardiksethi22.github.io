import { createHash } from 'node:crypto';

export const RESUME_PDF = 'assets/resume/Hardik-Sethi-Resume.pdf';
export const RESUME_HASH_FILE = 'assets/resume/Hardik-Sethi-Resume.source.sha256';

// Hash of the résumé article text. The PDF is generated from this content, so a
// changed hash means the committed PDF is stale. Includes the years of
// experience, so the PDF also goes stale on each work anniversary.
export function resumeSourceHash(pageHtml) {
  const match = pageHtml.match(/<article class="resume"[\s\S]*?<\/article>/);
  if (!match) throw new Error('Résumé article not found in the résumé page');
  const text = match[0].replace(/\s+/g, ' ').replace(/> </g, '><').trim();
  return createHash('sha256').update(text).digest('hex');
}
