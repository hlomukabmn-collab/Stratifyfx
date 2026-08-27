"use client";

import { motion } from "framer-motion";
import { CandleField } from "./CandleField";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.1 } },
};
const item = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

export function Hero() {
  return (
    <section className="relative overflow-hidden pb-20 pt-36 lg:pb-28 lg:pt-44">
      <div className="absolute inset-0 bg-grid-fade" aria-hidden />
      <CandleField />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[560px] w-[900px] -translate-x-1/2 rounded-full bg-gold/10 blur-[140px]" />

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative mx-auto max-w-4xl px-6 text-center lg:px-10"
      >
        <motion.div
          variants={item}
          className="mx-auto mb-7 inline-flex items-center gap-2 rounded-full border border-line bg-ink-2/80 px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-gold"
        >
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-buy opacity-60" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-buy" />
          </span>
          Official XM Introducing Broker
        </motion.div>

        <motion.h1
          variants={item}
          className="text-balance font-display text-[40px] font-semibold leading-[1.06] tracking-tight text-cream sm:text-[56px] lg:text-[68px]"
        >
          Strategize. Execute.
          <br />
          <span className="text-gold">Profit.</span>
        </motion.h1>

        <motion.p
          variants={item}
          className="mx-auto mt-6 max-w-xl text-balance text-base leading-relaxed text-muted sm:text-lg"
        >
          Trade under StratifyFX and get institutional-grade indicators, EAs
          and a live trading desk — free the moment you're active with XM,
          full access when you join as a member.
        </motion.p>

        <motion.div
          variants={item}
          className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row"
        >
          <a
            href="#membership"
            className="group relative w-full overflow-hidden rounded-full bg-gold px-7 py-3.5 font-mono text-[12px] font-medium uppercase tracking-[0.12em] text-ink transition-transform hover:scale-[1.02] sm:w-auto"
          >
            Get free access via XM
          </a>
          <a
            href="#toolkit"
            className="w-full rounded-full border border-line px-7 py-3.5 text-center font-mono text-[12px] uppercase tracking-[0.12em] text-cream/90 transition-colors hover:border-gold/60 hover:text-gold sm:w-auto"
          >
            See what members get
          </a>
        </motion.div>

        <motion.div
          variants={item}
          className="mx-auto mt-16 grid max-w-2xl grid-cols-3 gap-6 border-t border-line pt-8"
        >
          {[
            ["$10", "member rate — XM active"],
            ["08:45", "free London session, YouTube"],
            ["15:15", "member desk, private daily"],
          ].map(([n, l]) => (
            <div key={l}>
              <div className="font-display text-2xl font-semibold text-cream sm:text-3xl">
                {n}
              </div>
              <div className="mt-1 font-mono text-[10px] uppercase leading-snug tracking-[0.08em] text-muted">
                {l}
              </div>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
