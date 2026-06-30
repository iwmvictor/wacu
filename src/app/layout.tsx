import type { Metadata, Viewport } from "next";
import { Toaster } from "react-hot-toast";
import { CartProvider } from "@/hooks/useCart";
import { RecentlyViewedProvider } from "@/hooks/useRecentlyViewed";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import MobileNav from "@/components/layout/MobileNav";
import PWAInstallBanner from "@/components/ui/PWAInstallBanner";
import FirstVisitPopup from "@/components/ui/FirstVisitPopup";
import { OrganizationSchema, WebsiteSchema } from "@/components/seo/StructuredData";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Wacu | Rwanda's Curated Productivity Marketplace", template: "%s | Wacu" },
  description:
    "Discover intentionally curated planners, journals, workspace essentials and handcrafted products. Based in Kigali, Rwanda. Free shipping on orders over RWF 50,000.",
  keywords: ["productivity", "planners", "journals", "workspace", "Rwanda", "Kigali", "handmade", "stationery", "creative", "digital downloads", "habit tracker", "notebooks"],
  metadataBase: new URL("https://wacu.rw"),
  alternates: { canonical: "https://wacu.rw" },
  openGraph: {
    type: "website",
    locale: "en_RW",
    url: "https://wacu.rw",
    siteName: "Wacu",
    title: "Wacu | Rwanda's Curated Productivity Marketplace",
    description: "Intentionally curated products for productive, creative living. From Kigali with love.",
    images: [{ url: "/images/brand/og-image.png", width: 1200, height: 630, alt: "Wacu — Curated Productivity Marketplace" }],
  },
  twitter: { card: "summary_large_image", site: "@wacurw", creator: "@wacurw" },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
  manifest: "/manifest.json",
  appleWebApp: { capable: true, statusBarStyle: "black-translucent", title: "Wacu" },
  formatDetection: { telephone: true },
  other: {
    "mobile-web-app-capable": "yes",
    "msapplication-TileColor": "#2f6b4f",
    "msapplication-TileImage": "/icons/icon-144.png",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#2f6b4f" },
    { media: "(prefers-color-scheme: light)", color: "#2f6b4f" },
  ],
  colorScheme: "dark",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr">
      <head>
        <OrganizationSchema />
        <WebsiteSchema />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="dns-prefetch" href="https://fonts.googleapis.com" />
        {/* AI/Bot readability meta */}
        <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large" />
        <meta name="geo.region" content="RW-01" />
        <meta name="geo.placename" content="Kigali" />
        <meta name="geo.position" content="-1.9441;30.0619" />
        <meta name="ICBM" content="-1.9441, 30.0619" />
        <meta httpEquiv="content-language" content="en-rw" />
        {/* PWA */}
        <link rel="apple-touch-icon" sizes="180x180" href="/icons/icon-192.png" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <link rel="icon" type="image/svg+xml" href="/images/brand/icon.svg" />
      </head>
      <body>
        <CartProvider>
          <RecentlyViewedProvider>
            <Toaster
              position="bottom-center"
              toastOptions={{
                className: "toast-wacu",
                duration: 3000,
                success: { iconTheme: { primary: "#4caf7d", secondary: "#272727" } },
                error: { iconTheme: { primary: "#e05252", secondary: "#272727" } },
              }}
            />
            <Header />
            <main style={{ flex: 1, minHeight: "80vh" }}>
              {children}
            </main>
            <Footer />
            <MobileNav />
            <PWAInstallBanner />
            <FirstVisitPopup />
          </RecentlyViewedProvider>
        </CartProvider>
        {/* PWA service worker registration */}
        <script dangerouslySetInnerHTML={{
          __html: `
            if ('serviceWorker' in navigator) {
              window.addEventListener('load', () => {
                navigator.serviceWorker.register('/sw.js').catch(() => {});
              });
            }
          `
        }} />
      </body>
    </html>
  );
}
