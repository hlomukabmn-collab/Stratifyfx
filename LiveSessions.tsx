"use client";

import { Reveal } from "./Reveal";

// Positions as % of a 24h bar (SAST).
const FREE = { start: (8 + 45 / 60) / 24 * 100, end: (9 + 45 / 60) / 24 * 100 };
const MEMBER = { start: (15 + 15 / 60) / 24 * 100, end: (16 + 15 / 60) / 24 * 100 };

export function LiveSessions() {
  return (
    <section id="sessions" className="relative border-t border-line py-24 lg:py-32">
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        <Reveal className="mb-14 max-w-xl">
          <div className="mb-3 font-mono text-[11px] uppercase tracking-[0.16em] text-gold">
            Live, every trading day
          </div>
          <h2 className="text-balance font-display text-3xl font-semibold tracking-tight text-cream sm:text-4xl">
            Two sessions. One desk, one open floor.
          </h2>
        </Reveal>

        <Reveal delay={0.05} className="mb-12">
          <div className="relative h-3 w-full rounded-full bg-ink-3">
            <div
              className="absolute top-0 h-3 rounded-full bg-buy/70"
              style={{ left: `${FREE.start}%`, width: `${FREE.end - FREE.start}%` }}
            />
            <div
              className="absolute top-0 h-3 rounded-full bg-gold"
              style={{ left: `${MEMBER.start}%`, width: `${MEMBER.end - MEMBER.start}%` }}
            />
            {["00:00", "06:00", "12:00", "18:00", "24:00"].map((t, i) => (
              <span
                key={t}
                className="absolute top-5 -translate-x-1/2 font-mono text-[10px] text-muted"
                style={{ left: `${(i / 4) * 100}%` }}
              >
                {t}
              </span>
            ))}
          </div>
        </Reveal>

        <div className="mt-16 grid gap-6 lg:grid-cols-2 lg:gap-8">
          <Reveal delay={0.1}>
            <div className="flex h-full flex-col rounded-2xl border border-line bg-ink-2/40 p-8">
              <div className="mb-5 flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-buy" />
                <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-buy">
                  Free — YouTube
                </span>
              </div>
              <div className="mb-3 font-display text-3xl font-semibold text-cream">
                08:45 – 09:45
              </div>
              <p className="mb-6 text-[14.5px] leading-relaxed text-muted">
                London open, streamed live and open to everyone signed up
                under our XM link — no membership required.
              </p>
              <a
                href="#"
                className="mt-auto rounded-full border border-line py-3 text-center font-mono text-[11px] uppercase tracking-[0.1em] text-cream transition-colors hover:border-buy/50 hover:text-buy"
              >
                Watch on YouTube
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.16}>
            <div className="card-glow relative flex h-full flex-col rounded-2xl border border-gold/40 bg-ink-2/70 p-8">
              <div className="mb-5 flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-gold" />
                <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-gold">
                  Member — Google Meet
                </span>
              </div>
              <div className="mb-3 font-display text-3xl font-semibold text-cream">
                15:15 – 16:15
              </div>
              <p className="mb-6 text-[14.5px] leading-relaxed text-muted">
                A private daily desk. Your unique join link lands in your
                inbox before each session — not shared, not public.
              </p>
              <a
                href="#membership"
                className="mt-auto rounded-full bg-gold py-3 text-center font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-ink transition-transform hover:scale-[1.01]"
              >
                Join as a member
              </a>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.2} className="mt-6 text-center">
          <p className="font-mono text-[12px] text-muted">
            All times SAST (UTC+2). Day-to-day announcements go out on our{" "}
            <a href="#" className="text-gold hover:underline">
              WhatsApp channel
            </a>
            .
          </p>
        </Reveal>
      </div>
    </section>
  );
}
