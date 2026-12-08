export const TRIAL_DAYS = 7;
const DAY = 24 * 60 * 60 * 1000;

export function trialEnds(createdAt: string | Date | null | undefined): number | null {
  if (!createdAt) return null;
  const start = new Date(createdAt).getTime();
  if (!Number.isFinite(start)) return null;
  return start + TRIAL_DAYS * DAY;
}

export function trialDaysLeft(createdAt: string | Date | null | undefined, now = Date.now()): number {
  const ends = trialEnds(createdAt);
  if (ends === null) return TRIAL_DAYS;
  return Math.max(0, Math.ceil((ends - now) / DAY));
}

export function trialExpired(createdAt: string | Date | null | undefined, now = Date.now()): boolean {
  const ends = trialEnds(createdAt);
  return ends !== null && ends <= now;
}
