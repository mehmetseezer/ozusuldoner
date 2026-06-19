"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import ContactSection from "@/components/ContactSection";

export default function ContactPage() {
  return (
    <div className="flex flex-col min-h-screen bg-black text-white">
      <Navbar />

      {/* Reusable Parallax Page Hero with Fountain-Pen title */}
      <PageHero
        title="İletişim"
        subtitle="Önerileriniz, sipariş detayları, rezervasyon talepleri veya gurme işbirlikleri için bizimle dilediğiniz an irtibata geçebilirsiniz."
        badge="Bize Ulaşın"
        backgroundImage="/images/luxury_salt_sprinkle.png"
      />

      {/* Main Content Section - overlapping the hero on scroll */}
      <div className="relative z-20 bg-black rounded-t-[32px] sm:rounded-t-[48px] -mt-10 sm:-mt-14 shadow-[0_-20px_50px_rgba(0,0,0,0.9)] border-t border-white/5 pt-8">
        <ContactSection />
      </div>

      <Footer />
    </div>
  );
}

