/**
 * app/layout.tsx
 * 
 * Root layout — wires together:
 * - Geist fonts (built into Next.js)
 * - Space Grotesk via next/font/google
 * - globals.css design system
 * - SmoothScroll (Lenis, driven by the GSAP ticker)
 * - Navbar & Footer (persistent across all pages)
 * - One light theme only: off-white paper, ink text, jade accent
 * - GA4 (only when NEXT_PUBLIC_GA_ID is set)
 */

import type { Metadata, Viewport } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Space_Grotesk } from "next/font/google"
import { Navbar } from "@/components/layout/Navbar"
import { SmoothScroll } from "@/components/layout/SmoothScroll"
import { PageTransition } from "@/components/layout/PageTransition"
import { Footer } from "@/components/layout/Footer"
import { SiteIntro } from "@/components/layout/SiteIntro"
import { JsonLd } from "@/components/seo/JsonLd"
import { Analytics } from "@/components/analytics/Analytics"
import { PERSON_NAME, SITE_NAME, SITE_URL, siteSchema } from "@/lib/seo"
import "./globals.css"

// The intro curtain plays on every full page load, on every page, refreshes
// included. Moving between pages inside the site does not replay it.

// Space Grotesk — display font for headings and the wordmark
const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Ubaid Dev | Websites, Local SEO & Business Systems",
    template: "%s | Ubaid Dev",
  },
  description:
    "Ubaid Dev builds brand design, websites and local SEO for clinics and trades, plus restaurant POS systems, dashboards and AI automation. Run by Muhammad Ubaidullah.",
  keywords: [
    "full stack developer",
    "freelance web developer",
    "website development for small business",
    "custom dashboard development",
    "internal tool development",
    "AI automation services",
    "AI workflow automation",
    "generative AI development",
    "SEO services",
    "technical SEO",
    "SaaS development",
    "Next.js developer",
    "React developer",
    "Node.js developer",
    "remote developer",
  ],
  authors: [{ name: PERSON_NAME, url: `${SITE_URL}/about` }],
  creator: PERSON_NAME,
  publisher: SITE_NAME,
  category: "Web Development",
  applicationName: SITE_NAME,
  formatDetection: { telephone: false, email: false, address: false },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: "Ubaid Dev | Websites, Local SEO & Business Systems",
    description:
      "Websites and local SEO for clinics and trades, plus restaurant POS, dashboards and AI automation.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ubaid Dev | Websites, Local SEO & Business Systems",
    description:
      "Websites and local SEO for clinics and trades, plus restaurant POS, dashboards and AI automation.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: { icon: "/favicon.ico", shortcut: "/favicon.ico" },
  referrer: "origin-when-cross-origin",
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  colorScheme: "light",
  themeColor: "#F8F8F6",
}

const INTRO_GATE_SCRIPT = `try{var r=document.documentElement,s=sessionStorage,k="site-intro-seen";if(s.getItem(k)||matchMedia("(prefers-reduced-motion: reduce)").matches){r.dataset.siteIntro="done"}else{s.setItem(k,"1")}}catch(e){}`

interface RootLayoutProps {
  children: React.ReactNode
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    // suppressHydrationWarning: SiteIntro sets data-site-intro on the client.
    <html
      lang="en"
      data-site-intro="playing"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${GeistSans.variable} ${GeistMono.variable} ${spaceGrotesk.variable}`}
    >
      <body className="flex min-h-screen flex-col">
        {/* Runs before the first paint: the intro plays once per browser session and
            never under reduced motion, so repeat page loads show content immediately. */}
        <script dangerouslySetInnerHTML={{ __html: INTRO_GATE_SCRIPT }} />
        <JsonLd data={siteSchema} />
        <SmoothScroll />
        <PageTransition />
        <SiteIntro />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  )
}
