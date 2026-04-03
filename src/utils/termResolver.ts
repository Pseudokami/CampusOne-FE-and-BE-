/**
 * Term_Resolver utility
 * Derives the current academic term and school year from Manila time (Asia/Manila, UTC+8).
 * Uses Intl.DateTimeFormat — does NOT rely on device local timezone.
 */

export type TermResult = {
  term: '1st Semester' | '2nd Semester' | 'Summer' | string;
  schoolYear: string; // e.g. '2025-2026'
};

export type TrimesterConfig = {
  boundaries: Array<{ label: string; startMonth: number; endMonth: number }>;
};

export type TermResolverError = {
  message: string;
  code: 'INVALID_DATE' | 'TRIMESTER_CONFIG_ERROR';
};

/**
 * Extract month (1–12) and full year from a Date using Asia/Manila timezone.
 * Returns null if the date is invalid or Intl is unavailable.
 */
function getManilaMonthYear(date: Date): { month: number; year: number } | null {
  try {
    const formatter = new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Manila',
      month: 'numeric',
      year: 'numeric',
    });
    const parts = formatter.formatToParts(date);
    const monthPart = parts.find((p) => p.type === 'month');
    const yearPart = parts.find((p) => p.type === 'year');
    if (!monthPart || !yearPart) return null;
    const month = parseInt(monthPart.value, 10);
    const year = parseInt(yearPart.value, 10);
    if (isNaN(month) || isNaN(year)) return null;
    return { month, year };
  } catch {
    return null;
  }
}

/**
 * Resolves the current term and school year from Manila time.
 * @param now  Optional date override for testing (defaults to new Date())
 * @param trimesterConfig  Optional trimester config; if omitted, semester logic is used
 */
export function resolveTerm(
  now?: Date,
  trimesterConfig?: TrimesterConfig,
): TermResult | TermResolverError {
  const date = now ?? new Date();
  const manila = getManilaMonthYear(date);

  if (!manila) {
    return {
      message: 'Unable to determine current date. Please check your device clock.',
      code: 'INVALID_DATE',
    };
  }

  const { month, year } = manila;

  // School year logic
  // Months 6–12 → '<year>-<year+1>'
  // Months 1–5  → '<year-1>-<year>'
  const schoolYear =
    month >= 6
      ? `${year}-${year + 1}`
      : `${year - 1}-${year}`;

  // Trimester logic (when config provided)
  if (trimesterConfig) {
    const match = trimesterConfig.boundaries.find(
      (b) => month >= b.startMonth && month <= b.endMonth,
    );
    if (!match) {
      return {
        message: 'No trimester period matches the current date.',
        code: 'TRIMESTER_CONFIG_ERROR',
      };
    }
    return { term: match.label, schoolYear };
  }

  // Semester logic
  let term: '1st Semester' | '2nd Semester' | 'Summer';
  if (month >= 6 && month <= 10) {
    term = '1st Semester';
  } else if (month === 11 || month === 12 || month <= 3) {
    term = '2nd Semester';
  } else {
    // months 4–5
    term = 'Summer';
  }

  return { term, schoolYear };
}
