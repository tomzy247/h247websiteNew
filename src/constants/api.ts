/**
 * Public API base URL. Set `NEXT_PUBLIC_API_BASE_URL` in `.env` (no trailing slash required).
 */
function normalizeBaseUrl(url: string) {
  return url.replace(/\/+$/, "");
}

const fromEnv = process.env.NEXT_PUBLIC_API_BASE_URL?.trim();

export const API_BASE_URL = normalizeBaseUrl(
  fromEnv && fromEnv.length > 0
    ? fromEnv
    : "https://devapi.haul247.co/api/v3/public"
);
