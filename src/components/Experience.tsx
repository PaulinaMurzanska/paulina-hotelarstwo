import data from "@/data/data.json";
import type { ExperienceItem } from "@/types";
import { SectionHeader } from "./SectionHeader";

const experience = data.experience as ExperienceItem[];

export function Experience() {
  return (
    <section id="doswiadczenie" className="py-20 md:py-28 bg-white scroll-mt-16">
      <div className="max-w-6xl mx-auto px-5 md:px-10">
        <SectionHeader eyebrow="Doświadczenie" title="Ponad 11 lat w hotelarstwie, ponad 4 lata w IT" />
        <ol className="border-l border-[var(--border-soft)] ml-2 space-y-14">
          {experience.map((item) => (
            <li key={item.title} className="relative pl-8">
              <span aria-hidden="true" className="absolute -left-[7px] top-2 h-3.5 w-3.5 rounded-full bg-[var(--gold)] ring-4 ring-white" />
              <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                <h3 className="font-serif text-2xl">
                  {item.title} <span className="text-[var(--gold)] text-xl">· {item.org}</span>
                </h3>
                <p className="text-sm text-[var(--text-muted)]">{item.period}</p>
              </div>
              {item.context && <p className="mt-1 text-[var(--text-muted)]">{item.context}</p>}

              {item.milestones && (
                <ol className="mt-5 grid sm:grid-cols-2 lg:grid-cols-5 gap-3" aria-label="Najważniejsze etapy">
                  {item.milestones.map((milestone) => (
                    <li key={milestone.year} className="rounded-xl bg-[var(--bg-primary)] border border-[var(--border-soft)] p-4">
                      <span className="block font-serif text-2xl text-[var(--gold)]">{milestone.year}</span>
                      <span className="block mt-1 text-sm leading-relaxed text-[var(--text-secondary)]">{milestone.text}</span>
                    </li>
                  ))}
                </ol>
              )}

              <ul className="mt-5 space-y-2 max-w-3xl">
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
