// Patterns for contact numbers. Shared by the repository privacy scan and the
// résumé PDF generator so neither can publish a phone number.
export const phoneRules = [
  { name: 'international phone number', pattern: /(?<![\w.])\+\d{1,3}[\s-]?\d[\d\s-]{8,}\d/g },
  { name: 'ten-digit mobile number', pattern: /(?<![\d.-])[6-9]\d{9}(?![\d.-])/g },
  { name: 'US phone number', pattern: /\(\d{3}\)\s?\d{3}-\d{4}/g },
];
