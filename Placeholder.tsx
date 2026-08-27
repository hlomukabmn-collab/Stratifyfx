export function Placeholder({
  label,
  className = "",
  compact = false,
}: {
  label: string;
  className?: string;
  compact?: boolean;
}) {
  return (
    <div
      className={`flex items-center justify-center gap-2 rounded-lg border border-dashed border-gold/40 bg-gold/[0.04] text-gold-2/90 ${
        compact ? "px-3 py-2 text-[11px]" : "px-4 py-10 text-xs"
      } font-mono uppercase tracking-[0.14em] ${className}`}
    >
      <span className="inline-block h-1.5 w-1.5 rounded-full bg-gold/70" />
      {label}
    </div>
  );
}
