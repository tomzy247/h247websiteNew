import { render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  SCROLL_REVEAL_DEFAULT_DURATION,
  SCROLL_REVEAL_DEFAULT_VIEWPORT_AMOUNT,
  ScrollRevealParagraph
} from "./scroll-reveal-paragraph";

beforeEach(() => {
  vi.stubGlobal(
    "IntersectionObserver",
    class {
      observe = vi.fn();
      unobserve = vi.fn();
      disconnect = vi.fn();
      takeRecords = vi.fn(() => []);
      root = null;
      rootMargin = "";
      thresholds = [];
    }
  );
});

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("ScrollRevealParagraph", () => {
  it("renders children", () => {
    render(
      <ScrollRevealParagraph>
        <span>Visible copy</span>
      </ScrollRevealParagraph>
    );
    expect(screen.getByText("Visible copy")).toBeInTheDocument();
  });

  it("exposes expected defaults for callers", () => {
    expect(SCROLL_REVEAL_DEFAULT_DURATION).toBe(0.65);
    expect(SCROLL_REVEAL_DEFAULT_VIEWPORT_AMOUNT).toBe(0.2);
  });

  it("can render as a heading", () => {
    const { container } = render(
      <ScrollRevealParagraph as="h2">Title</ScrollRevealParagraph>
    );
    expect(container.querySelector("h2")).toHaveTextContent("Title");
  });
});
