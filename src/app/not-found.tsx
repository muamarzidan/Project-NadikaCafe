import Link from "next/link";

import { CloudSweepLayer } from "@/components/ui/CloudSweepLayer";


export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#1D1410] px-6 text-center text-[#F4EFE6]">
      <p className="text-xs font-medium tracking-[0.22em] text-[#E5A052] uppercase">
        404 &bull; Halaman Tidak Ditemukan
      </p>
      <h1 className="mt-4 font-serif text-4xl font-medium tracking-[-0.02em] sm:text-5xl">
        Jalur ini belum sampai ke puncak bukit
      </h1>
      <p className="mt-4 max-w-md text-sm leading-relaxed text-[#D2C7B9]">
        Halaman yang kamu cari tidak tersedia. Kembali ke beranda NADIKA Coffee
        &amp; Eatery untuk melihat menu, galeri, dan rute Dandenong Ranges.
      </p>
      <Link
        href="/"
        className="btn-nadika-primary mt-8 inline-flex cursor-pointer items-center justify-center rounded-full px-6 py-3.5 text-sm font-semibold"
      >
        <CloudSweepLayer />
        <span className="relative z-10">Kembali ke Beranda</span>
      </Link>
    </main>
  );
};
