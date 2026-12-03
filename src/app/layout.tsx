import type { Metadata } from "next";
import { Fraunces, Inter, Manrope, Plus_Jakarta_Sans } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Analytics from "@/components/Analytics";
import MotionProvider from "@/components/MotionProvider";
import { SITE_DESCRIPTION, SITE_TITLE } from "@/lib/seo";
import "./globals.css";

// Body: Inter (highly legible UI sans). Display: Manrope (geometric, premium headings).
// Variable names are kept so every existing page picks up the new pairing.
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

// Editorial serif for homepage headings (optical sizing keeps large display type crisp).
const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
  display: "swap",
});

// Display face for the homepage, header and footer ("Signal Blue" system).
const jakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://maaptrix.com"),
  // No default canonical: each page sets its own, and the 404 page must not claim the homepage's.
  title: {
    template: "%s | Maaptrix",
    default: SITE_TITLE,
  },
  description: SITE_DESCRIPTION,
  keywords: [
    "Maaptrix",
    "software products",
    "school transport management system",
    "school management software",
    "operational software",
    "subscription software",
    "B2B SaaS India",
  ],
  authors: [{ name: "Maaptrix Private Limited" }],
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: "https://maaptrix.com",
    siteName: "Maaptrix",
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
  // Google Search Console HTML-tag verification; set the token in the hosting environment.
  ...(process.env.GOOGLE_SITE_VERIFICATION && {
    verification: { google: process.env.GOOGLE_SITE_VERIFICATION },
  }),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      // Lets Next.js switch smooth scrolling off during route changes, so every new page opens at the top.
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${manrope.variable} ${fraunces.variable} ${jakarta.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-white text-brand-navy selection:bg-brand-blue selection:text-white">
        <MotionProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-xl focus:bg-white focus:px-4 focus:py-3 focus:text-sm focus:font-semibold focus:text-[#0757C9] focus:shadow-lg"
          >
            Skip to main content
          </a>
          <Navbar />
          <main id="main-content" className="flex-1 pt-[76px]">
            {children}
          </main>
          <Footer />
        </MotionProvider>
        <Analytics />
      </body>
    </html>
  );
}
