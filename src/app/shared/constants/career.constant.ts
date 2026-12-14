export const CAREER_START = new Date(2021, 6, 1);

export function countCareerYears(since: Date = CAREER_START): number {
  const ms = Date.now() - since.getTime();
  return Math.max(1, Math.floor(ms / (365.25 * 24 * 60 * 60 * 1000)));
}
