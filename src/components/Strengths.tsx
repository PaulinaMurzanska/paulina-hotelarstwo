import type { IconType } from "react-icons";
import { FiClipboard, FiCpu, FiKey, FiShield, FiSmile, FiTrendingUp, FiUsers } from "react-icons/fi";
import data from "@/data/data.json";
import { SectionHeader } from "./SectionHeader";

const icons: Record<string, IconType> = {
  key: FiKey,
  clipboard: FiClipboard,
  trending: FiTrendingUp,
  users: FiUsers,
  smile: FiSmile,
  shield: FiShield,
  cpu: FiCpu,
};

export function Strengths() {
  return (
    <section id="kompetencje" className="py-20 md:py-28 bg-white scroll-mt-16">
      <div className="max-w-6xl mx-auto px-5 md:px-10">
        <SectionHeader
          eyebrow="Co wnoszę"
          title="Doświadczenie, które przekłada się na sprawnie działający hotel"
          subtitle="Od planu otwarcia, przez zespół i budżet, po codzienną obsługę gości."
        />
        <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {data.strengths.map((strength) => {
            const Icon = icons[strength.icon] ?? FiKey;
            return (
              <li key={strength.title} className="rounded-2xl border border-[var(--border-soft)] bg-[var(--bg-primary)] p-6">
                <div className="w-11 h-11 rounded-xl bg-[var(--bg-ink)] text-[var(--gold-light)] flex items-center justify-center mb-5">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="font-serif text-xl mb-2">{strength.title}</h3>
                <p className="text-[var(--text-secondary)] leading-relaxed">{strength.description}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
