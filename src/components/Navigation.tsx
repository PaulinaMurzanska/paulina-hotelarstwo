import data from "@/data/data.json";

const links = [
  { href: "#kompetencje", label: "Kompetencje" },
  { href: "#kryzys", label: "Pandemia" },
  { href: "#doswiadczenie", label: "Doświadczenie" },
  { href: "#technologia", label: "Technologia" },
  { href: "#wyksztalcenie", label: "Wykształcenie" },
];

export function Navigation() {
  return (
    <header className="sticky top-0 z-50 bg-[var(--bg-primary)]/85 backdrop-blur border-b border-[var(--border-soft)]">
      <nav className="max-w-6xl mx-auto px-5 md:px-10 h-16 flex items-center justify-between gap-6" aria-label="Nawigacja główna">
        <a href="#" className="font-serif text-lg font-semibold">
          {data.profile.name}
        </a>
        <ul className="hidden md:flex items-center gap-7 text-sm text-[var(--text-secondary)]">
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="hover:text-[var(--text-primary)] transition-colors">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="#kontakt"
          className="px-4 py-2 rounded-full bg-[var(--bg-ink)] text-white text-sm font-medium hover:bg-[#1c3550] transition-colors"
        >
          Kontakt
        </a>
      </nav>
    </header>
  );
}
