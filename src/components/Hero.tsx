import { FiDownload, FiMail, FiPhone } from "react-icons/fi";
import data from "@/data/data.json";

const { profile, journey, stats } = data;

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute -top-40 -left-40 w-[36rem] h-[36rem] rounded-full bg-[radial-gradient(circle,rgba(212,180,131,0.3),transparent_65%)]"
      />
      <div className="relative max-w-6xl mx-auto px-5 md:px-10 pt-14 md:pt-20 pb-16">
        <div className="grid lg:grid-cols-[1.25fr_1fr] gap-12 lg:gap-16 items-start mb-14">
          <div>
            <p className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-[var(--border-soft)] text-sm text-[var(--text-secondary)] mb-8">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              {profile.availability} · {profile.location}
            </p>

            <p className="text-lg font-medium mb-4">
              {profile.name} <span className="text-[var(--text-muted)] font-normal">· {profile.eyebrow}</span>
            </p>

            <h1 className="font-serif text-5xl md:text-6xl leading-[1.08] text-balance mb-8">
              {profile.headline} <span className="text-[var(--gold)] italic">{profile.headlineAccent}</span>
            </h1>

            <div className="max-w-xl space-y-4 text-lg leading-relaxed text-[var(--text-secondary)] mb-10">
              {profile.story.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href={profile.cv}
                download="Paulina-Murzanska-CV.pdf"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[var(--bg-ink)] text-white font-medium hover:bg-[#1c3550] transition-colors"
              >
                <FiDownload aria-hidden="true" />
                Pobierz CV
              </a>
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[var(--text-primary)] font-medium hover:bg-white transition-colors"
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
          </div>

          <div className="rounded-3xl bg-[var(--bg-ink)] text-white p-7 md:p-8 shadow-xl shadow-[#12263a]/10">
            <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--gold-light)] mb-6">{data.journeyTitle}</h2>
            <ol className="relative border-l border-white/15 ml-1 space-y-5">
              {journey.map((step, index) => {
                const isLast = index === journey.length - 1;
                return (
                  <li key={step.year} className="relative pl-6">
                    <span
                      aria-hidden="true"
                      className={`absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full ${isLast ? "bg-emerald-400" : "bg-[var(--gold-light)]"}`}
                    />
                    <p className="flex flex-wrap items-baseline gap-x-3">
                      <span className="font-serif text-lg text-[var(--gold-light)]">{step.year}</span>
                      <span className="font-medium">{step.title}</span>
                    </p>
                    <p className="text-sm text-white/70">{step.text}</p>
                  </li>
                );
              })}
            </ol>
          </div>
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
