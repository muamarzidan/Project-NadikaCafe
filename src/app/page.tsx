import { Footer } from "@/components/layout/Footer";
import { MobileQuickBar } from "@/components/layout/MobileQuickBar";
import { Navbar } from "@/components/layout/Navbar";
import { AtmosphereSection } from "@/components/sections/AtmosphereSection";
import { GallerySocialSection } from "@/components/sections/GallerySocialSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { LocationSection } from "@/components/sections/LocationSection";
import { MenuSection } from "@/components/sections/MenuSection";
import { ReservationSection } from "@/components/sections/ReservationSection";


export default function HomePage() {
  return (
    <div className="relative min-h-screen bg-[#1D1410]">
      <Navbar />
      <main>
        <HeroSection />
        <AtmosphereSection />
        <MenuSection />
        <GallerySocialSection />
        <LocationSection />
        <ReservationSection />
      </main>
      <Footer />
      <MobileQuickBar />
    </div>
  );
};
