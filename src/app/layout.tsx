import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import data from "@/data/data.json";
import "./globals.css";

const { profile } = data;

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "latin-ext"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin", "latin-ext"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

const title = `${profile.name} | ${profile.role} z doświadczeniem w IT`;
const description = profile.summary;

export const metadata: Metadata = {
  metadataBase: new URL(profile.website),
  title,
  description,
  keywords: [
    "manager hotelu",
    "dyrektor hotelu",
    "kierownik hotelu",
    "kategoryzacja hotelu",
    "HACCP",
    "hotelarstwo",
    "otwarcie hotelu",
    "pre-opening",
    "zarządzanie zespołem",
    "procedury operacyjne",
    "budżet hotelu",
    "KPI",
    "Kraków",
  ],
  authors: [{ name: profile.name, url: profile.website }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    locale: "pl_PL",
    url: profile.website,
    title,
    description,
    siteName: profile.name,
  },
  icons: { icon: "/favicon.svg" },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.role,
  description: profile.summary,
  url: profile.website,
  email: `mailto:${profile.email}`,
  telephone: profile.phone,
  address: { "@type": "PostalAddress", addressLocality: profile.location, addressCountry: "PL" },
  knowsLanguage: ["pl", "en"],
  sameAs: [profile.linkedin, profile.itPortfolio],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pl">
      <body className={`${inter.variable} ${playfair.variable} antialiased`}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />
        {children}
      </body>
    </html>
  );
}
