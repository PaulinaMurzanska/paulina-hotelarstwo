"use client";

import { useEffect, useRef, useState } from "react";
import data from "@/data/data.json";

const links = [
  { href: "#kompetencje", label: "Kompetencje" },
  { href: "#kryzys", label: "Pandemia" },
  { href: "#doswiadczenie", label: "Doświadczenie" },
  { href: "#technologia", label: "Technologia" },
  { href: "#wyksztalcenie", label: "Wykształcenie" },
];

const HEADER_HEIGHT = 64;
const SCROLL_THRESHOLD = 8;

export function Navigation() {
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const lastY = useRef(0);
  const ticking = useRef(false);

  useEffect(() => {
    lastY.current = window.scrollY;

    const update = () => {
      const y = window.scrollY;
      const delta = y - lastY.current;

      setScrolled(y > 0);

      if (y <= HEADER_HEIGHT) {
        setHidden(false);
      } else if (Math.abs(delta) > SCROLL_THRESHOLD) {
        setHidden(delta > 0);
      }

      if (Math.abs(delta) > SCROLL_THRESHOLD || y <= HEADER_HEIGHT) {
        lastY.current = y;
      }
      ticking.current = false;
    };

    const onScroll = () => {
      if (!ticking.current) {
        ticking.current = true;
        window.requestAnimationFrame(update);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 bg-[var(--bg-primary)]/85 backdrop-blur border-b border-[var(--border-soft)] transition-[translate,box-shadow] duration-300 ease-out motion-reduce:transition-none ${
        hidden ? "-translate-y-full" : "translate-y-0"
      } ${scrolled && !hidden ? "shadow-[0_4px_20px_rgba(18,38,58,0.08)]" : ""}`}
      onFocusCapture={() => setHidden(false)}
    >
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
