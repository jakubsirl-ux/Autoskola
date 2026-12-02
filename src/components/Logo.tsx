// Značka překreslená podle fotky loga. Až dorazí originální soubor (SVG), nahradit.
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="92 80 216 124" className={className} aria-hidden="true" fill="currentColor">
      <circle cx="116.25" cy="145.75" r="23.75" />
      <polygon points="125,80 160.5,80 208.75,169.5 172.5,169.5 141.25,109.5 109.5,109.5" />
      <polygon points="179.5,80 215,80 247.5,140 255,140 255,110 290,110 290,140 308,140 292,169.5 290,169.5 290,204 255,204 255,169.5 228,169.5" />
    </svg>
  );
}

export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`flex items-center gap-3 ${className}`}>
      <LogoMark className="h-8 w-auto text-volt" />
      <span className="flex items-center gap-1.5 font-display text-[0.8rem] font-semibold uppercase tracking-[0.18em]">
        <span className="skew-shape bg-volt px-3 py-0.5 text-ink">Autoškola</span>
        <span className="text-volt">Čtyřka</span>
      </span>
    </span>
  );
}
