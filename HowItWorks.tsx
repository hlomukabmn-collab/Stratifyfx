"use client";

import { useState } from "react";
import { Reveal } from "./Reveal";

const STEPS = [
  {
    n: "01",
    title: "Open your XM account through StratifyFX",
    body:
      "Sign up using our IB link or partner code. Already trade with XM under a different partner? You'll need a new account under our link — an existing one can't be transferred in.",
  },
  {
    n: "02",
    title: "Stay active — 7 days in any 30",
    body:
      "Trade at least 7 days within a rolling 30-day window. That's the whole bar for free access, and it's checked automatically, not manually.",
  },
  {
    n: "03",
    title: "Verification unlocks your access",
    body:
      "We confirm your affiliation directly through XM. Free tools unlock the moment you're verified — and if you're also a paying member, your rate drops from $30 to $10/month for as long as you stay active.",
  },
];

export function HowItWorks() {
  const [active, setActive] = useState(0);

  return (
    <section id="how-it-works" className="relative border-t border-line py-24 lg:py-32">
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        <Reveal className="mb-14 max-w-xl">
          <div className="mb-3 font-mono text-[11px] uppercase tracking-[0.16em] text-gold">
            How affiliation works
          </div>
          <h2 className="text-balance font-display text-3xl font-semibold tracking-tight text-cream sm:text-4xl">
            One XM account is the whole door.
          </h2>
        </Reveal>

        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <Reveal className="flex flex-col gap-2" delay={0.05}>
            {STEPS.map((s, i) => (
              <button
                key={s.n}
                onClick={() => setActive(i)}
                className={`group flex items-start gap-4 rounded-xl border px-5 py-5 text-left transition-all ${
                  active === i
                    ? "border-gold/50 bg-gold/[0.06]"
                    : "border-line hover:border-line/80 hover:bg-ink-2/60"
                }`}
              >
                <span
                  className={`font-mono text-xs tracking-[0.1em] ${
                    active === i ? "text-gold" : "text-muted"
                  }`}
                >
                  {s.n}
                </span>
                <span
                  className={`font-display text-[15px] font-medium leading-snug ${
                    active === i ? "text-cream" : "text-muted"
                  }`}
                >
                  {s.title}
                </span>
              </button>
            ))}
          </Reveal>

          <Reveal delay={0.1}>
            <div className="card-glow relative flex h-full min-h-[280px] flex-col justify-between rounded-2xl border border-line bg-ink-2/60 p-8 lg:p-10">
              <div>
                <div className="mb-6 font-mono text-6xl font-semibold text-gold/25">
                  {STEPS[active].n}
                </div>
                <h3 className="mb-4 font-display text-2xl font-semibold text-cream">
                  {STEPS[active].title}
                </h3>
                <p className="text-balance text-[15px] leading-relaxed text-muted">
                  {STEPS[active].body}
                </p>
              </div>
              <div className="mt-8 flex gap-1.5">
                {STEPS.map((_, i) => (
                  <div
                    key={i}
                    className={`h-1 flex-1 rounded-full transition-colors ${
                      i === active ? "bg-gold" : "bg-line"
                    }`}
                  />
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
