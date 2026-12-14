import data from "@/data/data.json";
import type { ExperienceItem } from "@/types";
import { SectionHeader } from "./SectionHeader";

const experience = data.experience as ExperienceItem[];

export function Experience() {
  return (
    <section id="doswiadczenie" className="py-20 md:py-28 scroll-mt-16">
      <div className="max-w-6xl mx-auto px-5 md:px-10">
        <SectionHeader eyebrow="Doświadczenie" title="12 lat w hotelarstwie, ponad 4 lata w IT" />
        <ol className="border-l border-[var(--border-soft)] ml-2 space-y-12">
          {experience.map((item) => (
            <li key={item.title} className="relative pl-8">
              <span aria-hidden="true" className="absolute -left-[7px] top-2 h-3.5 w-3.5 rounded-full bg-[var(--gold)] ring-4 ring-[var(--bg-primary)]" />
              <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                <h3 className="font-serif text-2xl">
                  {item.title} <span className="text-[var(--gold)] text-xl">· {item.org}</span>
                </h3>
                {item.period && <p className="text-sm text-[var(--text-muted)]">{item.period}</p>}
              </div>
              {item.employers.length > 0 && (
                <ul className="mt-3 space-y-1 text-[var(--text-secondary)]">
                  {item.employers.map((employer) => (
                    <li key={`${employer.hotel}-${employer.period}`}>
                      <strong className="text-[var(--text-primary)] font-semibold">{employer.position}</strong> · {employer.hotel}{" "}
                      <span className="text-[var(--text-muted)]">· {employer.period}</span>
                    </li>
                  ))}
                </ul>
              )}
              <ul className="mt-4 space-y-2 max-w-3xl">
                {item.points.map((point) => (
                  <li key={point} className="flex gap-3 text-[var(--text-secondary)] leading-relaxed">
                    <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[var(--gold)]" />
                    {point}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
