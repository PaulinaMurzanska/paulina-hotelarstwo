interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  light?: boolean;
}

export function SectionHeader({ eyebrow, title, subtitle, light = false }: SectionHeaderProps) {
  return (
    <div className="max-w-2xl mb-12">
      <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--gold)] mb-3">{eyebrow}</p>
      <h2 className={`font-serif text-3xl md:text-4xl leading-tight text-balance ${light ? "text-white" : "text-[var(--text-primary)]"}`}>
        {title}
      </h2>
      {subtitle && (
        <p className={`mt-4 text-lg leading-relaxed ${light ? "text-white/75" : "text-[var(--text-secondary)]"}`}>{subtitle}</p>
      )}
    </div>
  );
}
