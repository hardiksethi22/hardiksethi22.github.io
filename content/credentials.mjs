// Credentials are grouped by type so a course badge is never mistaken for a
// professional certification. Credential identifiers are not published, and
// issuer pages are only linked when they have been verified. Items flagged
// `resume: true` are the most relevant to backend and security roles and are
// the only courses shown on the résumé; the About page lists everything.

export const credentialGroups = [
  {
    id: 'professional',
    title: 'Professional certification',
    note: 'Exam-based vendor certification.',
    items: [
      { name: 'Oracle Certified Associate, Java SE 8 Programmer', issuer: 'Oracle', date: 'Jul 2021', status: 'Active' },
    ],
  },
  {
    id: 'courses',
    title: 'Vendor courses and skill badges',
    note: 'Completion credentials for guided courses and labs. They show structured learning, not professional certification.',
    items: [
      { name: 'Model Context Protocol: Advanced Topics', issuer: 'Anthropic', date: 'May 2026', resume: true },
      { name: 'Build intelligent agents with Agent Development Kit', issuer: 'Google', date: 'Apr 2026' },
      { name: 'Implement Cloud Security Fundamentals on Google Cloud', issuer: 'Google Cloud', date: 'Mar 2026', resume: true },
      { name: 'Develop GenAI Apps with Gemini and Streamlit', issuer: 'Google Cloud', date: 'Feb 2025' },
      { name: 'Use Machine Learning APIs on Google Cloud', issuer: 'Google Cloud', date: 'Feb 2025' },
      { name: 'Manage Kubernetes in Google Cloud', issuer: 'Google Cloud', date: 'Dec 2024', resume: true },
      { name: 'Prepare Data for ML APIs on Google Cloud', issuer: 'Google Cloud', date: 'Dec 2024' },
    ],
  },
  {
    id: 'training',
    title: 'Training courses',
    items: [{ name: 'DevOps Certification Training Course', issuer: null, date: 'Sep 2021' }],
  },
  {
    id: 'lapsed',
    title: 'Lapsed',
    note: 'Listed for completeness and not presented as active.',
    items: [{ name: 'Certified ScrumMaster (CSM)', issuer: 'Scrum Alliance', date: 'Jul 2021', status: 'Expired in 2023' }],
  },
];

export const credentialNote =
  'Credentials are self-reported from my public profile and have not been independently verified for this site.';
