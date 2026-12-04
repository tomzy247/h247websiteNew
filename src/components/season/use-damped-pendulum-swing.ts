"use client";

import { useEffect, useRef } from "react";
import {
  PENDULUM_AMPLITUDE_RAMP_SEC,
  PENDULUM_SETTLE_ANGLE_RAD,
  PENDULUM_SETTLE_VELOCITY_RAD_S,
  type PendulumParams,
  pendulumAngleWithFriction,
  pendulumAngularVelocityWithFriction,
  pendulumTimePaddingForZeroAngle,
  smoothstep01,
} from "@/lib/pendulum-friction";

const DEFAULTS: PendulumParams = {
  length: 0.24,
  mass: 1,
  frictionCoeff: 0.035,
  initAngleRad: 0.14,
};

/** Damped pendulum swing via rAF — soft ramp-in and gentle re-kicks at rest. */
export function useDampedPendulumSwing(
  enabled: boolean,
  params?: Partial<PendulumParams>,
  startDelayMs = 0,
) {
  const swingRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<number | null>(null);
  const stateRef = useRef({
    swingOriginTs: 0,
    rampOriginTs: 0,
    kickIndex: 0,
    currentInit: 0,
  });

  useEffect(() => {
    if (!enabled) {
      if (frameRef.current !== null) {
        cancelAnimationFrame(frameRef.current);
        frameRef.current = null;
      }
      const el = swingRef.current;
      if (el) el.style.transform = "rotate(0rad)";
      return;
    }

    const p: PendulumParams = { ...DEFAULTS, ...params };
    const timePadding = pendulumTimePaddingForZeroAngle(
      p.frictionCoeff,
      p.mass,
      p.length,
    );

    stateRef.current.currentInit = p.initAngleRad;
    stateRef.current.swingOriginTs = 0;
    stateRef.current.rampOriginTs = 0;
    stateRef.current.kickIndex = 0;

    const beginSwing = (sign: number) => {
      stateRef.current.kickIndex += 1;
      const kickScale = 0.58 + (stateRef.current.kickIndex % 3) * 0.06;
      stateRef.current.currentInit = sign * p.initAngleRad * kickScale;
      stateRef.current.swingOriginTs = 0;
      stateRef.current.rampOriginTs = 0;
    };

    const tick = (timestamp: number) => {
      const el = swingRef.current;
      if (!el) return;

      if (!stateRef.current.swingOriginTs) {
        stateRef.current.swingOriginTs = timestamp;
        stateRef.current.rampOriginTs = timestamp;
      }

      const timeSec = (timestamp - stateRef.current.swingOriginTs) / 1000;
      const phaseTime = timeSec + timePadding;
      const init = stateRef.current.currentInit;

      const angle = pendulumAngleWithFriction(
        phaseTime,
        init,
        p.frictionCoeff,
        p.mass,
        p.length,
      );
      const velocity = pendulumAngularVelocityWithFriction(
        phaseTime,
        init,
        p.frictionCoeff,
        p.mass,
        p.length,
      );

      const rampSec =
        (timestamp - stateRef.current.rampOriginTs) / 1000;
      const ramp = smoothstep01(rampSec / PENDULUM_AMPLITUDE_RAMP_SEC);
      const displayAngle = angle * ramp;

      el.style.transform = `rotate(${displayAngle}rad)`;

      const atRest =
        timeSec > 2.8 &&
        Math.abs(angle) < PENDULUM_SETTLE_ANGLE_RAD &&
        Math.abs(velocity) < PENDULUM_SETTLE_VELOCITY_RAD_S;

      if (atRest) {
        const sign = stateRef.current.kickIndex % 2 === 0 ? 1 : -1;
        beginSwing(sign);
      }

      frameRef.current = requestAnimationFrame(tick);
    };

    const startTimer = window.setTimeout(() => {
      frameRef.current = requestAnimationFrame(tick);
    }, startDelayMs);

    return () => {
      window.clearTimeout(startTimer);
      if (frameRef.current !== null) {
        cancelAnimationFrame(frameRef.current);
        frameRef.current = null;
      }
    };
  }, [
    enabled,
    startDelayMs,
    params?.length,
    params?.mass,
    params?.frictionCoeff,
    params?.initAngleRad,
  ]);

  return swingRef;
}