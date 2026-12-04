/** Physical pendulum with friction (see Jay Byte, Dev Genius, Dec 2022). */
export const PENDULUM_GRAVITY = 9.80665;

export type PendulumParams = {
  /** Rope length (abstract metres — tune visually per ornament). */
  length: number;
  mass: number;
  frictionCoeff: number;
  /** Initial angular displacement (radians). */
  initAngleRad: number;
};

function pendulumAngularFrequency(
  frictionCoeff: number,
  mass: number,
  length: number,
): number {
  const underRoot =
    PENDULUM_GRAVITY / length -
    Math.pow(frictionCoeff, 2) / (4 * Math.pow(mass, 2));
  return Math.sqrt(Math.max(underRoot, 0.001));
}

export function pendulumAngleWithFriction(
  timeSec: number,
  initAngle: number,
  frictionCoeff: number,
  mass: number,
  length: number,
): number {
  const expCoeff = Math.exp(((-0.5 * frictionCoeff) / mass) * timeSec);
  const omega = pendulumAngularFrequency(frictionCoeff, mass, length);
  return initAngle * expCoeff * Math.cos(omega * timeSec);
}

export function pendulumAngularVelocityWithFriction(
  timeSec: number,
  initAngle: number,
  frictionCoeff: number,
  mass: number,
  length: number,
): number {
  const b = (0.5 * frictionCoeff) / mass;
  const omega = pendulumAngularFrequency(frictionCoeff, mass, length);
  const expCoeff = Math.exp(-b * timeSec);
  return (
    initAngle *
    expCoeff *
    (-b * Math.cos(omega * timeSec) - omega * Math.sin(omega * timeSec))
  );
}

/** Ease from 0→1 for soft amplitude ramp-in. */
export function smoothstep01(t: number): number {
  const x = Math.min(1, Math.max(0, t));
  return x * x * (3 - 2 * x);
}

/** Time offset so motion starts from rest at the bottom with an initial kick. */
export function pendulumTimePaddingForZeroAngle(
  frictionCoeff: number,
  mass: number,
  length: number,
): number {
  const a = Math.PI * Math.sqrt(length) * mass;
  const b = Math.sqrt(
    4 * PENDULUM_GRAVITY * Math.pow(mass, 2) - Math.pow(frictionCoeff, 2) * length,
  );
  if (!Number.isFinite(b) || b <= 0) return 0;
  return a / b;
}

export const PENDULUM_ANGLE_SETTLE_EPSILON = 0.0008;

/** Restart a new swing only when nearly still (radians / rad·s⁻¹). */
export const PENDULUM_SETTLE_ANGLE_RAD = 0.0025;
export const PENDULUM_SETTLE_VELOCITY_RAD_S = 0.012;

/** Seconds to ramp swing amplitude on mount and after each gentle re-kick. */
export const PENDULUM_AMPLITUDE_RAMP_SEC = 1.1;