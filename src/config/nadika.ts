/**
 * ============================================================================
 * NADIKA COFFEE & EATERY — KONFIGURASI TERPUSAT (SINGLE SOURCE OF TRUTH)
 * ============================================================================
 * Pemilik kafe cukup mengubah data di file ini (nomor WhatsApp, koordinat peta,
 * jam buka, daftar harga menu, atau tautan sosial media) tanpa perlu mengedit
 * kode komponen halaman.
 */

export type MenuCategory = "kopi" | "non-kopi" | "makanan";
export type GalleryMood = "senja" | "kopi";

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  categoryLabel: string;
  description: string;
  price?: string;
  image?: string;
  imageAlt?: string;
};

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  timeHint: string;
  mood: GalleryMood;
  moodLabel: string;
  width: number;
  height: number;
  /** Variasi proporsi tinggi untuk ritme galeri di halaman /galeri */
  masonryAspect: "tall" | "wide" | "square" | "classic";
  /** Lebar kartu pada editorial horizontal filmstrip di halaman utama */
  filmstripWidth: "wide" | "standard" | "compact";
};

export interface SocialProfile {
  platform: "Instagram" | "TikTok";
  handle: string;
  url: string;
  tagline: string;
};

export const NADIKA_CONFIG = {
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "https://nadikacoffee.com",

  brand: {
    name: "NADIKA Coffee & Eatery",
    shortName: "NADIKA",
    mapAlias: "NADIKA coffee & forest",
    tagline: "Naik ke Nadika, Biarkan senja yang berbicara",
    hashtag: "#NadikaDiAtasAwan",
    eyebrow: "Kafe Bukit • Dandenong Ranges, Olinda, Melbourne",
    openingHours: {
      daysLabel: "Buka Setiap Hari",
      hoursLabel: "13.00 – 21.00 AEST",
      combinedLabel: "Buka Setiap Hari • 13.00 – 21.00 AEST",
    },
    pillars: [
      {
        title: "Coffee",
        detail:
          "Seduhan kopi hangat dan dingin yang diracik jujur untuk udara sejuk perbukitan.",
      },
      {
        title: "Food",
        detail:
          "Masakan dapur hangat dan kue panggang yang pas menemani sore hingga petang.",
      },
      {
        title: "Sunset",
        detail:
          "Dek kayu menghadap lembah hijau Dandenong Ranges dengan kabut tipis menjelang petang.",
      },
    ],
  },

  location: {
    venueName: "Olinda Ridge — Dandenong Ranges",
    fullAddress:
      "142 Mount Dandenong Tourist Rd, Olinda VIC 3788, Melbourne, Australia",
    shortAddress:
      "Olinda Ridge, Dandenong Ranges, Melbourne, Australia",
    locality: "Olinda, Melbourne",
    region: "Victoria",
    postalCode: "3788",
    country: "AU",
    routeNote:
      "Dari pusat kota Melbourne arah timur menuju Dandenong Ranges melalui Mount Dandenong Tourist Road. Ikuti jalur perbukitan berkabut Olinda hingga area dek kayu Nadika.",
    /**
     * Koordinat area Olinda / Dandenong Ranges, Melbourne, Victoria.
     */
    coordinates: {
      lat: -37.8548,
      lng: 145.3672,
    },
    googleMapsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=Mount+Dandenong+Tourist+Rd+Olinda+VIC+3788+Australia",
    googleMapsEmbedUrl:
      "https://www.google.com/maps?q=Mount+Dandenong+Tourist+Rd,+Olinda+VIC+3788,+Australia&z=14&output=embed",
  },

  contact: {
    /**
     * Ganti dengan nomor WhatsApp aktif format internasional tanpa tanda "+"
     * atau spasi (contoh Australia: "61412345678").
     */
    whatsappNumber: "614xxxxxxxx",
    templates: {
      reservationDefault:
        "Halo NADIKA Coffee & Eatery, saya ingin reservasi meja sore untuk kunjungan di Dandenong Ranges, Olinda. Boleh dibantu info ketersediaannya?",
      promoInquiry:
        "Halo NADIKA Coffee & Eatery, saya mau tanya daftar menu lengkap serta info promo yang sedang berlaku ya.",
    },
    socials: [
      {
        platform: "Instagram",
        handle: "@nadikacoffee.melbourne",
        url: "https://www.instagram.com/nadikacoffee.melbourne/",
        tagline:
          "Kabar langit sore, suasana dek kayu, dan info terbaru dari perbukitan Olinda, Melbourne.",
      },
      {
        platform: "TikTok",
        handle: "@nadika.coffee.eat",
        url: "https://www.tiktok.com/@nadika.coffee.eat",
        tagline:
          "Cuplikan pendek kabut bukit, proses seduh, dan momen senja #NadikaDiAtasAwan.",
      },
    ] satisfies SocialProfile[],
  },

  navigation: [
    { label: "Cerita", href: "#cerita" },
    { label: "Menu", href: "#menu" },
    { label: "Galeri", href: "#galeri" },
    { label: "Lokasi", href: "#lokasi" },
  ],

  menuCategories: [
    { id: "semua" as const, label: "Semua" },
    { id: "kopi" as const, label: "Kopi" },
    { id: "non-kopi" as const, label: "Non-Kopi" },
    { id: "makanan" as const, label: "Makanan" },
  ],

  galleryMoods: [
    { id: "semua" as const, label: "Semua" },
    { id: "senja" as const, label: "Senja" },
    { id: "kopi" as const, label: "Kopi & Minuman" },
  ],

  menu: [
    {
      id: "coffee",
      name: "Coffee",
      category: "kopi",
      categoryLabel: "Kopi",
      description:
        "Seduhan kopi pilihan harian dengan karakter bersih dan hangat, pas menemani angin sore di teras bukit.",
      // price: "6.50",
      image: "/images/terrace-cup-day.jpg",
      imageAlt:
        "Secangkir kopi panas Nadika di meja kayu menghadap perbukitan berkabut",
    },
    {
      id: "latte",
      name: "Latte",
      category: "kopi",
      categoryLabel: "Kopi",
      description:
        "Espresso halus bersama susu creamy yang ringan, enak diminum perlahan sambil menunggu langit berganti warna.",
      // price: "7.00",
      image: "/images/toast-sunset.jpg",
      imageAlt:
        "Dua gelas kopi Nadika diangkat bersama dengan latar senja keemasan",
    },
    {
      id: "matcha-creamy",
      name: "Matcha Creamy",
      category: "non-kopi",
      categoryLabel: "Non-Kopi",
      description:
        "Matcha lembut berlapis susu creamy dan sentuhan manis gula aren yang seimbang, segar dinikmati di dek kayu terbuka.",
      // price: "7.50",
      image: "/images/view-iced-drink.jpg",
      imageAlt:
        "Segelas Matcha Creamy dingin berlapis khas Nadika di tepi teras kayu berlatar hutan bukit",
    },
    {
      id: "nasi-goreng",
      name: "Nasi Goreng",
      category: "makanan",
      categoryLabel: "Makanan",
      description:
        "Nasi goreng hangat langsung dari dapur Nadika dengan telur mata sapi dan kerupuk renyah, gurih rumahan teman sore di bukit.",
      // price: "18.00",
      image: "/images/menu-nasi-goreng.jpg",
      imageAlt:
        "Sepiring Nasi Goreng hangat dengan telur mata sapi dan kerupuk di meja kayu Nadika berlatar perbukitan",
    },
    {
      id: "mi-goreng",
      name: "Mi Goreng",
      category: "makanan",
      categoryLabel: "Makanan",
      description:
        "Mi goreng gurih berbumbu pas dengan sawi segar, suwiran ayam, dan perasan jeruk nipis, nikmat disantap hangat saat angin bukit turun.",
      // price: "17.00",
      image: "/images/menu-mi-goreng.jpg",
      imageAlt:
        "Semangkuk Mi Goreng hangat khas dapur Nadika di bar kayu menghadap lembah hijau",
    },
    {
      id: "burnt-basque-cheesecake",
      name: "Burnt Basque Cheesecake",
      category: "makanan",
      categoryLabel: "Makanan",
      description:
        "Potongan kue keju panggang dengan bagian atas berkaramel hangat dan tengah lembut lumer, pas dipasangkan bersama kopi sore.",
      // price: "11.00",
      image: "/images/menu-burnt-cheesecake.jpg",
      imageAlt:
        "Sepotong Burnt Basque Cheesecake berkaramel lembut di piring keramik di teras kayu Nadika saat senja",
    },
  ] satisfies MenuItem[],

  gallery: [
    {
      id: "deck-panorama",
      src: "/images/deck-panorama.jpg",
      alt: "Panorama dek kayu terbuka NADIKA menghadap perbukitan berkabut Dandenong Ranges",
      timeHint: "16.30 AEST",
      mood: "senja",
      moodLabel: "Senja",
      width: 1920,
      height: 1080,
      masonryAspect: "wide",
      filmstripWidth: "wide",
    },
    {
      id: "view-iced-drink",
      src: "/images/view-iced-drink.jpg",
      alt: "Minuman dingin berlapis Nadika di atas pagar kayu dengan latar hutan bukit",
      timeHint: "14.15 AEST",
      mood: "kopi",
      moodLabel: "Kopi & Minuman",
      width: 1920,
      height: 1080,
      masonryAspect: "tall",
      filmstripWidth: "compact",
    },
    {
      id: "toast-sunset",
      src: "/images/toast-sunset.jpg",
      alt: "Dua gelas kopi Nadika diangkat beradu di depan matahari senja",
      timeHint: "17.35 AEST",
      mood: "senja",
      moodLabel: "Senja",
      width: 1920,
      height: 1080,
      masonryAspect: "square",
      filmstripWidth: "standard",
    },
    {
      id: "terrace-cup-day",
      src: "/images/terrace-cup-day.jpg",
      alt: "Gelas kopi hangat Nadika di sudut meja kayu dengan latar kabut tipis",
      timeHint: "15.20 AEST",
      mood: "kopi",
      moodLabel: "Kopi & Minuman",
      width: 1920,
      height: 1080,
      masonryAspect: "classic",
      filmstripWidth: "standard",
    },
    {
      id: "hero-senja-cup",
      src: "/images/hero-senja-cup.jpg",
      alt: "Gelas kopi Nadika di bar kayu dengan matahari terbenam di balik perbukitan Olinda",
      timeHint: "17.40 AEST",
      mood: "senja",
      moodLabel: "Senja",
      width: 1920,
      height: 1080,
      masonryAspect: "tall",
      filmstripWidth: "wide",
    },
    {
      id: "logo-silhouette-sky",
      src: "/images/logo-silhouette-sky.jpg",
      alt: "Siluet pepohonan dan langit petang Dandenong Ranges dengan logo Nadika",
      timeHint: "17.50 AEST",
      mood: "senja",
      moodLabel: "Senja",
      width: 1920,
      height: 1080,
      masonryAspect: "wide",
      filmstripWidth: "standard",
    },
  ] satisfies GalleryItem[],
} as const;

export function buildWhatsAppUrl(message: string): string {
  const sanitized = NADIKA_CONFIG.contact.whatsappNumber.replace(/[^\d]/g, "");
  const targetNumber =
    sanitized.length >= 9 ? sanitized : NADIKA_CONFIG.contact.whatsappNumber;
  return `https://wa.me/${targetNumber}?text=${encodeURIComponent(message)}`;
};
