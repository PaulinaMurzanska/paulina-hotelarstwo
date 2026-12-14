import data from "@/data/data.json";
import { SectionHeader } from "./SectionHeader";

export function Education() {
  return (
    <section id="wyksztalcenie" className="py-20 md:py-28 bg-white scroll-mt-16">
      <div className="max-w-6xl mx-auto px-5 md:px-10">
        <SectionHeader eyebrow="Wykształcenie i języki" title="Ekonomia, zarządzanie ludźmi i finanse" />
        <div className="grid lg:grid-cols-[2fr_1fr] gap-10">
          <ul className="space-y-6">
            {data.education.map((item) => (
              <li key={item.degree} className="border-b border-[var(--border-soft)] pb-6 last:border-0">
                <div className="flex flex-wrap items-baseline justify-between gap-x-6">
                  <h3 className="font-serif text-xl">{item.degree}</h3>
                  <p className="text-sm text-[var(--text-muted)]">{item.years}</p>
                </div>
                <p className="text-[var(--text-secondary)]">{item.field}</p>
                <p className="text-sm text-[var(--text-muted)]">{item.school}</p>
              </li>
            ))}
          </ul>
          <div className="space-y-5">
            <div className="rounded-2xl bg-[var(--bg-primary)] border border-[var(--border-soft)] p-6">
              <h3 className="font-serif text-xl mb-4">Języki</h3>
              <dl className="space-y-3">
                {data.languages.map((language) => (
                  <div key={language.name} className="flex justify-between gap-4">
                    <dt className="font-medium">{language.name}</dt>
                    <dd className="text-[var(--text-secondary)]">{language.level}</dd>
                  </div>
                ))}
              </dl>
              <ul className="mt-4 pt-4 border-t border-[var(--border-soft)] text-sm text-[var(--text-secondary)]">
                {data.extras.map((extra) => (
                  <li key={extra}>{extra}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl bg-[var(--bg-primary)] border border-[var(--border-soft)] p-6">
              <h3 className="font-serif text-xl mb-4">Kursy branżowe</h3>
              <ul className="space-y-3">
                {data.courses.map((course) => (
                  <li key={course.name} className="flex justify-between gap-4">
                    <span className="font-medium">{course.name}</span>
                    <span className="text-sm text-[var(--text-muted)]">{course.year}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
