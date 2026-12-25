import type { Metadata, Viewport } from "next";
import { Caveat, Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";

import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { ContextualCursor } from "@/components/motion/ContextualCursor";
import { ScrollProgressBar } from "@/components/ui/ScrollProgressBar";
import { NADIKA_CONFIG } from "@/config/nadika";
import "./globals.css";


const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-playfair",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-jakarta",
});

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["500", "600"],
  display: "swap",
  variable: "--font-caveat",
});

export const viewport: Viewport = {
  themeColor: "#1D1410",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(NADIKA_CONFIG.siteUrl),
  title:
    "NADIKA Coffee & Eatery — Kafe Bukit & Spot Sunset di Dandenong Ranges, Melbourne",
  description:
    "Naik ke Nadika, Biarkan senja yang berbicara. Kafe dan eatery di Dandenong Ranges, Olinda, Melbourne, Australia. Buka setiap hari pukul 13.00 – 21.00 AEST.",
  keywords: [
    "kafe Melbourne",
    "coffee shop Dandenong Ranges",
    "Olinda cafe Melbourne",
    "kafe bukit Melbourne",
    "kafe sunset Melbourne",
    "Nadika Coffee and Eatery",
    "NADIKA coffee and forest",
    "NadikaDiAtasAwan",
  ],
  authors: [{ name: NADIKA_CONFIG.brand.name }],
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: NADIKA_CONFIG.brand.name,
    title:
      "NADIKA Coffee & Eatery — Kafe Bukit & Spot Sunset di Dandenong Ranges, Melbourne",
    description:
      "Naik ke Nadika, Biarkan senja yang berbicara. Kafe bukit di Dandenong Ranges, Olinda, Melbourne, Australia.",
    images: [
      {
        url: "/images/hero-senja-cup.jpg",
        width: 1920,
        height: 1080,
        alt: "Gelas kopi NADIKA Coffee & Eatery di teras kayu Dandenong Ranges menghadap matahari terbenam",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "NADIKA Coffee & Eatery — Kafe Bukit & Spot Sunset Melbourne",
    description:
      "Kopi hangat, makanan dapur rumahan, dan langit sore di Dandenong Ranges, Olinda, Melbourne. #NadikaDiAtasAwan",
    images: ["/images/hero-senja-cup.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "CafeOrCoffeeShop",
  name: NADIKA_CONFIG.brand.name,
  alternateName: NADIKA_CONFIG.brand.mapAlias,
  description:
    "Kafe bukit dan eatery di Dandenong Ranges, Olinda, Melbourne, Australia. Menyajikan kopi, minuman non-kopi, dan makanan hangat dengan pemandangan senja.",
  url: NADIKA_CONFIG.siteUrl,
  image: `${NADIKA_CONFIG.siteUrl}/images/hero-senja-cup.jpg`,
  servesCuisine: ["Coffee", "Indonesian", "Tea", "Cafe"],
  address: {
    "@type": "PostalAddress",
    streetAddress: "142 Mount Dandenong Tourist Rd",
    addressLocality: NADIKA_CONFIG.location.locality,
    addressRegion: NADIKA_CONFIG.location.region,
    postalCode: NADIKA_CONFIG.location.postalCode,
    addressCountry: NADIKA_CONFIG.location.country,
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: NADIKA_CONFIG.location.coordinates.lat,
    longitude: NADIKA_CONFIG.location.coordinates.lng,
  },
  sameAs: NADIKA_CONFIG.contact.socials.map((s) => s.url),
  hasMap: NADIKA_CONFIG.location.googleMapsUrl,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${playfair.variable} ${jakarta.variable} ${caveat.variable}`}
    >
      <body className="min-h-screen bg-[#1D1410] font-sans text-[#F4EFE6] antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />
        <SmoothScrollProvider>
          {/* 1.5px warm sunset reading progress hairline at top of viewport */}
          <ScrollProgressBar />
          {/* S13 Desktop-only contextual magnetic pill cursor */}
          <ContextualCursor />
          {/* Fixed 35mm analog film grain texture */}
          <div
            className="film-grain-overlay"
            aria-hidden="true"
            suppressHydrationWarning
          />
          {children}
        </SmoothScrollProvider>
      </body>
    </html>
  );
};
