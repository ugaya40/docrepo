// Default font stack applied when no custom font is set. Matches Tailwind v4's
// default `--font-sans`, so an empty setting renders exactly as before.
export const DEFAULT_FONT_STACK =
  'ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji"';

// CSS generic family keywords must stay unquoted, otherwise they are treated as
// a literal family name lookup instead of the generic family.
const GENERIC_FAMILIES = new Set([
  'serif',
  'sans-serif',
  'monospace',
  'cursive',
  'fantasy',
  'system-ui',
  'ui-serif',
  'ui-sans-serif',
  'ui-monospace',
  'ui-rounded',
  'math',
  'emoji',
  'fangsong',
]);

const quoteToken = (token: string): string => {
  const bare = token.replace(/^["']|["']$/g, '').trim();
  if (!bare) return '';
  if (GENERIC_FAMILIES.has(bare.toLowerCase())) return bare.toLowerCase();
  return `"${bare.replace(/"/g, '\\"')}"`;
};

// Turns raw user input (comma-separated font names) into a CSS font-family value,
// always falling back to the default stack. Empty input returns the default stack.
export const resolveFontFamily = (input: string): string => {
  const families = input
    .split(',')
    .map(quoteToken)
    .filter(Boolean);

  return families.length > 0
    ? `${families.join(', ')}, ${DEFAULT_FONT_STACK}`
    : DEFAULT_FONT_STACK;
};
