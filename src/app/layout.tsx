import { Analytics } from "@vercel/analytics/next";
import type { Metadata } from "next";
import { Public_Sans } from "next/font/google";
import { education, siteConfig, skills } from "@/lib/data";
import "./globals.css";

const publicSans = Public_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Yash Bhidawe — Full-Stack Engineer",
  description: siteConfig.bio,
  keywords: [
    "Yash Bhidawe",
    "Full-Stack Engineer",
    "Software Engineer",
    "Pune",
    "React",
    "Next.js",
    "FastAPI",
    "TypeScript",
    "React Three Fiber",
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
    description: siteConfig.bio,
    url: "/",
    siteName: "Yash Bhidawe Portfolio",
    locale: "en_US",
    type: "website",
    // og:image comes from app/opengraph-image.tsx
  },
  twitter: {
    card: "summary_large_image",
    title: "Yash Bhidawe — Full-Stack Engineer",
    description: siteConfig.bio,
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
    jobTitle: siteConfig.currentRole,
    alumniOf: { "@type": "CollegeOrUniversity", name: education.school },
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
    knowsAbout: Object.values(skills).flat(),
    sameAs: [
      "https://github.com/yashbhidawe",
      "https://linkedin.com/in/itsokyash",
      "https://x.com/itsokyash_",
    ],
  };

  return (
    <html lang="en" className={publicSans.variable}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Analytics />
        {children}
      </body>
    </html>
  );
}
