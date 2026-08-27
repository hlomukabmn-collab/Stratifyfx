"use client";

import { Reveal } from "./Reveal";

export function FinalCTA() {
  return (
    <section className="relative border-t border-line py-24 lg:py-32">
      <div className="mx-auto max-w-3xl px-6 text-center lg:px-10">
        <Reveal>
          <h2 className="text-balance font-display text-3xl font-semibold tracking-tight text-cream sm:text-4xl lg:text-5xl">
            Free access takes one sign-up. Full access takes one decision.
          </h2>
          <p className="mx-auto mt-5 max-w-md text-balance text-[15px] leading-relaxed text-muted">
            Trade under our XM link for seven days a month and the tools are
            already yours. Ready for the full desk? Membership is $10/month
            while you're active.
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href="#"
              className="w-full rounded-full bg-gold px-7 py-3.5 text-center font-mono text-[12px] font-medium uppercase tracking-[0.12em] text-ink transition-transform hover:scale-[1.02] sm:w-auto"
            >
              Sign up with our XM link
            </a>
            <a
              href="#membership"
              className="w-full rounded-full border border-line px-7 py-3.5 text-center font-mono text-[12px] uppercase tracking-[0.12em] text-cream/90 transition-colors hover:border-gold/60 hover:text-gold sm:w-auto"
            >
              Compare tiers again
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
