"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";

interface Slide {
  id: number;
  image: string;
  badge: string;
  title: string;
  highlight: string;
  subtitle: string;
}

interface Particle {
  top: string;
  left?: string;
  right?: string;
  width: number;
  height: number;
  opacity: number;
  animDelay: string;
  animDur: string;
}

const particles: Particle[] = [
  { top: "18%", left: "7%", width: 5, height: 5, opacity: 0.55, animDelay: "0s", animDur: "6s" },
  { top: "42%", left: "10%", width: 3, height: 3, opacity: 0.35, animDelay: "2s", animDur: "5s" },
  { top: "68%", left: "6%", width: 7, height: 7, opacity: 0.25, animDelay: "3.5s", animDur: "7s" },
  { top: "22%", right: "9%", width: 4, height: 4, opacity: 0.45, animDelay: "1s", animDur: "5.5s" },
  { top: "58%", right: "7%", width: 3, height: 3, opacity: 0.30, animDelay: "0.5s", animDur: "6.5s" },
  { top: "78%", right: "15%", width: 5, height: 5, opacity: 0.40, animDelay: "4s", animDur: "5s" },
];

export default function Hero() {
  const [current, setCurrent] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);

  // Scroll animations for fading and moving the text upwards
  const { scrollY } = useScroll();
  const textY = useTransform(scrollY, [0, 500], [0, -100]);
  const textOpacity = useTransform(scrollY, [0, 400], [1, 0]);

  const slides: Slide[] = [
    {
      id: 1,
      image: "/images/luxury_salt_sprinkle.png",
      badge: "LÜKS DÖNER DENEYİMİ",
      title: "Geleneksel Lezzette",
      highlight: "Usta Dokunuşu",
      subtitle: "Şeflerimizin ellerinden incecik dilimlenen marine steak yaprak etimize serpilen gurme deniz tuzu taneleri.",
    },
    {
      id: 2,
      image: "/images/luxury_steak_plate.png",
      badge: "GERÇEK STEAK YAPRAK",
      title: "Seçkin Masalarda",
      highlight: "Gurme Sunum",
      subtitle: "Hiçbir kıyma katkısı barındırmayan, 48 saat dinlendirilen dönerimizin tereyağlı pilav ve köz biber eşliğindeki lüks tabağı.",
    },
    {
      id: 3,
      image: "/images/luxury_sauce_drizzle.png",
      badge: "ALMAN USULÜ LEZZET",
      title: "Berlin Kültürünün",
      highlight: "Eşsiz Sosları",
      subtitle: "Özel baharatlar ve taze yeşilliklerle günlük hazırlanan meşhur sarımsaklı ve otlu sos formüllerimiz.",
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 6500);
    return () => clearInterval(timer);
  }, [slides.length]);

  const handlePrev = () => setCurrent((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  const handleNext = () => setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));

  return (
    <section ref={sectionRef} className="relative w-full h-full min-h-screen bg-black">
      {/* Floating particles */}
      {particles.map((p, i) => (
        <div
          key={i}
          className="absolute pointer-events-none rounded-full z-10"
          style={{
            top: p.top,
            left: p.left,
            right: p.right,
            width: p.width,
            height: p.height,
            opacity: p.opacity,
            background: "radial-gradient(circle, #FBE291 0%, #C8982B 100%)",
            animation: `float ${p.animDur} ease-in-out infinite ${p.animDelay}`,
          }}
        />
      ))}

      {/* Carousel background */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, scale: 1.06 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 1.3, ease: [0.25, 0.1, 0.25, 1] }}
            className="relative w-full h-full"
          >
            <Image
              src={slides[current].image}
              alt={slides[current].title}
              fill
              priority
              className="object-cover brightness-[0.65]"
            />

            {/* Overlay layers - Smoother, more transparent gradients */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/30 to-black/15" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" />
            <div className="absolute inset-y-0 left-0 w-[22%] bg-gradient-to-r from-black/85 via-black/40 to-transparent pointer-events-none" />
            <div className="absolute inset-y-0 right-0 w-[22%] bg-gradient-to-l from-black/85 via-black/40 to-transparent pointer-events-none" />
            <div className="absolute top-0 left-0 right-0 h-[18%] bg-gradient-to-b from-black/75 to-transparent pointer-events-none" />
            <div className="absolute bottom-0 left-0 right-0 h-[30%] bg-gradient-to-t from-black/90 via-black/50 to-transparent pointer-events-none" />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Gold line at top */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#C8982B]/50 to-transparent z-20" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full min-h-screen flex items-center justify-center pt-28 sm:pt-36 md:pt-44 lg:pt-52">
        <motion.div
          style={{
            y: textY,
            opacity: textOpacity,
          }}
          className="max-w-3xl text-center flex flex-col items-center justify-center space-y-4 sm:space-y-6 pt-4 pb-16 sm:pt-6 sm:pb-28 w-full"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.65, ease: "easeOut" }}
              className="space-y-3 sm:space-y-5 text-center flex flex-col items-center w-full"
            >
              {/* Fountain-Pen styled calligraphic title - Centered & Responsive */}
              <h1 className="font-pen text-3xl xs:text-4xl sm:text-6xl md:text-7xl lg:text-[6.5rem] text-brand-green-light tracking-normal leading-[1.15] drop-shadow-[0_4px_12px_rgba(84,121,98,0.35)] py-1.5 w-full text-center">
                {slides[current].title} <br />
                <span className="text-gold-gradient font-pen">{slides[current].highlight}</span>
              </h1>

              {/* Subtitle - Centered & Responsive */}
              <p className="text-slate-300 text-xs xs:text-sm sm:text-base lg:text-lg font-medium max-w-xs sm:max-w-md md:max-w-lg leading-relaxed drop-shadow-sm text-center mx-auto">
                {slides[current].subtitle}
              </p>
            </motion.div>
          </AnimatePresence>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="flex justify-center pt-2 w-full"
          >
            <a
              href="/menu"
              className="group inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#FBE291] to-[#C8982B] hover:from-[#fff0c7] hover:to-[#dfae3c] text-black font-black px-6 py-2.5 sm:px-8 sm:py-3.5 rounded-full shadow-lg shadow-amber-500/10 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] text-sm sm:text-base"
            >
              <span>Menü</span>
              <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </a>
          </motion.div>
        </motion.div>
      </div>

      {/* Navigation */}
      <div className="absolute bottom-8 left-4 sm:left-8 lg:left-16 z-20 flex items-center gap-4">
        <button
          onClick={handlePrev}
          className="w-10 h-10 rounded-full bg-white/8 hover:bg-white/18 border border-white/12 flex items-center justify-center text-white backdrop-blur-sm transition-all duration-300 hover:scale-105"
          aria-label="Önceki"
        >
          <ChevronLeft size={18} />
        </button>

        <div className="flex gap-2">
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrent(idx)}
              className={`h-1.5 rounded-full transition-all duration-500 ${current === idx ? "bg-amber-400 w-10" : "bg-white/20 w-2 hover:bg-white/40"
                }`}
              aria-label={`Slayt ${idx + 1}`}
            />
          ))}
        </div>

        <button
          onClick={handleNext}
          className="w-10 h-10 rounded-full bg-white/8 hover:bg-white/18 border border-white/12 flex items-center justify-center text-white backdrop-blur-sm transition-all duration-300 hover:scale-105"
          aria-label="Sonraki"
        >
          <ChevronRight size={18} />
        </button>
      </div>

      <div className="absolute bottom-9 right-4 sm:right-8 lg:right-16 z-20">
        <span className="text-white/30 text-xs font-mono tracking-widest">
          {String(current + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}
        </span>
      </div>
    </section>
  );
}