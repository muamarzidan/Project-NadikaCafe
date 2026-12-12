import type { Metadata } from "next";

import { Footer } from "@/components/layout/Footer";
import { MobileQuickBar } from "@/components/layout/MobileQuickBar";
import { Navbar } from "@/components/layout/Navbar";
import { GalleryMasonryView } from "@/components/sections/GalleryMasonryView";


export const metadata: Metadata = {
  title:
    "Galeri Foto — NADIKA Coffee & Eatery | Dandenong Ranges, Melbourne",
  description:
    "Lihat koleksi foto asli dek kayu, kabut perbukitan, kopi, dan pemandangan senja di NADIKA Coffee & Eatery, Dandenong Ranges, Olinda, Melbourne.",
  openGraph: {
    title: "Galeri Foto — NADIKA Coffee & Eatery",
    description:
      "Sudut tenang dan langit senja Dandenong Ranges dalam galeri NADIKA.",
    images: [
      {
        url: "/images/deck-panorama.jpg",
        width: 1920,
        height: 1080,
        alt: "Panorama dek kayu NADIKA Coffee & Eatery menghadap bukit berkabut Melbourne",
      },
    ],
  },
};

export default function GalleryPage() {
  return (
    <div className="relative min-h-screen bg-[#1D1410]">
      <Navbar />
      <GalleryMasonryView />
      <Footer />
      <MobileQuickBar />
    </div>
  );
};
