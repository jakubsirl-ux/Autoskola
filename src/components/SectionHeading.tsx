export function SectionHeading({
  kicker,
  title,
  text,
  dark = false,
}: {
  kicker: string;
  title: string;
  text?: string;
  dark?: boolean;
}) {
  return (
    <div className="max-w-2xl">
      <p
        className={`skew-shape inline-block px-4 py-1 font-display text-xs font-bold uppercase tracking-[0.2em] ${
          dark ? "bg-volt text-ink" : "bg-signal text-white"
        }`}
      >
        {kicker}
      </p>
      <h2
        className={`mt-4 font-display text-3xl font-bold leading-tight sm:text-5xl ${
          dark ? "text-white" : "text-ink"
        }`}
      >
        {title}
      </h2>
      {text && <p className={`mt-4 text-lg ${dark ? "text-white/70" : "text-ink/70"}`}>{text}</p>}
    </div>
  );
}
