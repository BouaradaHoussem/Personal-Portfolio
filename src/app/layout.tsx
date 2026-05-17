import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Sora } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

const siteUrl = "https://houssem-bouarada.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Houssem Bouarada — Offensive Security Engineer",
    template: "%s · Houssem Bouarada",
  },
  description:
    "Portfolio of Houssem Bouarada — penetration tester, bug bounty hunter, and AI-security engineer. eWPTX & CAPen certified. Open to internships across Europe.",
  keywords: [
    "Houssem Bouarada",
    "Penetration Tester",
    "Bug Bounty",
    "Web Application Security",
    "eWPTX",
    "CAPen",
    "DevSecOps",
    "Cloud Security",
    "AI Security",
    "Tunisia",
    "INSAT",
  ],
  authors: [{ name: "Houssem Bouarada" }],
  creator: "Houssem Bouarada",
  openGraph: {
    title: "Houssem Bouarada — Offensive Security Engineer",
    description:
      "Penetration tester & AI-security engineer. eWPTX + CAPen certified. Open to internships across Europe.",
    url: siteUrl,
    siteName: "Houssem Bouarada",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Houssem Bouarada — Offensive Security Engineer",
    description:
      "Penetration tester & AI-security engineer. eWPTX + CAPen certified.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

export const viewport: Viewport = {
  themeColor: "#070b14",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${sora.variable} ${jetbrains.variable}`}
    >
      <body className="min-h-screen bg-base font-sans text-slate-200 antialiased">
        {children}
      </body>
    </html>
  );
}
