const ALLOWED_TAGS = new Set([
  "p",
  "strong",
  "b",
  "em",
  "i",
  "u",
  "ul",
  "ol",
  "li",
  "br",
  "h2",
  "h3",
  "h4",
  "span",
  "div",
  "a"
]);

const BLOCKED_TAG_NAMES =
  /^(script|style|iframe|object|embed|form|input|textarea|button|link|meta|base)$/i;

const HTML_TAG_PATTERN = /<\/?[a-z][\s\S]*?>/i;

export function containsHtml(value: string): boolean {
  return HTML_TAG_PATTERN.test(value);
}

export function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function normalizeAllowedTag(match: string, tagName: string): string {
  const tag = tagName.toLowerCase();

  if (BLOCKED_TAG_NAMES.test(tag) || !ALLOWED_TAGS.has(tag)) {
    return "";
  }

  if (match.startsWith("</")) {
    return `</${tag}>`;
  }

  if (tag === "br") {
    return "<br />";
  }

  if (tag === "a") {
    const hrefMatch = /\shref=(["'])(.*?)\1/i.exec(match);
    const href = hrefMatch?.[2]?.trim() ?? "";
    if (href && /^https?:\/\//i.test(href)) {
      return `<a href="${escapeHtml(href)}" target="_blank" rel="noopener noreferrer">`;
    }
    return "";
  }

  return `<${tag}>`;
}

export function sanitizeCareerJobHtml(html: string): string {
  const withoutScripts = html
    .replace(/<script[\s\S]*?<\/script>/gi, "")
    .replace(/<style[\s\S]*?<\/style>/gi, "")
    .replace(/\s(on\w+)\s*=\s*(".*?"|'.*?'|[^\s>]+)/gi, "")
    .replace(/(\s(?:href|src)\s*=\s*["']?)javascript:/gi, "$1");

  return withoutScripts.replace(
    /<\/?([a-z0-9]+)(\s[^>]*)?>/gi,
    normalizeAllowedTag
  );
}

export function descriptionToSafeHtml(description: string): string {
  const trimmed = description.trim();
  if (!trimmed) return "";

  if (containsHtml(trimmed)) {
    return sanitizeCareerJobHtml(trimmed);
  }

  return sanitizeCareerJobHtml(
    trimmed
      .split(/\n{2,}/)
      .map((paragraph) => paragraph.trim())
      .filter(Boolean)
      .map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`)
      .join("")
  );
}

export function requirementsToSafeHtml(requirements: string[]): string {
  if (requirements.length === 0) return "";

  const combined = requirements.join("");
  if (containsHtml(combined)) {
    return sanitizeCareerJobHtml(combined);
  }

  const listItems = requirements
    .map((item) => item.trim())
    .filter(Boolean)
    .map((item) => `<li>${escapeHtml(item)}</li>`)
    .join("");

  return sanitizeCareerJobHtml(`<ul>${listItems}</ul>`);
}
