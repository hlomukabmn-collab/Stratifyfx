export function Footer() {
  return (
    <footer className="border-t border-line py-12">
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        <div className="flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-center">
          <div>
            <div className="font-display text-[15px] font-semibold text-cream">
              Stratify<span className="text-gold">FX</span>
            </div>
            <p className="mt-1 font-mono text-[11px] text-muted">
              StratifyFX (Pty) Ltd — Official XM Introducing Broker
            </p>
          </div>

          <div className="flex flex-wrap gap-x-8 gap-y-2 font-mono text-[11px] uppercase tracking-[0.1em] text-muted">
            <a href="#how-it-works" className="hover:text-cream">How it works</a>
            <a href="#membership" className="hover:text-cream">Membership</a>
            <a href="#toolkit" className="hover:text-cream">Toolkit</a>
            <a href="#sessions" className="hover:text-cream">Live sessions</a>
            <a href="#" className="hover:text-cream">WhatsApp</a>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-2xl font-mono text-[10.5px] leading-relaxed text-muted/70">
            Risk disclosure: trading forex and CFDs carries a high level of
            risk and may not be suitable for all investors. This section is a
            placeholder pending final legal and regulatory review.
          </p>
          <p className="font-mono text-[10.5px] text-muted/70">
            © {new Date().getFullYear()} StratifyFX (Pty) Ltd.
          </p>
        </div>
      </div>
    </footer>
  );
}
