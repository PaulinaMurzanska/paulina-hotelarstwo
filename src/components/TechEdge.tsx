import { FiArrowUpRight } from "react-icons/fi";
import data from "@/data/data.json";
import { SectionHeader } from "./SectionHeader";

const { techEdge, profile } = data;

export function TechEdge() {
  return (
    <section id="technologia" className="py-20 md:py-28 bg-[var(--bg-ink)] text-white scroll-mt-16">
      <div className="max-w-6xl mx-auto px-5 md:px-10">
        <SectionHeader eyebrow="Mój atut" title={techEdge.title} subtitle={techEdge.description} light />
        <ul className="grid sm:grid-cols-2 gap-5 mb-10">
          {techEdge.points.map((point) => (
            <li key={point.title} className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <h3 className="font-serif text-xl text-[var(--gold-light)] mb-2">{point.title}</h3>
              <p className="text-white/80 leading-relaxed">{point.description}</p>
            </li>
          ))}
        </ul>
        <a
          href={profile.itPortfolio}
          className="inline-flex items-center gap-2 text-[var(--gold-light)] font-medium hover:text-white transition-colors"
        >
          Zobacz moje portfolio IT
          <FiArrowUpRight aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
