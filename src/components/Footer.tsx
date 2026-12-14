import data from "@/data/data.json";

export function Footer() {
  return (
    <footer className="border-t border-[var(--border-soft)] py-8">
      <div className="max-w-6xl mx-auto px-5 md:px-10 flex flex-wrap justify-between gap-4 text-sm text-[var(--text-muted)]">
        <p>
          © {new Date().getFullYear()} {data.profile.name}
        </p>
        <a href={data.profile.itPortfolio} className="hover:text-[var(--text-primary)] transition-colors">
          Portfolio IT (EN)
        </a>
      </div>
    </footer>
  );
}
