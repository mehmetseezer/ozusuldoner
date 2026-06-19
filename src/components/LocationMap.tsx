"use client";

import Image from "next/image";

export default function LocationMap() {
  return (
    <div className="w-full relative flex flex-col items-center">
      {/* Title & Description at the top (Secondary green color text, bg is white) */}
      <div className="text-center max-w-3xl mx-auto mb-12 px-4">
        <span className="inline-block text-sm font-bold tracking-[0.35em] text-[#547962] uppercase mb-4">
          ◆ Bize Ulaşın ◆
        </span>
        <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-[#1b4332] tracking-tight leading-tight">
          İstanbul'un Kalbindeyiz
        </h2>
        <p className="text-slate-600 mt-4 text-base sm:text-lg leading-relaxed font-medium">
          Öz Usul Döner'in meşhur lezzet yolculuğu, İstanbul Maltepe şubemizde devam ediyor. 
          Sıcak taş fırın pitalarımızı ve taze kesim yaprak dönerimizi yerinde tatmak için şubemize bekliyoruz.
        </p>
      </div>

      {/* Map Graphic Container */}
      <div className="w-full max-w-7xl aspect-[16/10] bg-[#fafaf7] relative overflow-hidden rounded-3xl border border-slate-100 shadow-sm flex items-center justify-center">
        <div className="absolute inset-0">
          <Image
            src="/images/istanbul_map.png"
            alt="Öz Usul Döner İstanbul Maltepe Konum Haritası"
            fill
            className="object-cover sm:object-contain"
            priority
          />
        </div>

        {/* Dynamic visual indicator */}
        <div className="absolute bottom-4 right-6 flex items-center gap-2 pointer-events-none z-10 bg-white/80 backdrop-blur-sm px-3 py-1.5 rounded-full border border-slate-100">
          <span className="w-2.5 h-2.5 rounded-full bg-[#547962] animate-ping" />
          <span className="text-xs font-bold text-[#547962] tracking-wider uppercase">Maltepe Merkez</span>
        </div>
      </div>
    </div>
  );
}
