"use client";

import { useEffect, useState } from "react";

const LINKS = [
  { href: "#how-it-works", label: "How it works" },
  { href: "#membership", label: "Membership" },
  { href: "#toolkit", label: "Toolkit" },
  { href: "#sessions", label: "Live sessions" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-line bg-ink/85 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-10">
        <a href="#" className="flex items-center gap-3">
          <Mark />
          <span className="font-display text-[15px] font-semibold tracking-tight text-cream">
            Stratify<span className="text-gold">FX</span>
          </span>
        </a>

        <nav className="hidden items-center gap-9 lg:flex">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted transition-colors hover:text-cream"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href="#membership"
            className="rounded-full border border-line px-5 py-2 font-mono text-[11px] uppercase tracking-[0.12em] text-cream/90 transition-colors hover:border-gold/60 hover:text-gold"
          >
            Join free
          </a>
          <a
            href="#membership"
            className="rounded-full bg-gold px-5 py-2 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-ink transition-colors hover:bg-cream-2"
          >
            Become a member
          </a>
        </div>

        <button
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="flex h-9 w-9 items-center justify-center rounded-md border border-line lg:hidden"
        >
          <div className="flex flex-col gap-1.5">
            <span
              className={`h-px w-4 bg-cream transition-transform ${open ? "translate-y-[3px] rotate-45" : ""}`}
            />
            <span
              className={`h-px w-4 bg-cream transition-opacity ${open ? "opacity-0" : ""}`}
            />
            <span
              className={`h-px w-4 bg-cream transition-transform ${open ? "-translate-y-[3px] -rotate-45" : ""}`}
            />
          </div>
        </button>
      </div>

      {open && (
        <div className="border-t border-line bg-ink px-6 pb-6 pt-2 lg:hidden">
          <nav className="flex flex-col gap-1">
            {LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="border-b border-line/60 py-3 font-mono text-xs uppercase tracking-[0.14em] text-muted hover:text-cream"
              >
                {l.label}
              </a>
            ))}
          </nav>
          <div className="mt-4 flex flex-col gap-2">
            <a
              href="#membership"
              onClick={() => setOpen(false)}
              className="rounded-full border border-line px-5 py-2.5 text-center font-mono text-[11px] uppercase tracking-[0.12em] text-cream"
            >
              Join free
            </a>
            <a
              href="#membership"
              onClick={() => setOpen(false)}
              className="rounded-full bg-gold px-5 py-2.5 text-center font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-ink"
            >
              Become a member
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

function Mark() {
  return (
    <svg width="26" height="26" viewBox="0 0 26 26" fill="none">
      <rect x="0.5" y="0.5" width="25" height="25" rx="6" stroke="#b6904f" strokeOpacity="0.5" />
      <path
        d="M5 18L10 12L14 15L21 7"
        stroke="#b6904f"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M21 7H16M21 7V12" stroke="#b6904f" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
