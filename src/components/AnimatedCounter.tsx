"use client";

import { useEffect, useRef, useState } from "react";

interface AnimatedCounterProps {
  target: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
  label: string;
  sublabel?: string;
}

export default function AnimatedCounter({
  target,
  suffix = "",
  prefix = "",
  duration = 2000,
  label,
  sublabel,
}: AnimatedCounterProps) {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    const startTime = Date.now();
    const timer = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress >= 1) clearInterval(timer);
    }, 16);

    return () => clearInterval(timer);
  }, [isVisible, target, duration]);

  return (
    <div ref={ref} className="text-center group">
      <div className="relative inline-block">
        <span className="text-gold-gradient font-display font-black text-5xl md:text-6xl lg:text-7xl tracking-tight">
          {prefix}{count}{suffix}
        </span>
        {/* Decorative underline */}
        <div className="mt-2 mx-auto h-0.5 w-12 bg-gradient-to-r from-amber-400 to-amber-600 rounded-full group-hover:w-20 transition-all duration-500" />
      </div>
      <p className="mt-3 font-bold text-slate-800 text-base md:text-lg">{label}</p>
      {sublabel && (
        <p className="text-slate-400 text-xs mt-1">{sublabel}</p>
      )}
    </div>
  );
}
