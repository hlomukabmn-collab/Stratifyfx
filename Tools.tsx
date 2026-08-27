"use client";

import { Reveal } from "./Reveal";
import { Placeholder } from "./Placeholder";

const TOOLS = [
  {
    tier: "Free",
    name: "10111 Method",
    kind: "Alert tool",
    platform: "TradingView",
    desc: "One alert a day, typically during the Asian session. Delivered straight to your TradingView once your XM affiliation is verified.",
  },
  {
    tier: "Free",
    name: "Killa 1531",
    kind: "Indicator",
    platform: "TradingView · MT5",
    desc: "Runs on TradingView or MT5. On MT5 it's unlocked with a licence key, verified against our system.",
  },
  {
    tier: "Member",
    name: "Project Atlas — Indicator",
    kind: "Indicator",
    platform: "MT5",
    desc: "The read StratifyFX trades from. Full access is member-only.",
  },
  {
    tier: "Member",
    name: "Project Atlas — EA",
    kind: "Expert Advisor",
    platform: "MT5",
    desc: "Automated execution, licensed to a single MT5 account — it doesn't travel with you to a second one.",
  },
  {
    tier: "Member",
    name: "Risk Manager",
    kind: "Risk tool",
    platform: "MT5",
    desc: "Sits with you on every trade — sizing, exposure, and the discipline layer most traders skip.",
  },
];

export function Tools() {
  return (
    <section id="toolkit" className="relative border-t border-line py-24 lg:py-32">
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        <Reveal className="mb-14 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-lg">
            <div className="mb-3 font-mono text-[11px] uppercase tracking-[0.16em] text-gold">
              The toolkit
            </div>
            <h2 className="text-balance font-display text-3xl font-semibold tracking-tight text-cream sm:text-4xl">
              Five tools running today. More on the way.
            </h2>
          </div>
          <p className="max-w-xs text-[13px] leading-relaxed text-muted">
            We're adding to this list as it's built — this page always
            reflects what's actually live.
          </p>
        </Reveal>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {TOOLS.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.05}>
              <div className="card-glow group relative flex h-full flex-col rounded-2xl border border-line bg-ink-2/50 p-6 transition-colors hover:border-line/90">
                <div className="mb-5 flex items-center justify-between">
                  <span
                    className={`rounded-full px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.1em] ${
                      t.tier === "Free"
                        ? "bg-buy/15 text-buy"
                        : "bg-gold/15 text-gold"
                    }`}
                  >
                    {t.tier}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-muted">
                    {t.platform}
                  </span>
                </div>
                <div className="mb-1 font-mono text-[10px] uppercase tracking-[0.1em] text-muted">
                  {t.kind}
                </div>
                <h3 className="mb-3 font-display text-lg font-semibold text-cream">
                  {t.name}
                </h3>
                <p className="text-[13.5px] leading-relaxed text-muted">
                  {t.desc}
                </p>
                <div className="mt-6 pt-1">
                  <Placeholder label="Screenshot / demo pending" compact />
                </div>
              </div>
            </Reveal>
          ))}

          <Reveal delay={5 * 0.05}>
            <div className="flex h-full min-h-[240px] flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-line bg-transparent p-6 text-center">
              <span className="font-display text-2xl text-muted/50">+</span>
              <p className="max-w-[20ch] text-[13px] leading-relaxed text-muted">
                Next tool drops as it's ready — not a fixed schedule.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
