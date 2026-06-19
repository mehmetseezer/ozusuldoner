"use client";

interface GoldMarqueeProps {
  /** Tilt direction: negative for left tilt, positive for right */
  rotate?: string;
  /** Opacity of the entire strip. Default: "opacity-100" */
  opacity?: string;
  /** Speed variant */
  fast?: boolean;
  /** Text shown repeatedly */
  text?: string;
  /** Array of texts shown sequence-wise repeatedly */
  texts?: string[];
  className?: string;
  textColor?: string;
}

/** Diamond SVG separator — same shape as Nusr-Et */
function Diamond() {
  return (
    <span className="mx-6 md:mx-10 shrink-0 block w-3 h-3 md:w-4 md:h-4">
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 12 12"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M5.07042 12L0 5.44681L6.92958 0L12 6.55319L5.07042 12Z"
          fill="url(#diamond-gold)"
        />
        <defs>
          <linearGradient
            id="diamond-gold"
            x1="6"
            y1="0"
            x2="6"
            y2="12"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="54.9%" stopColor="#FBE291" />
            <stop offset="100.75%" stopColor="#C8982B" />
          </linearGradient>
        </defs>
      </svg>
    </span>
  );
}

/** One strip of repeated items (duplicated twice for seamless loop) */
function MarqueeStrip({
  text,
  texts,
  fast,
  textColor = "text-gold-gradient",
}: {
  text?: string;
  texts?: string[];
  fast?: boolean;
  textColor?: string;
}) {
  const items =
    texts && texts.length > 0
      ? texts
      : Array.from({ length: 6 }, () => text || "Öz Usul Döner");

  return (
    <div
      className={fast ? "animate-marquee-fast" : "animate-marquee"}
      aria-hidden="true"
    >
      {items.map((item, i) => (
        <span key={i} className="flex items-center shrink-0">
          <span className={`${textColor} block font-display italic text-5xl md:text-7xl lg:text-8xl whitespace-nowrap`}>
            {item}
          </span>
          <Diamond />
        </span>
      ))}
      {/* Duplicate for seamless loop */}
      {items.map((item, i) => (
        <span key={`dup-${i}`} className="flex items-center shrink-0" aria-hidden="true">
          <span className={`${textColor} block font-display italic text-5xl md:text-7xl lg:text-8xl whitespace-nowrap`}>
            {item}
          </span>
          <Diamond />
        </span>
      ))}
    </div>
  );
}

export default function GoldMarquee({
  rotate = "-rotate-3",
  opacity = "opacity-100",
  fast = false,
  text = "Öz Usul Döner",
  texts,
  className = "",
  textColor = "text-gold-gradient",
}: GoldMarqueeProps) {
  return (
    <div
      className={`overflow-hidden py-4 ${rotate} ${opacity} ${className}`}
      aria-label="Scrolling decorative text"
      aria-live="off"
    >
      <MarqueeStrip text={text} texts={texts} fast={fast} textColor={textColor} />
    </div>
  );
}
