"use client";

import { useMemo } from "react";

// Deterministic pseudo-random so server/client markup matches (no hydration mismatch).
function seeded(seed: number) {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}

export function CandleField() {
  const candles = useMemo(() => {
    return Array.from({ length: 46 }, (_, i) => {
      const r1 = seeded(i * 12.9898);
      const r2 = seeded(i * 78.233 + 1);
      const r3 = seeded(i * 37.719 + 2);
      const up = r1 > 0.46;
      const body = 14 + r2 * 46;
      const wick = body + 10 + r3 * 26;
      return { up, body, wick, delay: (i % 12) * 0.18, dur: 3.2 + r3 * 2.4 };
    });
  }, []);

  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-x-0 top-0 flex h-[420px] items-end justify-center gap-[3px] opacity-[0.16] sm:gap-1"
      style={{ maskImage: "linear-gradient(to bottom, black, transparent)" }}
    >
      {candles.map((c, i) => (
        <div
          key={i}
          className="relative flex w-1.5 flex-col items-center justify-end sm:w-2"
          style={{
            height: `${c.wick}%`,
            animation: `candle-pulse ${c.dur}s ease-in-out ${c.delay}s infinite`,
          }}
        >
          <div
            className={`w-px flex-1 ${c.up ? "bg-buy/70" : "bg-sell/70"}`}
          />
          <div
            className={`w-full rounded-[1px] ${c.up ? "bg-buy" : "bg-sell"}`}
            style={{ height: `${c.body}%` }}
          />
        </div>
      ))}
      <style>{`
        @keyframes candle-pulse {
          0%, 100% { transform: scaleY(1); }
          50% { transform: scaleY(1.06); }
        }
      `}</style>
    </div>
  );
}
