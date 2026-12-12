"use client";

import React from "react";

interface PetalConfig {
  id: number;
  leftPct: number;
  delaySec: number;
  durationSec: number;
  sizePx: number;
  opacity: number;
  swayPx: number;
}

const PETALS: PetalConfig[] = [
  { id: 1, leftPct: 6, delaySec: 0, durationSec: 15, sizePx: 14, opacity: 0.28, swayPx: 26 },
  { id: 2, leftPct: 16, delaySec: 4, durationSec: 18, sizePx: 11, opacity: 0.22, swayPx: -22 },
  { id: 3, leftPct: 28, delaySec: 2, durationSec: 14, sizePx: 16, opacity: 0.25, swayPx: 30 },
  { id: 4, leftPct: 41, delaySec: 7, durationSec: 19, sizePx: 12, opacity: 0.2, swayPx: -28 },
  { id: 5, leftPct: 54, delaySec: 1, durationSec: 16, sizePx: 15, opacity: 0.26, swayPx: 20 },
  { id: 6, leftPct: 67, delaySec: 5, durationSec: 17, sizePx: 12, opacity: 0.22, swayPx: -24 },
  { id: 7, leftPct: 79, delaySec: 3, durationSec: 15, sizePx: 14, opacity: 0.27, swayPx: 28 },
  { id: 8, leftPct: 91, delaySec: 6, durationSec: 20, sizePx: 11, opacity: 0.2, swayPx: -18 },
];

export interface BurstParticle {
  id: number;
  xOffset: number;
  yOffset: number;
  scale: number;
}

interface FloatingPetalsProps {
  enabled: boolean;
  bursts: BurstParticle[];
}

export function FloatingPetals({ enabled, bursts }: FloatingPetalsProps) {
  return (
    <>
      {enabled && (
        <div className="petal-layer" aria-hidden="true">
          {PETALS.map((petal) => (
            <span
              key={petal.id}
              className="floating-petal"
              style={
                {
                  left: `${petal.leftPct}%`,
                  width: `${petal.sizePx}px`,
                  height: `${petal.sizePx}px`,
                  opacity: petal.opacity,
                  animationDelay: `${petal.delaySec}s`,
                  animationDuration: `${petal.durationSec}s`,
                  "--sway": `${petal.swayPx}px`,
                } as React.CSSProperties
              }
            >
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 20.5s-7.5-4.8-9.5-9.3C1 7.7 3.2 4.2 6.8 4.2c2.1 0 3.9 1.1 5.2 2.9 1.3-1.8 3.1-2.9 5.2-2.9 3.6 0 5.8 3.5 4.3 7-2 4.5-9.5 9.3-9.5 9.3Z" />
              </svg>
            </span>
          ))}
        </div>
      )}

      {bursts.length > 0 && (
        <div className="burst-layer" aria-hidden="true">
          {bursts.map((particle) => (
            <span
              key={particle.id}
              className="burst-heart"
              style={
                {
                  "--bx": `${particle.xOffset}px`,
                  "--by": `${particle.yOffset}px`,
                  "--bs": particle.scale,
                } as React.CSSProperties
              }
            >
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 20.5s-7.5-4.8-9.5-9.3C1 7.7 3.2 4.2 6.8 4.2c2.1 0 3.9 1.1 5.2 2.9 1.3-1.8 3.1-2.9 5.2-2.9 3.6 0 5.8 3.5 4.3 7-2 4.5-9.5 9.3-9.5 9.3Z" />
              </svg>
            </span>
          ))}
        </div>
      )}
    </>
  );
}
