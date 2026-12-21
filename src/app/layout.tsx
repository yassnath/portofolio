import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { SitePreferencesProvider } from "@/components/site-preferences";
import { profile } from "@/data";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const siteUrl = profile.siteUrl;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Andreas Natanael Irawan | Full-Stack, Mobile & Software Engineer",
    template: "%s | Andreas Natanael Irawan",
  },
  description:
    "Portfolio of Andreas Natanael Irawan, an Information Systems graduate (GPA 3.86) building production web and mobile systems with Next.js, Laravel, C#, Flutter, Kotlin, PostgreSQL, and SQL Server.",
  keywords: [
    "Andreas Natanael Irawan",
    "Full-Stack Developer",
    "Mobile Developer",
    "Software Engineer",
    "Next.js Developer",
    "Laravel Developer",
    "Flutter Developer",
    "Kotlin Android Developer",
    "C# Developer",
    "Malang Indonesia",
    "REST API",
    "RBAC",
    "PostgreSQL",
    "SQL Server",
  ],
  authors: [{ name: profile.name, url: siteUrl }],
  creator: profile.name,
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
    apple: "/favicon.svg",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    title: "Andreas Natanael Irawan | Full-Stack, Mobile & Software Engineer",
    description:
      "Information Systems graduate (GPA 3.86) building production web and mobile systems with Next.js, Laravel, C#, Flutter, and Kotlin.",
    siteName: "Andreas Natanael Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Andreas Natanael Irawan | Full-Stack, Mobile & Software Engineer",
    description:
      "Information Systems graduate (GPA 3.86) building production web and mobile systems with Next.js, Laravel, C#, Flutter, and Kotlin.",
  },
  alternates: {
    canonical: siteUrl,
  },
  category: "technology",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0B0F19",
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  url: siteUrl,
  email: profile.email,
  jobTitle: "Full-Stack & Mobile Software Engineer",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Malang",
    addressCountry: "ID",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "University of Merdeka Malang",
  },
  sameAs: [profile.linkedin, profile.github],
};

const themeInitScript = `(() => {
  try {
    const theme = window.localStorage.getItem("portfolio-theme") === "light" ? "light" : "dark";
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
    const lang = window.localStorage.getItem("portfolio-language");
    if (lang === "in") document.documentElement.lang = "id";
  } catch {}
})();`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-theme="dark" className={inter.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>
        <a
          href="#main-content"
          className="focus-ring sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <SitePreferencesProvider>{children}</SitePreferencesProvider>
      </body>
    </html>
  );
}
