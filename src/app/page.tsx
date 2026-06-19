"use client";

import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Reviews from "@/components/Reviews";
import Footer from "@/components/Footer";
import GoldMarquee from "@/components/GoldMarquee";
import StatsSection from "@/components/StatsSection";
import SpinningBadge from "@/components/SpinningBadge";
import Features from "@/components/Features";
import LocationMap from "@/components/LocationMap";
import Link from "next/link";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { Flame, ArrowRight } from "lucide-react";
import { useRef } from "react";

// ─── Featured items data ──────────────────────────────────────────
const featuredItems = [
  {
    id: "steak-doner",
    name: "Steak Yaprak Et Döner",
    desc: "%100 dana steak yaprak et, taze pita, mor lahana ve Alman usulü soslar.",
    price: "380",
    image: "/images/hero_doner.png",
    badge: "En Çok Satan",
    tag: "Klasik",
  },
  {
    id: "steak-box",
    name: "Steak Döner Box",
    desc: "Çıtır patates kızartması, bol sos ve steak yaprak döner keyfi kutu içinde.",
    price: "420",
    image: "/images/doner_box.png",
    badge: "Berlin Favorisi",
    tag: "Box",
  },
  {
    id: "iskender",
    name: "Steak Yaprak İskender",
    desc: "Pideler üzerinde yaprak döner, taze domates sosu ve kızgın organik tereyağı.",
    price: "650",
    image: "/images/luxury_steak_plate.png",
    badge: "Gurme İmza",
    tag: "Porsiyonlu",
  },
];

// ─── Taste tag scrolling strip ────────────────────────────────────
const tasteTags = [
  "Steak Yaprak Döner", "Alman Sosları", "Taş Fırın Ekmek",
  "48 Saat Marinasyon", "Kräutersoße", "Knoblauchsoße",
  "Scharfsoße", "Mor Lahana", "Çıtır Patates", "İskender",
  "Hamsiköy Sütlacı", "Berlin Kültürü",
];

// ─── Section divider with soft gradient blend ─────────────────────
function SectionDivider({ from = "#000000", to = "#08080c" }: { from?: string; to?: string }) {
  return (
    <div
      className="h-20 pointer-events-none"
      style={{ background: `linear-gradient(to bottom, ${from}, ${to})` }}
    />
  );
}

// ─── Diamond separator SVG ────────────────────────────────────────
function Diamond({ color = "gold" }: { color?: "gold" | "green" }) {
  const id = color === "gold" ? "page-d-gold" : "page-d-green";
  const c1 = color === "gold" ? "#FBE291" : "#6fa882";
  const c2 = color === "gold" ? "#C8982B" : "#547962";
  return (
    <svg width="8" height="8" viewBox="0 0 12 12" fill="none" aria-hidden="true">
      <path d="M5.07042 12L0 5.44681L6.92958 0L12 6.55319L5.07042 12Z" fill={`url(#${id})`} />
      <defs>
        <linearGradient id={id} x1="6" y1="0" x2="6" y2="12" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={c1} />
          <stop offset="100%" stopColor={c2} />
        </linearGradient>
      </defs>
    </svg>
  );
}

// ─── Parallax Hero (framer-motion scroll-driven) ──────────────────
function ParallaxHero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  // Move inner content UP as you scroll — creates parallax depth
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);

  return (
    <div ref={ref} className="relative h-[110vh] sm:h-screen overflow-hidden bg-black">
      {/* The hero moves UP slower than scroll speed → parallax */}
      <motion.div
        style={{ y, willChange: "transform" }}
        className="absolute inset-[-5%] top-0"
      >
        <Hero />
      </motion.div>

      {/* Soft bottom blend into next section */}
      <div
        className="absolute bottom-0 left-0 right-0 h-48 pointer-events-none z-20"
        style={{ background: "linear-gradient(to top, #000000 0%, rgba(0,0,0,0.6) 50%, transparent 100%)" }}
      />
      {/* Static blend always visible at very bottom */}
      <div
        className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none z-21"
        style={{ background: "linear-gradient(to top, #000000 30%, transparent 100%)" }}
      />
    </div>
  );
}

