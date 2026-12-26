import type { Metadata, Viewport } from "next";
import { Header, Footer } from "@/components/SiteShell";
import { siteConfig } from "@/lib/content";
import "./globals.css";
import "./openwork.css";
const socialTitle = "Beadivine | Handmade Beaded Bags & Accessories";
const socialDescription = "Explore handmade beaded bags, necklaces, men’s neck beads, waist beads, ties and bangles from Beadivine.";
const socialImage = {
  url: "https://beadivine.vercel.app/social-preview.jpg",
  width: 1200,
  height: 630,
  type: "image/jpeg",
  alt: "Beadivine openwork study with the dotted bow tie and its enlarged right wing.",
};

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || siteConfig.url),
  title: {
    default: `${siteConfig.name} · ${siteConfig.descriptor.toLowerCase()}`,
    template: `%s · ${siteConfig.name}`,
  },
  description: siteConfig.description,
  robots: { index: false, follow: true },
  openGraph: {
    type: "website",
    siteName: "Beadivine",
    url: "https://beadivine.vercel.app/",
    title: socialTitle,
    description: socialDescription,
    images: [socialImage],
  },
  twitter: {
    card: "summary_large_image",
    title: socialTitle,
    description: socialDescription,
    images: [socialImage],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#F6F0E4",
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
