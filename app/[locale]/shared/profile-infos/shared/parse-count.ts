/** Plain digits or groups like "1,234", not followed by more digits or a single letter like K or M */
const countRegex =
  /^\s*(\d{1,3}(?:,\d{3})+|\d+)(?![\d,]|\.\d|\s*(?:[a-z]\b|\d))/i;

/**
 * Extracts the number from a scraped English text such as "13", "500+ connections" or
 * "1,234 posts". Throws if the number is missing, zero or abbreviated (e.g. "12.3K posts"),
 * because saving a wrong count is worse than keeping the previous one.
 */
export function parseCount(rawText: string | null): number {
  const digits = countRegex.exec(rawText ?? "")?.[1];
  const count = Number(digits?.replaceAll(",", ""));

  if (!count) {
    throw new Error(`Failed to extract count (${rawText} unexpected)`);
  }

  return count;
}
