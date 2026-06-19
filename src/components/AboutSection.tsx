"use client";

import { Clock, Heart, Award, ChefHat } from "lucide-react";
import Image from "next/image";
import { motion } from "framer-motion";
import SpinningBadge from "./SpinningBadge";

const highlights = [
  {
    icon: <Clock size={20} className="text-[#C8982B]" />,
    title: "48 Saat Terbiyelenme",
    desc: "Etlerimiz özel marinasyon karışımımızda tam 48 saat dinlendirilir.",
    bg: "bg-[#C8982B]/5 border-[#C8982B]/10 hover:border-[#C8982B]/20",
  },
  {
    icon: <Award size={20} className="text-[#6fa882]" />,
    title: "Berlin Kültürü Esintisi",
    desc: "Geleneksel lezzetimizi, Almanya'nın efsaneleşmiş döner soslarıyla harmanlıyoruz.",
    bg: "bg-[#547962]/5 border-[#547962]/10 hover:border-[#547962]/20",
  },
  {
    icon: <Heart size={20} className="text-rose-400/80" />,
    title: "Katkısız ve Doğal",
    desc: "Renklendirici, koruyucu veya kıyma katkısı olmaksızın %100 saf et kalitesi.",
    bg: "bg-rose-400/5 border-rose-400/10 hover:border-rose-400/20",
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="py-20 bg-black relative overflow-hidden">
      <div className="absolute top-1/2 right-[-8%] w-[500px] h-[500px] rounded-full bg-[#C8982B]/3 blur-[140px] pointer-events-none -translate-y-1/2" />
      <div className="absolute bottom-0 left-[-5%] w-[300px] h-[300px] rounded-full bg-brand-green/3 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">

          {/* Left: Image + badge */}
          <div className="lg:col-span-6 flex justify-center pb-8 lg:pb-0">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="relative w-full max-w-[520px]"
            >
              {/* Main image */}
              <div className="relative w-full h-[360px] sm:h-[500px] rounded-[32px] sm:rounded-[40px] overflow-hidden border border-[#547962]/15 shadow-2xl group">
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10" />
                <Image
                  src="/images/steak_plate.png"
                  alt="Öz Usul Kebap Hazırlanışı"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                {/* Info card */}
                <div className="absolute bottom-6 left-6 z-20 bg-[#0c0c12]/95 border border-white/10 backdrop-blur-md p-5 rounded-2xl max-w-[260px] hidden xs:block">
                  <ChefHat className="text-[#C8982B] w-7 h-7 mb-2" />
                  <h4 className="font-display font-bold text-white text-sm">Ustasından Tarifler</h4>
                  <p className="text-slate-300 text-xs mt-1">
                    Özel terbiyeli yaprak etimiz, taze pita ekmeğiyle birleştiğinde ortaya çıkan o çıtır ses başarımızın sırrıdır.
                  </p>
                </div>
                {/* Gold ring frame */}
                <div className="absolute inset-0 rounded-[32px] sm:rounded-[40px] ring-1 ring-[#C8982B]/10 pointer-events-none" />
              </div>

              {/* Spinning Badge */}
              <div className="absolute -bottom-8 -right-4 sm:-bottom-10 sm:-right-6 z-30">
                <SpinningBadge
                  ringText="HAKKIMIZDA ◆ ABOUT US ◆ HAKKIMIZDA ◆ ABOUT US ◆"
                  href="/hakkimizda"
                  imageSrc="/images/circle_badge_food.png"
                  imageAlt="Lezzet detayı"
                  className="size-[135px] sm:size-[195px]"
                />
              </div>
            </motion.div>
          </div>

          {/* Right: Text */}
          <div className="lg:col-span-6 space-y-6 lg:pl-4">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
              <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider text-slate-200 uppercase">
                Hakkımızda
              </div>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight leading-tight"
            >
              Geleneksel Lezzet, <br />
              <span className="text-gold-gradient">Alman Usulü Formül!</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="text-slate-300 text-sm sm:text-base leading-relaxed font-medium"
            >
              Öz Usul Döner olarak, Türkiye'nin vazgeçilmez lezzeti olan yaprak döneri alıp, Berlin sokaklarında bir fenomene dönüşen Alman döner kültürü ile birleştirdik.
            </motion.p>

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-slate-400 text-xs sm:text-sm leading-relaxed"
            >
              Her sabah fırınımızdan çıkan taze pita ekmekleri, incecik kesilen %100 steak etimiz ve süzme yoğurtla hazırladığımız özel otlu, sarımsaklı ve acılı soslarımızla harmanlanıyor. Amacımız misafirlerimize sadece bir döner sunmak değil; her ısırıkta tazeliği ve uyumu hissettirecek bir gurme deneyim yaşatmaktır.
            </motion.p>

            {/* Highlights */}
            <div className="pt-4 space-y-3">
              {highlights.map((h, idx) => (
                <motion.div
                  key={h.title}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: 0.1 + idx * 0.1 }}
                  className={`flex items-start gap-4 p-4 border rounded-2xl transition-all duration-300 group cursor-default ${h.bg}`}
                >
                  <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300">
                    {h.icon}
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-sm">{h.title}</h4>
                    <p className="text-slate-400 text-xs mt-1">{h.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
