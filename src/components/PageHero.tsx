"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";

interface PageHeroProps {
  title: string;
  subtitle: string;
  badge?: string;
  backgroundImage: string;
}

export default function PageHero({
  title,
  subtitle,
  badge,
  backgroundImage,
}: PageHeroProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  // Track scroll within the hero container
  const { scrollY } = useScroll();

  // Scroll animations for text (fade out and slide up)
  const textY = useTransform(scrollY, [0, 400], [0, -80]);
  const textOpacity = useTransform(scrollY, [0, 300], [1, 0]);
  
  // Parallax zoom effect for background image
  const bgScale = useTransform(scrollY, [0, 500], [1, 1.15]);
  const bgY = useTransform(scrollY, [0, 500], ["0%", "15%"]);

  return (
    <div
      ref={containerRef}
      className="relative h-[70vh] sm:h-[80vh] w-full overflow-hidden bg-black"
    >
      {/* Background Image - Sticky-like feel using absolute with scale/y parallax */}
      <motion.div
        style={{
          scale: bgScale,
          y: bgY,
        }}
        className="absolute inset-0 w-full h-full origin-center select-none pointer-events-none"
      >
        <Image
          src={backgroundImage}
          alt={title}
          fill
          priority
          className="object-cover object-center brightness-[0.8]"
        />
        {/* Shadow Overlay to blend with pure black layout */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/10 to-black/20" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black" />
      </motion.div>

      {/* Content Container */}
      <div className="relative z-10 h-full w-full max-w-7xl mx-auto px-5 sm:px-8 flex flex-col items-center justify-center text-center pt-28 sm:pt-36 md:pt-44 lg:pt-52">
        <motion.div
          style={{
            y: textY,
            opacity: textOpacity,
          }}
          className="max-w-2xl"
        >
          {badge && (
            <span className="inline-block text-xs sm:text-sm font-black tracking-[0.4em] text-white uppercase bg-white/10 border border-white/20 px-4 py-1.5 rounded-full mb-6">
              ◆ {badge} ◆
            </span>
          )}
          <h1 className="font-pen text-5xl sm:text-7xl lg:text-8xl text-white tracking-normal leading-tight select-none py-2 drop-shadow-[0_4px_12px_rgba(255,255,255,0.15)]">
            {title}
          </h1>
          <div className="w-16 h-[2px] bg-gradient-to-r from-transparent via-[#C8982B] to-transparent mx-auto my-5" />
          <p className="text-slate-300 text-sm sm:text-base md:text-lg font-medium leading-relaxed drop-shadow-md px-4">
            {subtitle}
          </p>
        </motion.div>
      </div>

      {/* Decorative Golden Line at the bottom border */}
      <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#C8982B]/30 to-transparent z-20" />
    </div>
  );
}
