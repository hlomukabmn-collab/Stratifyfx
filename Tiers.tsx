"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Reveal } from "./Reveal";
import { Placeholder } from "./Placeholder";

const FREE_ITEMS = [
  "10111 Method — daily alert, Asian session (TradingView)",
  "Killa 1531 indicator — TradingView or MT5",
  "YouTube live session — London open, 08:45–09:45 SAST",
  "WhatsApp channel — announcements & extras",
];

const MEMBER_ITEMS = [
  "Everything in Free",
  "Project Atlas indicator — MT5",
  "Project Atlas EA — MT5, licensed to one account",
  "Risk Manager — trade-by-trade guidance, MT5",
  "Private daily live desk — Google Meet, 15:15–16:15 SAST",
];

export function Tiers() {
  const [affiliated, setAffiliated] = useState(true);

  return (
    <section id="membership" className="relative border-t border-line py-24 lg:py-32">
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        <Reveal className="mx-auto mb-6 max-w-xl text-center">
          <div className="mb-3 font-mono text-[11px] uppercase tracking-[0.16em] text-gold">
            Membership
          </div>
          <h2 className="text-balance font-display text-3xl font-semibold tracking-tight text-cream sm:text-4xl">
            Two ways in. One of them is free.
          </h2>
          <p className="mx-auto mt-4 max-w-md text-balance text-[15px] text-muted">
            Affiliated with StratifyFX through XM? Your member rate drops
            automatically. No affiliation, no problem — it just costs more.
          </p>
        </Reveal>

        <Reveal delay={0.05} className="mb-12 flex justify-center">
          <div className="inline-flex items-center gap-3 rounded-full border border-line bg-ink-2/70 p-1.5">
            <button
              onClick={() => setAffiliated(true)}
              className={`rounded-full px-4 py-2 font-mono text-[11px] uppercase tracking-[0.1em] transition-colors ${
                affiliated ? "bg-gold text-ink" : "text-muted hover:text-cream"
              }`}
            >
              Active with XM
            </button>
            <button
              onClick={() => setAffiliated(false)}
              className={`rounded-full px-4 py-2 font-mono text-[11px] uppercase tracking-[0.1em] transition-colors ${
                !affiliated ? "bg-gold text-ink" : "text-muted hover:text-cream"
              }`}
            >
              Not affiliated
            </button>
          </div>
        </Reveal>

        <div className="grid gap-6 lg:grid-cols-2 lg:gap-8">
          {/* Free tier */}
          <Reveal delay={0.1}>
            <div className="flex h-full flex-col rounded-2xl border border-line bg-ink-2/40 p-8 lg:p-10">
              <div className="mb-1 font-mono text-[11px] uppercase tracking-[0.14em] text-buy">
                Free
              </div>
              <div className="mb-1 font-display text-4xl font-semibold text-cream">
                $0
                <span className="ml-1 font-mono text-sm font-normal text-muted">
                  /month
                </span>
              </div>
              <div className="mb-8 font-mono text-xs text-muted">
                Requires XM affiliation, active 7 of 30 days
              </div>
              <ul className="mb-9 flex flex-1 flex-col gap-3.5">
                {FREE_ITEMS.map((it) => (
                  <li key={it} className="flex items-start gap-3 text-[14.5px] leading-relaxed text-cream/90">
                    <Check />
                    {it}
                  </li>
                ))}
              </ul>
              <a
                href="#"
                className="rounded-full border border-line py-3 text-center font-mono text-[12px] uppercase tracking-[0.12em] text-cream transition-colors hover:border-gold/60 hover:text-gold"
              >
                Sign up with our XM link
              </a>
            </div>
          </Reveal>

          {/* Member tier */}
          <Reveal delay={0.16}>
            <div className="card-glow relative flex h-full flex-col overflow-hidden rounded-2xl border border-gold/40 bg-ink-2/70 p-8 lg:p-10">
              <div className="absolute right-6 top-6 rounded-full bg-gold/15 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-gold">
                Full desk
              </div>
              <div className="mb-1 font-mono text-[11px] uppercase tracking-[0.14em] text-gold">
                Member
              </div>
              <div className="mb-1 flex items-baseline font-display text-4xl font-semibold text-cream">
                $
                <AnimatePresence mode="wait">
                  <motion.span
                    key={affiliated ? "10" : "30"}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.22 }}
                  >
                    {affiliated ? "10" : "30"}
                  </motion.span>
                </AnimatePresence>
                <span className="ml-1 font-mono text-sm font-normal text-muted">
                  /month
                </span>
              </div>
              <div className="mb-8 font-mono text-xs text-muted">
                {affiliated
                  ? "Member rate while your XM account stays active"
                  : "Standard rate — affiliate with XM to drop to $10/mo"}
              </div>
              <ul className="mb-9 flex flex-1 flex-col gap-3.5">
                {MEMBER_ITEMS.map((it) => (
                  <li key={it} className="flex items-start gap-3 text-[14.5px] leading-relaxed text-cream/90">
                    <Check gold />
                    {it}
                  </li>
                ))}
              </ul>
              <a
                href="#"
                className="rounded-full bg-gold py-3 text-center font-mono text-[12px] font-medium uppercase tracking-[0.12em] text-ink transition-transform hover:scale-[1.01]"
              >
                Become a member
              </a>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.2} className="mt-8 grid gap-3 sm:grid-cols-3">
          <FinePrint label="No trial">
            Billing starts immediately. Cancel any time — access continues
            until the end of the paid period.
          </FinePrint>
          <FinePrint label="Tools follow the account">
            EAs and indicators go inactive if your membership lapses or your
            trading activity does.
          </FinePrint>
          <FinePrint label="Rate re-checked monthly">
            The $10 rate holds as long as you stay active with XM. Fall
            inactive and it reverts to $30 the next cycle.
          </FinePrint>
        </Reveal>

        <Reveal delay={0.24} className="mt-4">
          <Placeholder label="Payment methods & checkout — pending gateway decision" compact />
        </Reveal>
      </div>
    </section>
  );
}

function Check({ gold = false }: { gold?: boolean }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      className={`mt-0.5 flex-none ${gold ? "text-gold" : "text-buy"}`}
    >
      <path
        d="M3 8.5L6.2 11.5L13 4.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function FinePrint({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="rounded-xl border border-line bg-ink-2/30 p-5">
      <div className="mb-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-gold">
        {label}
      </div>
      <p className="text-[13px] leading-relaxed text-muted">{children}</p>
    </div>
  );
}
