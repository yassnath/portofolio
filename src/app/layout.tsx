import type { Metadata, Viewport } from "next";
import { SitePreferencesProvider } from "@/components/site-preferences";
import "./globals.css";

const siteUrl = "https://andreas-nath.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Andreas Natanael Irawan | Software, Digital Operations & Production Portfolio",
    template: "%s | Andreas Natanael Irawan",
  },
  description:
    "Portfolio of Andreas Natanael Irawan, an Information Systems graduate from Malang with experience in software development, mobile apps, digital operations, website administration, cybersecurity, content, and live multimedia production.",
  keywords: [
    "Andreas Natanael Irawan",
    "Fullstack Developer",
    "Mobile Developer",
    "Software Developer",
    "Next.js Developer",
    "Laravel Developer",
    "Flutter Developer",
    "Malang Indonesia",
    "ERP System",
    "POS System",
    "Digital Operations",
    "Website Administrator",
    "Live Streaming",
    "Multimedia Production",
  ],
  authors: [{ name: "Andreas Natanael Irawan", url: siteUrl }],
  creator: "Andreas Natanael Irawan",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
    apple: "/favicon.svg",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    title: "Andreas Natanael Irawan | Software, Digital Operations & Production Portfolio",
    description:
      "Information Systems graduate with a hybrid background in full-stack development, mobile applications, digital operations, website administration, cybersecurity, content, and live production.",
    siteName: "Andreas Nath Portfolio",
    images: [
      {
        url: "/og-image.svg",
        width: 1200,
        height: 630,
        alt: "Andreas Natanael Irawan software digital operations and production portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Andreas Natanael Irawan | Software, Digital Operations & Production Portfolio",
    description:
      "Information Systems graduate combining software development, digital operations, website administration, cybersecurity, content, and multimedia production experience.",
    images: ["/og-image.svg"],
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

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-theme="dark">
      <body>
        <SitePreferencesProvider>{children}</SitePreferencesProvider>
      </body>
    </html>
  );
}
