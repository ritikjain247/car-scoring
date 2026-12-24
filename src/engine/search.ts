/**
 * Multi-token, order-independent search helper for car models and variants.
 *
 * Splits the query on whitespace and requires EVERY token to match somewhere
 * across the provided fields, e.g. "3xo tc" matches "Mahindra XUV 3XO Turbo TC AX5L".
 */
function normalizeSearchText(raw: string): string {
  return raw
    .toLowerCase()
    .replace(/\+/g, ' plus ')
    .replace(/\(o\)/g, ' o ')
    .replace(/[^\w\s-]/g, ' ')
    .replace(/_/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function escapeRegExp(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export function matchesSearchQuery(
  query: string,
  ...fields: Array<string | number | undefined | null>
): boolean {
  const normalizedQuery = normalizeSearchText(query);
  if (!normalizedQuery) return true;

  const tokens = normalizedQuery.split(' ').filter(Boolean);
  if (tokens.length === 0) return true;

  const rawHay = fields
    .filter((f): f is string | number => f !== undefined && f !== null && f !== '')
    .map((f) => String(f).toLowerCase())
    .join(' ');
  const normalizedHay = normalizeSearchText(rawHay);
  const compactHay = normalizedHay.replace(/[^a-z0-9]/g, '');

  return tokens.every((token) => {
    const compactToken = token.replace(/[^a-z0-9]/g, '');

    // Direct match on exact raw text handles hyphens/plus symbols like "e-cvt" or "zxi+"
    if (token.length <= 2) {
      // Short tokens (e.g., "tc", "mt", "ev", "at") match at a word start
      // so "tc" matches "TC" / "Turbo TC" without falsely matching "Hatchback".
      const wordStartRe = new RegExp(`(?:^|[^a-z0-9])${escapeRegExp(token)}`);
      return wordStartRe.test(normalizedHay) || wordStartRe.test(rawHay);
    }

    if (normalizedHay.includes(token) || rawHay.includes(token)) {
      return true;
    }

    // Fallback for joined tokens like "xuv3xo" or "htko"
    if (compactToken.length >= 3 && compactHay.includes(compactToken)) {
      return true;
    }

    return false;
  });
}
