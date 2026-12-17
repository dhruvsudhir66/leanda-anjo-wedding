type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  light?: boolean;
};

export function SectionHeading({ eyebrow, title, light = false }: SectionHeadingProps) {
  return (
    <div className={`text-center ${light ? "text-white" : "text-[var(--ink)]"}`}>
      <p className={`mb-4 text-[9px] uppercase tracking-[.32em] ${light ? "text-white/65" : "text-[var(--muted)]"}`}>
        {eyebrow}
      </p>
      <h2 className="font-editorial text-4xl font-normal leading-tight sm:text-5xl md:text-6xl">{title}</h2>
      <span className={`mx-auto mt-6 block h-px w-12 ${light ? "bg-white/60" : "bg-[var(--olive)]/70"}`} />
    </div>
  );
}
