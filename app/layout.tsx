import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "./_components/Header";
import Footer from "./_components/Footer";
import { site, siteSchema } from "./_lib/business";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: {
    default: "Fumigation Kenya | Fumigation & Pest Control by Pestraid Kenya",
    template: "%s | Fumigation Kenya",
  },
  description: "Fumigation, termite control, bed bug treatment, cockroach and rodent control across Kenya. Fumigation Kenya is a Pestraid Kenya service. Call 0710 907 628, open 24 hours.",
  keywords: ["termite control Kenya", "pest control Kenya", "fumigation Kenya", "bed bug treatment Kenya", "cockroach control Nairobi", "rodent control Kenya"],
  applicationName: site.name,
  metadataBase: new URL("https://fumigationkenya.co.ke"),
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_KE",
    url: "https://fumigationkenya.co.ke",
    siteName: site.name,
    title: "Fumigation Kenya | Fumigation & Pest Control by Pestraid Kenya",
    description: "Fumigation and pest control across Kenya. A Pestraid Kenya service.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Fumigation Kenya | A Pestraid Kenya Service",
    description: "Fumigation and pest control across Kenya, by Pestraid Kenya. Call 0710 907 628.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-KE" className={inter.variable}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(siteSchema()) }}
        />
      </head>
      <body style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
        <Header />
        <main style={{ flex: 1 }}>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