// ─── Open Kitchen CTA Block ───────────────────────────────────────
function OpenKitchenBlock() {
  return (
    <section className="relative py-28 overflow-hidden bg-black">
      {/* Giant decorative word */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
        <span className="font-display font-black text-[13vw] text-white/[0.015] tracking-widest uppercase whitespace-nowrap">
          DÖNER
        </span>
      </div>

      {/* Rotating rings (secondary color) */}
      <div
        className="absolute top-12 left-12 w-[280px] h-[280px] rounded-full border border-[#547962]/10 animate-spin-slow"
        style={{ animationDuration: "32s" }}
      />
      <div
        className="absolute bottom-12 right-12 w-[180px] h-[180px] rounded-full border border-[#C8982B]/5 animate-spin-slow"
        style={{ animationDuration: "22s", animationDirection: "reverse" }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Split Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Side: Texts & CTAs */}
          <div className="lg:col-span-5 space-y-6 text-left">
            <span className="inline-flex items-center gap-3 text-xs font-bold tracking-[0.4em] uppercase text-brand-green-light mb-2">
              <Diamond color="green" />
              Açık Mutfak Anlayışı
              <Diamond color="green" />
            </span>
            <h2 className="font-display font-black text-4xl sm:text-5xl lg:text-7xl text-white tracking-tight leading-[0.95]">
              Her Dilimde
              <br />
              <span className="text-gold-gradient">Dürüstlük</span>
            </h2>
            <p className="text-slate-400 text-base sm:text-lg leading-relaxed max-w-2xl">
              Etlerimizi nerede aldığımızı, nasıl marine ettiğimizi ve ne zaman servis ettiğimizi gizlemiyoruz.
              Açık mutfak felsefemiz: gördüğünüz şey, yediğiniz şeydir.
            </p>
            <div className="pt-4 flex flex-col xs:flex-row items-stretch xs:items-center justify-start gap-4 w-full">
              <Link
                href="/hakkimizda"
                className="inline-flex items-center justify-center gap-2 border border-brand-green/50 hover:border-brand-green text-brand-green-light hover:bg-brand-green/12 font-bold px-8 py-4 rounded-full transition-all duration-300 w-full xs:w-auto"
              >
                <span>Hikayemizi Okuyun</span>
                <ArrowRight size={16} />
              </Link>
              <Link
                href="/menu"
                className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#FBE291] to-[#C8982B] hover:from-[#fff0c7] hover:to-[#dfae3c] text-black font-black px-8 py-4 rounded-full shadow-lg shadow-amber-500/10 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] w-full xs:w-auto"
              >
                <span>Menüyü İncele</span>
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>

          {/* Right Side: Splash-masked Process Map with Rotating Dashed Border */}
          <div className="lg:col-span-7 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[680px] aspect-square p-6 flex items-center justify-center">
              
              {/* Rotating Dashed Ring */}
              <div
                className="absolute inset-0 rounded-[60%_40%_30%_70%_/_60%_30%_70%_40%] border-2 border-dashed border-white/20 animate-spin-slow pointer-events-none"
                style={{ animationDuration: "36s" }}
              />

              {/* Masked Image */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95, x: 20 }}
                whileInView={{ opacity: 1, scale: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className="relative w-full h-full overflow-hidden rounded-[60%_40%_30%_70%_/_60%_30%_70%_40%] border border-white/10 shadow-2xl group bg-[#050508]"
              >
                <Image
                  src="/images/kitchen_process.jpg"
                  alt="Öz Usul Döner Hazırlanış ve Sunum Süreci"
                  fill
                  className="object-contain group-hover:scale-[1.02] transition-transform duration-700 p-2"
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  priority
                />
                <div className="absolute inset-0 rounded-[60%_40%_30%_70%_/_60%_30%_70%_40%] ring-1 ring-white/15 pointer-events-none" />
              </motion.div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

// ─── Taste strip ──────────────────────────────────────────────────
function TasteStrip() {
  return (
    <div className="py-5 overflow-hidden relative" style={{ background: "linear-gradient(to bottom, #000000, #08080c)" }}>
      <div className="animate-marquee-fast whitespace-nowrap">
        {[...tasteTags, ...tasteTags, ...tasteTags].map((tag, i) => (
          <span key={i} className="inline-flex items-center gap-3 mx-5">
            <span className="text-slate-600 font-bold text-xs tracking-widest uppercase">{tag}</span>
            <Diamond color={i % 3 === 0 ? "gold" : "green"} />
          </span>
        ))}
      </div>
    </div>
  );
}

// ─── Featured item card ───────────────────────────────────────────
function FeaturedCard({ item, index }: { item: typeof featuredItems[0]; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.55, delay: index * 0.12 }}
      whileHover={{ y: -8 }}
      className="group relative bg-[#0c0c12] rounded-[28px] overflow-hidden border border-[#547962]/15 hover:border-[#C8982B]/30 transition-all duration-500 flex flex-col"
    >
      {/* Image */}
      <div className="relative h-56 overflow-hidden">
        <div className="absolute top-4 left-4 z-10 flex gap-2">
          <span className="bg-gradient-to-r from-[#FBE291] to-[#C8982B] text-black text-xs font-black px-3 py-1 rounded-full">
            {item.badge}
          </span>
          <span className="bg-white/10 backdrop-blur-sm text-slate-300 text-xs font-semibold px-3 py-1 rounded-full border border-white/10">
            {item.tag}
          </span>
        </div>
        <Image
          src={item.image}
          alt={item.name}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0c0c12] via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between gap-4">
        <div>
          <h3 className="font-display font-extrabold text-xl sm:text-2xl text-white group-hover:text-[#FBE291] transition-colors leading-tight">
            {item.name}
          </h3>
          <p className="text-slate-300 text-sm sm:text-base mt-2 leading-relaxed">{item.desc}</p>
        </div>
        <div className="flex items-center justify-between pt-4 border-t border-white/10">
          <div>
            <span className="text-xs text-slate-400 uppercase tracking-widest block">Başlangıç</span>
            <span className="font-display font-black text-2xl text-gold-gradient">{item.price} ₺</span>
          </div>
          <Link
            href="/menu"
            className="flex items-center gap-2 bg-[#C8982B]/10 hover:bg-gradient-to-r hover:from-[#FBE291] hover:to-[#C8982B] border border-[#C8982B]/20 hover:border-transparent text-[#FBE291] hover:text-black px-4 py-2.5 rounded-2xl font-bold text-sm transition-all duration-300 group-hover:scale-105"
          >
            <span>Menüde Gör</span>
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>

      <div className="absolute inset-0 rounded-[28px] ring-1 ring-[#C8982B]/0 group-hover:ring-[#C8982B]/20 transition-all duration-500 pointer-events-none" />
    </motion.div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────
export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-black text-white">
      <Navbar />

      <main className="flex-grow">

        {/* ── 1. Parallax Hero ────────────────────────────── */}
        <ParallaxHero />

        {/* Overlapping Content Container - starts here and covers the hero backdrop */}
        <div className="relative z-20 bg-black rounded-t-[32px] sm:rounded-t-[48px] -mt-10 sm:-mt-16 shadow-[0_-20px_50px_rgba(0,0,0,0.9)] border-t border-white/5 overflow-hidden">
          
          {/* ── 2. Taste tag strip + soft gradient blend ────── */}
          <TasteStrip />

          {/* ── 3. Gold marquee watermark ───────────────────── */}
          <div
            className="relative overflow-hidden bg-black"
          >
            <GoldMarquee
              rotate="-rotate-[1.5deg]"
              opacity="opacity-[0.05]"
              text="Öz Usul Döner"
              className="py-8"
            />
          </div>

          {/* ── 4. Stats section (dark band) ────────────────── */}
          {/* Soft blend from above */}
          <div className="h-8 bg-black" />
          <StatsSection />
          <div className="h-8 bg-black" />

          {/* ── 5. Open Kitchen philosophy CTA ──────────────── */}
          <OpenKitchenBlock />

          {/* ── 5b. Gurme Deneyim Sırrı (Features Section) ─── */}
          <Features />

          {/* ── 6. Featured items section ───────────────────── */}
          <SectionDivider from="#000000" to="#08080c" />
          <section
            className="py-24 relative overflow-hidden bg-black"
          >
            {/* Dot grid */}
            <div className="absolute inset-0 bg-[radial-gradient(rgba(251,226,145,0.035)_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />
            <div className="absolute inset-0 bg-[radial-gradient(rgba(84,121,98,0.04)_1px,transparent_1px)] bg-[size:64px_64px] bg-[position:16px_16px] pointer-events-none" />
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C8982B]/15 to-transparent" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

              {/* Header row */}
              <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-10 mb-16">
                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className="max-w-xl"
                >
                  <div className="inline-flex items-center gap-2 bg-brand-green/10 border border-brand-green/20 px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider text-brand-green-light uppercase mb-4">
                    <Flame size={12} className="fill-[#C8982B] text-[#C8982B]" />
                    <span>Öne Çıkan Lezzetler</span>
                  </div>
                  <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight">
                    Şefin{" "}
                    <span className="text-gold-gradient">İmza Ürünleri</span>
                  </h2>
                  <p className="text-brand-green-light/75 mt-4 text-base">
                    Menümüzün en sevilen, en çok tercih edilen tescilli lezzetlerini keşfedin.
                  </p>
                </motion.div>

                {/* Spinning badge */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.7, rotate: -10 }}
                  whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  className="hidden lg:block flex-shrink-0"
                >
                  <SpinningBadge
                    ringText="İMZA ÜRÜNLER ◆ SİGNATURE DISHES ◆ İMZA ÜRÜNLER ◆ SİGNATURE DISHES ◆"
                    href="/menu"
                    imageSrc="/images/steak_plate.png"
                    imageAlt="İmza Döner"
                  />
                </motion.div>
              </div>

              {/* Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
                {featuredItems.map((item, i) => (
                  <FeaturedCard key={item.id} item={item} index={i} />
                ))}
              </div>

              {/* CTA */}
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="mt-14 text-center"
              >
                <Link
                  href="/menu"
                  className="inline-flex items-center gap-2 border border-brand-green/50 hover:border-brand-green text-brand-green-light hover:bg-brand-green/12 font-bold px-10 py-4 rounded-full transition-all duration-300 hover:scale-105"
                >
                  <span>Tüm Menümüzü Gör</span>
                  <ArrowRight size={18} />
                </Link>
              </motion.div>
            </div>
          </section>
          
          {/* ── 6b. Transition to White background ───────────────────── */}
          <div
            className="h-32 sm:h-48 pointer-events-none w-full"
            style={{
              background: "linear-gradient(to bottom, #000000 0%, #010101 8%, #040405 16%, #0b0b0e 24%, #16171d 32%, #262831 40%, #3b3d4a 48%, #555866 56%, #747787 64%, #979aa8 72%, #bdc0cc 80%, #dee0e7 88%, #f3f4f6 95%, #ffffff 100%)"
            }}
          />

          {/* ── 7. Maltepe Location Map (White Background) ───────────────────── */}
          <section className="bg-white py-20 relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
              <LocationMap />
            </div>
          </section>
          {/* ── 7b. Transition back to Black background ───────────────────── */}
          <div
            className="h-32 sm:h-48 pointer-events-none w-full"
            style={{
              background: "linear-gradient(to bottom, #ffffff 0%, #f3f4f6 5%, #dee0e7 12%, #bdc0cc 20%, #979aa8 28%, #747787 36%, #555866 44%, #3b3d4a 52%, #262831 60%, #16171d 68%, #0b0b0e 76%, #040405 84%, #010101 92%, #000000 100%)"
            }}
          />

          {/* ── 8. Gold marquee #2 (Black Background) ───────────────────── */}
          <div className="overflow-hidden border-y border-white/5 bg-black">
            <GoldMarquee
              rotate="-rotate-[0.6deg]"
              texts={["Gerçek Yaprak Et", "Kräutersoße", "Knoblauchsoße", "Scharfsoße", "Berlin Usulü Soslar", "Taş Fırın Pide"]}
              fast
              textColor="text-white"
              className="py-5"
            />
          </div>

          {/* ── 8b. Transition to White background ───────────────────── */}
          <div
            className="h-32 sm:h-48 pointer-events-none w-full"
            style={{
              background: "linear-gradient(to bottom, #000000 0%, #010101 8%, #040405 16%, #0b0b0e 24%, #16171d 32%, #262831 40%, #3b3d4a 48%, #555866 56%, #747787 64%, #979aa8 72%, #bdc0cc 80%, #dee0e7 88%, #f3f4f6 95%, #ffffff 100%)"
            }}
          />

          {/* ── 9. Reviews (White Background) ──────────────────────────────────── */}
          <Reviews />

          {/* ── 9b. Transition back to Black background ───────────────────── */}
          <div
            className="h-32 sm:h-48 pointer-events-none w-full"
            style={{
              background: "linear-gradient(to bottom, #ffffff 0%, #f3f4f6 5%, #dee0e7 12%, #bdc0cc 20%, #979aa8 28%, #747787 36%, #555866 44%, #3b3d4a 52%, #262831 60%, #16171d 68%, #0b0b0e 76%, #040405 84%, #010101 92%, #000000 100%)"
            }}
          />

          {/* ── 9. Trust strip ──────────────────────────────── */}
          <section
            className="py-12 border-t border-white/5 bg-black"
          >
            <div className="max-w-5xl mx-auto px-4 flex flex-wrap items-center justify-center gap-8 sm:gap-16">
              {[
                { icon: "⭐", value: "5.0", label: "Ortalama Puan", accent: "text-[#C8982B]" },
                { icon: "🍖", value: "%100", label: "Yaprak Steak Et", accent: "text-brand-green-light" },
                { icon: "🕐", value: "48sa", label: "Marinasyon", accent: "text-[#C8982B]" },
                { icon: "✅", value: "Sıfır", label: "Kıyma / Katkı", accent: "text-brand-green-light" },
              ].map((t, i) => (
                <motion.div
                  key={t.label}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="flex items-center gap-3"
                >
                  <span className="text-2xl">{t.icon}</span>
                  <div>
                    <div className={`font-display font-black text-xl ${t.accent}`}>{t.value}</div>
                    <div className="text-brand-green-light/40 text-xs">{t.label}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>

        </div>

      </main>

      <Footer />
    </div>
  );
}
