"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import MenuSection from "@/components/MenuSection";
import GoldMarquee from "@/components/GoldMarquee";

export default function MenuPage() {
  return (
    <div className="flex flex-col min-h-screen bg-black text-white">
      <Navbar />

      {/* Reusable Parallax Page Hero with Fountain-Pen title */}
      <PageHero
        title="Menümüz"
        subtitle="%100 Yaprak Steak Döner lezzetimizden el yapımı çıtır patatese, Berlin usulü özel soslarımızdan enfes Hamsiköy sütlacına kadar tüm lezzetlerimizi inceleyin."
        badge="Gurme Seçimler"
        backgroundImage="/images/luxury_steak_plate.png"
      />

      {/* Main Content Section - overlapping the hero on scroll */}
      <div className="relative z-20 bg-black rounded-t-[32px] sm:rounded-t-[48px] -mt-10 sm:-mt-14 shadow-[0_-20px_50px_rgba(0,0,0,0.9)] border-t border-white/5">
        
        {/* Subtle marquee */}
        <div className="overflow-hidden bg-black pt-8 pb-4">
          <GoldMarquee rotate="-rotate-1" opacity="opacity-[0.055]" text="Öz Usul Lezzet Kartı" className="py-2" />
        </div>

        <MenuSection />
      </div>

      <Footer />
    </div>
  );
}

