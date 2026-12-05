const MIN_DESCRIPTION_LENGTH = 150;
const MAX_DESCRIPTION_LENGTH = 155;

function ensureSentence(text: string): string {
  const trimmed = text.trim();
  if (!trimmed) {
    return '';
  }

  const capitalized = trimmed.charAt(0).toUpperCase() + trimmed.slice(1);
  return /[.!?]$/.test(capitalized) ? capitalized : `${capitalized}.`;
}

function clampToSearchLength(text: string): string {
  const normalized = text.replace(/\s+/g, ' ').trim();
  let result = normalized;

  if (result.length < MIN_DESCRIPTION_LENGTH) {
    const filler = ' Free, private, and easy to use on any device.';
    while (result.length < MIN_DESCRIPTION_LENGTH) {
      result += filler;
    }
  }

  if (result.length <= MAX_DESCRIPTION_LENGTH) {
    return result;
  }

  const slice = result.slice(0, MAX_DESCRIPTION_LENGTH);
  const lastSpace = slice.lastIndexOf(' ');

  return lastSpace >= MIN_DESCRIPTION_LENGTH ? slice.slice(0, lastSpace) : slice;
}

export function buildToolMetaDescription(input: { name?: string; description?: string; category?: string }): string {
  const name = input.name?.trim() || 'tool';
  const category = input.category?.trim();
  const base = ensureSentence(input.description ?? '');

  const parts = [
    base,
    `Use the free ${name} tool on Allinonekit${category ? ` in the ${category} category` : ''} for quick, reliable results right in your browser.`,
    'It runs entirely on your device, so your data stays private and is never uploaded to a server.',
    'No sign-up, no tracking, and no installation are required.',
  ].filter(Boolean);

  return clampToSearchLength(parts.join(' '));
}
