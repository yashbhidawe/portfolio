import { Analytics } from "@vercel/analytics/next";
import type { Metadata } from "next";
import { Newsreader, Public_Sans } from "next/font/google";
import { ThemeProvider } from "@/lib/theme-context";
import { siteConfig } from "@/lib/data";
import ThemeTransition from "@/components/theme-transition";
import "./globals.css";

const newsreader = Newsreader({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const publicSans = Public_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Yash Bhidawe — Full-Stack Engineer",
  description:
    "Yash Bhidawe is a Full-Stack Software Engineer building scalable systems and pixel-perfect UIs. Explore my digital archive of MERN & FastAPI apps and AI tools.",
  keywords: [
    "Yash Bhidawe",
    "Full-Stack Engineer",
    "Software Engineer",
    "Pune",
    "React",
    "Next.js",
    "FastAPI",
    "TypeScript",
    "MERN",
    "AI Tools",
  ],
  authors: [{ name: "Yash Bhidawe", url: siteConfig.url }],
  creator: "Yash Bhidawe",
  metadataBase: new URL(siteConfig.url),
  alternates: {
    canonical: "/",
    types: {
      "application/rss+xml": "/feed.xml",
    },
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
  openGraph: {
    title: "Yash Bhidawe — Full-Stack Engineer",
    description:
      "Yash Bhidawe is a Full-Stack Software Engineer building scalable systems and pixel-perfect UIs. Explore my digital archive of MERN & FastAPI apps and AI tools.",
    url: "/",
    siteName: "Yash Bhidawe Portfolio",
    locale: "en_US",
    type: "website",
    // og:image comes from app/opengraph-image.tsx
  },
  twitter: {
    card: "summary_large_image",
    title: "Yash Bhidawe — Full-Stack Engineer",
    description:
      "Yash Bhidawe is a Full-Stack Software Engineer building scalable systems and pixel-perfect UIs. Explore my digital archive of MERN & FastAPI apps and AI tools.",
    creator: "@itsokyash_",
    // twitter:image comes from app/twitter-image.tsx
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Yash Bhidawe",
    url: siteConfig.url,
    image: `${siteConfig.url}/opengraph-image`,
    jobTitle: "Full-Stack Software Engineer",
    worksFor: {
      "@type": "Organization",
      name: siteConfig.currentCompany,
      url: siteConfig.currentCompanyUrl,
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Pune",
      addressCountry: "IN",
    },
    knowsAbout: ["React", "Next.js", "TypeScript", "Node.js", "MongoDB", "FastAPI", "PostgreSQL"],
    sameAs: [
      "https://github.com/yashbhidawe",
      "https://linkedin.com/in/itsokyash",
      "https://x.com/itsokyash_",
    ],
  };

  return (
    <html lang="en" className={`${newsreader.variable} ${publicSans.variable}`} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('theme');if(t==='dark'||(!t&&matchMedia('(prefers-color-scheme:dark)').matches))document.documentElement.classList.add('dark')}catch(e){}})()`,
          }}
        />
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <ThemeProvider>
          <ThemeTransition />
          <Analytics />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
