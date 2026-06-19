"use client";

import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import Image from "next/image";

const features = [
  {
    image: "/images/luxury_steak_plate.png",
    badge: "%100 Yaprak Steak",
    title: "Saf Steak Kalitesi",
    description: (
      <>
        Kıyma veya katkı maddesi içermeyen, usta kasaplarımızın elinden özenle marine edilmiş <span className="text-[#FBE291] font-semibold">%100 dana steak yaprağı</span>.
      </>
    ),
    glow: "amber",
  },
  {
    image: "/images/luxury_sauce_drizzle.png",
    badge: "Alman Usulü Reçete",
    title: "Berlin'in İmza Sosları",
    description: (
      <>
        Berlin döner kültürünün baş tacı olan <span className="text-[#FBE291] font-semibold">Kräuter (otlu)</span>, <span className="text-[#FBE291] font-semibold">Knoblauch (sarımsaklı)</span> ve <span className="text-[#FBE291] font-semibold">Scharf (acılı)</span> soslarımız günlük taze hazırlanır.
      </>
    ),
    glow: "emerald",
  },
  {
    image: "/images/biberli_ekmek.png",
    badge: "Günlük Taş Fırın",
    title: "Özel Pita Ekmeği",
    description: (
      <>
        Dışı çıtır, içi yumuşacık özel Berlin reçeteli <span className="text-[#FBE291] font-semibold">taş fırın pita ekmeklerimiz</span> her sabah mutfağımızda pişer.
      </>
    ),
    glow: "sky",
  },
  {
    image: "/images/circle_badge_food.png",
    badge: "Taze Garnitürler",
    title: "Zengin Sebze Uyumu",
    description: (
      <>
        İnce kıyılmış <span className="text-[#FBE291] font-semibold">mor lahana</span>, çıtır <span className="text-[#FBE291] font-semibold">Alman patates kızartması</span> ve taze yeşilliklerin lezzetimizi katlayan uyumu.
      </>
    ),
    glow: "rose",
  },
];

const glowColors: Record<string, string> = {
  amber: "shadow-amber-500/5 hover:shadow-amber-500/15 hover:border-[#C8982B]/35",
  emerald: "shadow-emerald-500/5 hover:shadow-emerald-500/15 hover:border-emerald-400/25",
  sky: "shadow-sky-500/5 hover:shadow-sky-500/15 hover:border-sky-400/25",
  rose: "shadow-rose-500/5 hover:shadow-rose-500/15 hover:border-rose-400/25",
};

export default function Features() {
  return (
    <section id="features" className="py-24 bg-black relative overflow-hidden">
      {/* Background blobs */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-gradient-to-b from-[#C8982B]/3 to-transparent pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-[#C8982B]/2 blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-[#C8982B]/10 border border-[#C8982B]/20 px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider text-[#FBE291] uppercase mb-4">
            <Sparkles size={12} className="text-[#C8982B]" />
            <span>◆ Gurme Deneyim Sırrı ◆</span>
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight">
            Öz Usul'ü Eşsiz Kılan{" "}
            <span className="text-gold-gradient">Nedir?</span>
          </h2>
          <p className="text-slate-400 mt-4 text-base sm:text-lg leading-relaxed">
            Dönerimizi sıradan bir yemekten çıkarıp eşsiz bir gurme şölene dönüştüren lezzet sırlarımızı keşfedin.
          </p>
          {/* Gold divider */}
          <div className="flex items-center justify-center gap-4 mt-6">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-[#C8982B]/30" />
            <svg width="8" height="8" viewBox="0 0 12 12" fill="none" aria-hidden="true">
              <path d="M5.07042 12L0 5.44681L6.92958 0L12 6.55319L5.07042 12Z" fill="url(#feat-d)" />
              <defs>
                <linearGradient id="feat-d" x1="6" y1="0" x2="6" y2="12" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#FBE291" />
                  <stop offset="100%" stopColor="#C8982B" />
                </linearGradient>
              </defs>
            </svg>
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-[#C8982B]/30" />
          </div>
        </motion.div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -8, transition: { duration: 0.2 } }}
              className={`bg-[#0c0c12] rounded-[32px] border border-[#547962]/10 shadow-xl transition-all duration-400 flex flex-col overflow-hidden group ${glowColors[feature.glow]}`}
            >
              {/* Feature Image with Gradient Overlay */}
              <div className="relative h-48 w-full overflow-hidden">
                <Image
                  src={feature.image}
                  alt={feature.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-750"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0c0c12] via-transparent to-transparent" />
              </div>

              {/* Feature Content */}
              <div className="p-6 flex-1 flex flex-col">
                <span className="text-xs font-black uppercase tracking-wider text-[#C8982B] mb-2 block">
                  {feature.badge}
                </span>
                <h3 className="font-display font-extrabold text-lg sm:text-xl text-white mb-3 group-hover:text-[#FBE291] transition-colors duration-200 leading-tight">
                  {feature.title}
                </h3>
                <p className="text-slate-300 text-sm leading-relaxed font-medium">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Sauce Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-16 bg-[#0c0c12] border border-white/5 p-8 sm:p-12 rounded-[40px] relative overflow-hidden"
        >
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C8982B]/40 to-transparent" />
          <div className="absolute top-0 right-0 w-[300px] h-[300px] rounded-full bg-[#C8982B]/3 blur-[100px] pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-10">
            <div className="lg:col-span-5 space-y-4">
              <span className="text-[#C8982B] font-bold text-xs uppercase tracking-[0.25em] block">
                Özel Sos Reçetelerimiz
              </span>
              <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-white">
                Soslarımız Nasıl{" "}
                <span className="text-gold-gradient">Yapılıyor?</span>
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed font-medium">
                Her gün süzme yoğurt, taze otlar ve ithal Alman baharatları ile hazırladığımız soslar, dönerinizin lezzetini en üst noktaya taşır. Yapay aroma ve koruyucu içermez.
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                { color: "bg-emerald-500", name: "Kräutersoße (Otlu)", desc: "Fesleğen, nane, dereotu ve özel yoğurt bazlı ferah sos.", tag: "Ferah & Hafif" },
                { color: "bg-amber-400", name: "Knoblauchsoße (Sarımsaklı)", desc: "Berlin klasiği sarımsak ve krema formülü.", tag: "Klasik" },
                { color: "bg-red-500", name: "Scharfsoße (Acılı)", desc: "Köz kırmızı biber ve chili baharatı içeren alevli sos.", tag: "🔥 Ateşli" },
              ].map((s) => (
                <motion.div
                  key={s.name}
                  whileHover={{ scale: 1.03, borderColor: "rgba(251,226,145,0.25)" }}
                  className="bg-white/[0.02] border border-white/5 rounded-2xl p-5 space-y-2 hover:bg-white/[0.05] transition-all duration-300"
                >
                  <div className={`w-3 h-3 rounded-full ${s.color} shadow-lg`} style={{ boxShadow: `0 0 8px currentColor` }} />
                  <h4 className="font-bold text-white text-sm">{s.name}</h4>
                  <p className="text-slate-400 text-xs leading-relaxed font-medium">{s.desc}</p>
                  <span className="text-xs text-[#FBE291]/80 font-bold">{s.tag}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
