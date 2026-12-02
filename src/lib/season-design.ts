const TRUTHY = new Set(["true", "yes", "1", "on"]);
const FALSY = new Set(["false", "no", "0", "off", ""]);

export const HAUL_BOOK_TRUCK_EVENT = "haul:book-truck";

/**
 * Seasonal (Christmas) chrome for the marketing site.
 * Set `NEXT_PUBLIC_USERSEASONDESIGN` (client) or `USERSEASONDESIGN` (server) to
 * `true` / `yes` / `1` to enable; `false` / `no` / `0` or unset to disable.
 */
export function isSeasonDesignEnabled(
  env: Record<string, string | undefined> = process.env,
): boolean {
  const raw =
    env.NEXT_PUBLIC_USERSEASONDESIGN?.trim() ??
    env.USERSEASONDESIGN?.trim() ??
    "";
  const value = raw.toLowerCase();
  if (TRUTHY.has(value)) return true;
  if (FALSY.has(value) || value === "") return false;
  return false;
}