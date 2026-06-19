"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import AboutSection from "@/components/AboutSection";

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen bg-black text-white">
      <Navbar />

      {/* Reusable Parallax Page Hero with Fountain-Pen title */}
      <PageHero
        title="Hakkımızda"
        subtitle="Berlin'in meşhur döner kültürünü Türkiye'nin seçkin steak damak tadıyla harmanlayan lezzet yolculuğumuzun hikayesi."
        badge="Hikayemiz"
        backgroundImage="/images/kitchen_process.jpg"
      />

      {/* Main Content Section - overlapping the hero on scroll */}
      <div className="relative z-20 bg-black rounded-t-[32px] sm:rounded-t-[48px] -mt-10 sm:-mt-14 shadow-[0_-20px_50px_rgba(0,0,0,0.9)] border-t border-white/5 pt-8">
        <AboutSection />
      </div>

      <Footer />
    </div>
  );
}

