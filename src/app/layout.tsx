import type { Metadata, Viewport } from "next";
import { Header, Footer } from "@/components/SiteShell";
import { siteConfig } from "@/lib/content";
import "./globals.css";
export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || siteConfig.url),
  title: {
    default: `${siteConfig.name} · ${siteConfig.descriptor.toLowerCase()}`,
    template: `%s · ${siteConfig.name}`,
  },
  description: siteConfig.description,
  robots: { index: false, follow: true },
  openGraph: {
    title: `${siteConfig.name} · ${siteConfig.descriptor.toLowerCase()}`,
    description: siteConfig.description,
    images: ["/images/portfolio/bd-0198.webp"],
  },
};
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#F5F0E8",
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
