"use client";

import { Reveal } from "./Reveal";
import { Placeholder } from "./Placeholder";

export function Proof() {
  return (
    <section className="relative border-t border-line py-24 lg:py-32">
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        <Reveal className="mb-14 max-w-xl">
          <div className="mb-3 font-mono text-[11px] uppercase tracking-[0.16em] text-gold">
            Track record
          </div>
          <h2 className="text-balance font-display text-3xl font-semibold tracking-tight text-cream sm:text-4xl">
            What's here is real. What isn't, we're not faking.
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-muted">
            This section goes live once verified results and member
            testimonials are approved for publication.
          </p>
        </Reveal>

        <div className="grid gap-5 sm:grid-cols-3">
          <Placeholder label="Verified track record" />
          <Placeholder label="Member testimonials" />
          <Placeholder label="Founder / desk photo" />
        </div>
      </div>
    </section>
  );
}
