import data from "@/data/data.json";
import { SectionHeader } from "./SectionHeader";

const { crisis } = data;

export function Crisis() {
  return (
    <section id="kryzys" className="py-20 md:py-28 scroll-mt-16">
      <div className="max-w-6xl mx-auto px-5 md:px-10">
        <SectionHeader eyebrow={crisis.eyebrow} title={crisis.title} subtitle={crisis.intro} />
        <ol className="grid md:grid-cols-2 gap-5">
          {crisis.steps.map((step, index) => (
            <li key={step.title} className="rounded-2xl bg-white border border-[var(--border-soft)] p-6 md:p-8">
              <p className="flex items-baseline gap-3 mb-4">
                <span className="font-serif text-4xl text-[var(--gold)]">{step.period}</span>
                <span className="text-sm uppercase tracking-[0.18em] text-[var(--text-muted)]">
                  Etap {index + 1} · {step.title}
                </span>
              </p>
              <ul className="space-y-2">
                {step.points.map((point) => (
                  <li key={point} className="flex gap-3 text-[var(--text-secondary)] leading-relaxed">
                    <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[var(--gold)]" />
                    {point}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
        <p className="mt-5 rounded-2xl bg-[var(--bg-ink)] text-white px-6 py-5 md:px-8 font-serif text-xl md:text-2xl">
          {crisis.result}
        </p>
      </div>
    </section>
  );
}
