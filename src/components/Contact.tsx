import { FiLinkedin, FiMail, FiMapPin, FiPhone } from "react-icons/fi";
import data from "@/data/data.json";

const { profile } = data;

const channels = [
  { icon: FiMail, label: "E-mail", value: profile.email, href: `mailto:${profile.email}` },
  { icon: FiPhone, label: "Telefon", value: profile.phone, href: profile.phoneHref },
  { icon: FiLinkedin, label: "LinkedIn", value: "Paulina Murzańska", href: profile.linkedin },
  { icon: FiMapPin, label: "Lokalizacja", value: profile.location },
];

export function Contact() {
  return (
    <section id="kontakt" className="py-20 md:py-28 scroll-mt-16">
      <div className="max-w-4xl mx-auto px-5 md:px-10 text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--gold)] mb-3">Kontakt</p>
        <h2 className="font-serif text-3xl md:text-5xl leading-tight mb-6">Porozmawiajmy o Twoim hotelu</h2>
        <p className="text-lg text-[var(--text-secondary)] mb-10">Szukam roli, w której mogę wziąć odpowiedzialność za obiekt, zespół i wyniki.</p>

        <ul className="flex flex-wrap justify-center gap-2 mb-12" aria-label="Role, których szukam">
          {profile.lookingFor.map((role) => (
            <li key={role} className="px-4 py-2 rounded-full bg-white border border-[var(--border-soft)] text-sm">
              {role}
            </li>
          ))}
        </ul>

        <ul className="grid sm:grid-cols-2 gap-4 text-left">
          {channels.map(({ icon: Icon, label, value, href }) => {
            const content = (
              <>
                <span className="w-11 h-11 rounded-xl bg-[var(--bg-ink)] text-[var(--gold-light)] flex items-center justify-center flex-shrink-0">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-xs uppercase tracking-wide text-[var(--text-muted)]">{label}</span>
                  <span className="block font-medium">{value}</span>
                </span>
              </>
            );
            return (
              <li key={label}>
                {href ? (
                  <a href={href} className="flex items-center gap-4 rounded-2xl bg-white border border-[var(--border-soft)] p-4 hover:border-[var(--gold)] transition-colors">
                    {content}
                  </a>
                ) : (
                  <div className="flex items-center gap-4 rounded-2xl bg-white border border-[var(--border-soft)] p-4">{content}</div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
