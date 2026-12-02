import { describe, expect, it } from "vitest";
import {
  containsHtml,
  descriptionToSafeHtml,
  requirementsToSafeHtml,
  sanitizeCareerJobHtml
} from "./html";

describe("containsHtml", () => {
  it("detects HTML tags in content", () => {
    expect(containsHtml("<p>Hello</p>")).toBe(true);
    expect(containsHtml("Plain text")).toBe(false);
  });
});

describe("sanitizeCareerJobHtml", () => {
  it("preserves allowed formatting tags", () => {
    const html =
      "<p><strong>Requirements</strong></p><ul><li>First item</li></ul>";
    expect(sanitizeCareerJobHtml(html)).toContain("<strong>Requirements</strong>");
    expect(sanitizeCareerJobHtml(html)).toContain("<li>First item</li>");
  });

  it("removes script tags and inline event handlers", () => {
    const dirty =
      '<p onclick="alert(1)">Safe</p><script>alert("x")</script><ul><li>Item</li></ul>';
    const safe = sanitizeCareerJobHtml(dirty);
    expect(safe).not.toContain("script");
    expect(safe).not.toContain("onclick");
    expect(safe).toContain("<li>Item</li>");
  });
});

describe("descriptionToSafeHtml", () => {
  it("wraps plain text paragraphs in p tags", () => {
    expect(descriptionToSafeHtml("Line one\n\nLine two")).toBe(
      "<p>Line one</p><p>Line two</p>"
    );
  });

  it("sanitizes HTML descriptions", () => {
    const html = "<p><strong>About</strong></p><ul><li>Detail</li></ul>";
    expect(descriptionToSafeHtml(html)).toContain("<strong>About</strong>");
  });
});

describe("requirementsToSafeHtml", () => {
  it("builds a list from plain requirement strings", () => {
    expect(requirementsToSafeHtml(["Skill one", "Skill two"])).toBe(
      "<ul><li>Skill one</li><li>Skill two</li></ul>"
    );
  });

  it("renders HTML requirement blocks unchanged after sanitization", () => {
    const html =
      "<p><strong>Requirements</strong></p><ul><li>ESMS knowledge</li></ul><p><strong>Responsibilities</strong></p><ul><li>Lead ESDD</li></ul>";
    const safe = requirementsToSafeHtml([html]);
    expect(safe).toContain("<strong>Requirements</strong>");
    expect(safe).toContain("<strong>Responsibilities</strong>");
    expect(safe).toContain("<li>Lead ESDD</li>");
  });
});
