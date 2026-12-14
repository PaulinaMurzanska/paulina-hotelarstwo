import { FiMail, FiPhone } from "react-icons/fi";
import data from "@/data/data.json";

const { profile, stats } = data;

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute -top-40 -right-40 w-[36rem] h-[36rem] rounded-full bg-[radial-gradient(circle,rgba(212,180,131,0.35),transparent_65%)]"
      />
      <div className="relative max-w-6xl mx-auto px-5 md:px-10 pt-16 md:pt-24 pb-16">
        <p className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-[var(--border-soft)] text-sm text-[var(--text-secondary)] mb-8">
          <span className="h-2 w-2 rounded-full bg-emerald-500" />
          {profile.availability} · {profile.location}
        </p>

        <p className="text-lg font-medium mb-4">
          {profile.name} <span className="text-[var(--text-muted)] font-normal">· {profile.role}</span>
        </p>

        <h1 className="font-serif text-5xl md:text-7xl leading-[1.05] mb-8">
          {profile.headline.map((line, index) => (
            <span key={line} className={`block ${index === profile.headline.length - 1 ? "text-[var(--gold)] italic" : ""}`}>
              {line}
            </span>
          ))}
        </h1>

        <p className="max-w-2xl text-lg md:text-xl leading-relaxed text-[var(--text-secondary)] mb-10">{profile.intro}</p>

        <div className="flex flex-wrap gap-3 mb-16">
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[var(--bg-ink)] text-white font-medium hover:bg-[#1c3550] transition-colors"
          >
            <FiMail aria-hidden="true" />
            Napisz do mnie
          </a>
          <a
            href={profile.phoneHref}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[var(--text-primary)] font-medium hover:bg-white transition-colors"
          >
            <FiPhone aria-hidden="true" />
            {profile.phone}
          </a>
        </div>

        <dl className="grid grid-cols-2 lg:grid-cols-4 gap-px rounded-2xl overflow-hidden border border-[var(--border-soft)] bg-[var(--border-soft)]">
          {stats.map((stat) => (
            <div key={stat.label} className="bg-white p-5 md:p-6">
              <dt className="sr-only">{stat.label}</dt>
              <dd>
                <span className="block font-serif text-4xl text-[var(--gold)]">{stat.value}</span>
                <span className="block mt-1 text-sm text-[var(--text-secondary)]">{stat.label}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
