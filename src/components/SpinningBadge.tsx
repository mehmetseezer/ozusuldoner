"use client";

import Image from "next/image";
import Link from "next/link";

interface SpinningBadgeProps {
  /** Path to the circular inner photo */
  imageSrc?: string;
  imageAlt?: string;
  /** Text to repeat around the ring */
  ringText?: string;
  /** Link href when clicking the inner circle */
  href?: string;
  className?: string;
}

/**
 * A Nusr-Et-inspired rotating circular SVG text badge.
 * - Outer ring: SVG <textPath> on a circle, gold gradient, slow spin
 * - Inner circle: food photo with hover zoom
 */
export default function SpinningBadge({
  imageSrc = "/images/circle_badge_food.png",
  imageAlt = "Öz Usul Döner lezzeti",
  ringText = "ÖZ USUL DÖNER ◆ GERÇEK LEZZET ◆ ÖZ USUL DÖNER ◆ GERÇEK LEZZET ◆",
  href = "/menu",
  className = "",
}: SpinningBadgeProps) {
  return (
    <div
      className={`relative size-[260px] md:size-[340px] xl:size-[420px] ${className}`}
    >
      {/* Rotating outer SVG ring with text */}
      <svg
        className="absolute inset-0 h-full w-full animate-spin-slow pointer-events-none"
        viewBox="0 0 200 200"
        aria-hidden="true"
      >
        <defs>
          <linearGradient
            id="badge-gradient-gold"
            x1="0%"
            y1="0%"
            x2="0%"
            y2="100%"
          >
            <stop offset="54.9%" stopColor="#FBE291" />
            <stop offset="100.75%" stopColor="#C8982B" />
          </linearGradient>
          <path
            id="badge-circle-path"
            d="M 100,100 m -82,0 a 82,82 0 1,1 164,0 a 82,82 0 1,1 -164,0"
          />
        </defs>
        <text
          style={{
            fill: "url(#badge-gradient-gold)",
            fontSize: "9.5px",
            fontWeight: "700",
            letterSpacing: "0.06em",
            fontFamily: "inherit",
          }}
        >
          <textPath href="#badge-circle-path">{ringText}</textPath>
        </text>
      </svg>

      {/* Inner circular photo — clickable */}
      <Link
        href={href}
        className="group absolute inset-8 md:inset-12 xl:inset-14 flex cursor-pointer items-center justify-center rounded-full border-2 border-amber-400/60 transition-all duration-300 hover:border-amber-400 animate-glow-pulse overflow-hidden"
        aria-label={imageAlt}
      >
        <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-full">
          <Image
            src={imageSrc}
            alt={imageAlt}
            fill
            className="object-cover group-hover:scale-110 transition-transform duration-700"
            sizes="(max-width: 768px) 200px, (max-width: 1280px) 260px, 320px"
          />
          {/* Gold radial overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-amber-900/30 via-transparent to-amber-900/20 pointer-events-none" />
        </div>
      </Link>
    </div>
  );
}
