import { describe, expect, it } from "vitest";
import { formatMetricCounterValue, parseMetricCounterSpec } from "./metric-counter";

describe("parseMetricCounterSpec", () => {
  it("parses comma-separated integer metric", () => {
    expect(parseMetricCounterSpec("150,000,000 KM+")).toEqual({
      prefix: "",
      suffix: " KM+",
      target: 150000000,
      decimals: 0
    });
  });

  it("parses decimal metric", () => {
    expect(parseMetricCounterSpec("97.99% On-Time")).toEqual({
      prefix: "",
      suffix: "% On-Time",
      target: 97.99,
      decimals: 2
    });
  });
});

describe("formatMetricCounterValue", () => {
  it("formats with commas and suffix", () => {
    const spec = parseMetricCounterSpec("25,000+ Trips");
    expect(formatMetricCounterValue(spec, 12340)).toBe("12,340+ Trips");
  });

  it("respects decimal places", () => {
    const spec = parseMetricCounterSpec("97.99% On-Time");
    expect(formatMetricCounterValue(spec, 12.3)).toBe("12.30% On-Time");
  });
});
