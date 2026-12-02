import { render } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  HAUL_FADE_UP_DEFAULT_ROOT_MARGIN,
  HAUL_FADE_UP_DEFAULT_THRESHOLD,
  HaulFadeUp
} from "./haul-fade-up";

beforeEach(() => {
  vi.useFakeTimers();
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
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

describe("HaulFadeUp", () => {
  it("renders polymorphic heading", () => {
    const { container } = render(
      <HaulFadeUp as="h2" className="title">
        Hello
      </HaulFadeUp>
    );
    const h2 = container.querySelector("h2.title");
    expect(h2).toBeInTheDocument();
    expect(h2).toHaveTextContent("Hello");
    expect(h2?.className).toContain("haul-fade-up");
  });

  it("exposes default observer tuning", () => {
    expect(HAUL_FADE_UP_DEFAULT_THRESHOLD).toBe(0.2);
    expect(HAUL_FADE_UP_DEFAULT_ROOT_MARGIN).toBe("0px 0px -20px 0px");
  });
});
