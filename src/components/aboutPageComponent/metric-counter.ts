export type MetricCounterSpec = {
  prefix: string;
  suffix: string;
  target: number;
  decimals: number;
};

/**
 * Parse strings like:
 * - "150,000,000 KM+"
 * - "25,000+ Trips"
 * - "97.99% On-Time"
 */
export function parseMetricCounterSpec(input: string): MetricCounterSpec {
  const match = input.match(/(\d[\d,]*(?:\.\d+)?)/);
  if (!match || match.index === undefined) {
    return { prefix: "", suffix: input, target: 0, decimals: 0 };
  }

  const numberText = match[1];
  const prefix = input.slice(0, match.index);
  const suffix = input.slice(match.index + numberText.length);
  const normalized = numberText.replace(/,/g, "");
  const target = Number.parseFloat(normalized);
  const decimals = numberText.includes(".") ? numberText.split(".")[1].length : 0;

  return {
    prefix,
    suffix,
    target: Number.isFinite(target) ? target : 0,
    decimals
  };
}

export function formatMetricCounterValue(spec: MetricCounterSpec, value: number): string {
  const clamped = Math.max(0, Math.min(spec.target, value));
  const numberPart = new Intl.NumberFormat("en-US", {
    minimumFractionDigits: spec.decimals,
    maximumFractionDigits: spec.decimals
  }).format(clamped);

  return `${spec.prefix}${numberPart}${spec.suffix}`;
}
