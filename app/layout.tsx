import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Topbar } from "@/components/Topbar";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ScrollEffects } from "@/components/ScrollEffects";
import { BackToTop } from "@/components/BackToTop";
import { JsonLd } from "@/components/ui/JsonLd";
import { site, seo, googleFontsHref, fontVars } from "@/data/siteData";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: seo.home.title, template: `%s | ${site.name}` },
  description: seo.home.description,
  keywords: site.keywords,
  applicationName: site.name,
  alternates: { canonical: "/" },
  openGraph: { type: "website", siteName: site.name, locale: "en_US", title: seo.home.title, description: seo.home.description, url: site.url, images: [{ url: site.ogImage, width: 2000, height: 1333, alt: site.name }] },
  twitter: { card: "summary_large_image", title: seo.home.title, description: seo.home.description, images: [site.ogImage] },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
  icons: { icon: site.logoMark, apple: site.logoMark }
};

export const viewport: Viewport = { themeColor: "#0f3d8c", width: "device-width", initialScale: 1 };

const orgLd = {
  "@context": "https://schema.org", "@type": "NGO", name: site.name, alternateName: `${site.name} - ${site.tagline}`, url: site.url,
  logo: `${site.url}${site.logo}`, image: `${site.url}${site.ogImage}`, description: site.description, foundingDate: String(site.foundingYear),
  email: site.email, telephone: site.phone, address: { "@type": "PostalAddress", streetAddress: "123 Main Street, Suite 400", addressLocality: "Austin", addressRegion: "TX", postalCode: "78701", addressCountry: "US" },
  sameAs: Object.values(site.socials), potentialAction: { "@type": "DonateAction", target: `${site.url}/donate` }
};

const animGate = `(function(){try{if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.classList.add('anim')}}catch(e){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-US" className="scroll-smooth" style={fontVars as React.CSSProperties} suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href={googleFontsHref} />
        <script dangerouslySetInnerHTML={{ __html: animGate }} />
        <JsonLd data={orgLd} />
      </head>
      <body className="flex min-h-screen flex-col overflow-x-clip bg-cream font-body text-ink antialiased selection:bg-brand selection:text-white [&_svg]:transition-transform [&_svg]:duration-300 [&_svg:hover]:scale-125 [&_a:hover_svg]:scale-110 [&_button:hover_svg]:scale-110">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2">Skip to content</a>
        <Topbar />
        <Navbar />
        <main id="main" className="flex-1">{children}</main>
        <Footer />
        <ScrollEffects />
        <BackToTop />
      </body>
    </html>
  );
}
