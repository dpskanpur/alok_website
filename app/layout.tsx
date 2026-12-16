import type { Metadata, Viewport } from "next";
import { DM_Sans, PT_Sans } from "next/font/google";
import { site } from "@/lib/site";
import "./globals.css";

const body = DM_Sans({ subsets: ["latin"], weight: ["300", "400", "500", "700"], variable: "--font-body", display: "swap" });
const display = PT_Sans({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-display", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Alok Kumar Singh — Engineering Manager, Cloud Platform & Security",
    template: "%s | Alok Kumar Singh",
  },
  description: "Engineering Manager at SADA, An Insight Company, leading a 30+ person Platform Engineering, Cloud Security and SRE team. 40+ enterprise Google Cloud projects delivered, 98% on time.",
  keywords: [
    "Alok Kumar Singh",
    "Engineering Manager",
    "Platform Engineering",
    "Cloud Security",
    "Site Reliability Engineering",
    "Google Cloud Professional Cloud Architect",
    "GKE",
    "Terraform",
    "FinOps",
    "SADA",
  ],
  authors: [{ name: "Alok Kumar Singh", url: site.linkedin.url }],
  creator: "Alok Kumar Singh",
  publisher: "Alok Kumar Singh",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Alok Kumar Singh — Engineering Manager, Cloud Platform & Security",
    description: "Engineering Manager leading a 30+ person Platform, Security and SRE team on Google Cloud. 100+ workloads migrated, $250K+ in annual cloud savings for clients.",
    url: site.url,
    siteName: "Alok Kumar Singh",
    locale: "en_US",
    type: "profile",
    images: [
      {
        url: "/images/alok.jpg",
        width: 600,
        height: 600,
        alt: "Alok Kumar Singh",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Alok Kumar Singh — Engineering Manager, Cloud Platform & Security",
    description: "Engineering Manager leading a 30+ person Platform, Security and SRE team on Google Cloud. 100+ workloads migrated, $250K+ in annual cloud savings for clients.",
    images: ["/images/alok.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#09090b" },
  ],
};

// Runs before paint: applies the saved/system theme and enables scroll reveal, so there is no flash.
const themeScript = `(function(){try{var t=localStorage.getItem('theme');var d=t?t==='dark':window.matchMedia('(prefers-color-scheme: dark)').matches;var c=document.documentElement.classList;if(d)c.add('dark');c.add('js');}catch(e){}})();`;

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Alok Kumar Singh",
  url: site.url,
  image: `${site.url}/images/alok.jpg`,
  jobTitle: "Engineering Manager, Cloud Platform & Security",
  worksFor: {
    "@type": "Organization",
    name: "SADA, An Insight Company",
    url: "https://sada.com"
  },
  sameAs: [
    site.linkedin.url,
    "https://flowcv.com/resume/fl37r5sdsr"
  ],
  knowsAbout: [
    "Google Cloud Platform",
    "Kubernetes (GKE)",
    "Terraform",
    "Cloud Security",
    "Site Reliability Engineering",
    "FinOps",
    "Engineering Management"
  ]
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${body.variable} ${display.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen bg-white text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100 font-sans antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:bg-zinc-900 focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
