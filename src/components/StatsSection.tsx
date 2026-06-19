"use client";

import { motion } from "framer-motion";
import { Sparkles, Flame, Cookie, Layers } from "lucide-react";

const secrets = [
  {
    icon: <Flame size={24} className="text-[#C8982B]" />,
    title: "%100 Yaprak Steak",
    subtitle: "Saf Steak Kalitesi",
    desc: "Kıyma veya katkı maddesi içermeyen, usta kasaplarımızın elinden özenle marine edilmiş %100 dana steak yaprağı.",
  },
  {
    icon: <Sparkles size={24} className="text-amber-400" />,
    title: "Alman Usulü Reçete",
    subtitle: " Berlin'in İmza Sosları",
    desc: "Berlin döner kültürünün baş tacı olan Kräuter (otlu), Knoblauch (sarımsaklı) ve Scharf (acılı) soslarımız günlük taze hazırlanır.",
  },
  {
    icon: <Cookie size={24} className="text-[#C8982B]" />,
    title: "Günlük Taş Fırın",
    subtitle: "Özel Pita Ekmeği",
    desc: "Dışı çıtır, içi yumuşacık özel Berlin reçeteli taş fırın pita ekmeklerimiz her sabah mutfağımızda pişer.",
  },
  {
    icon: <Layers size={24} className="text-amber-400" />,
    title: "Taze Garnitürler",
    subtitle: "Zengin Sebze Uyumu",
    desc: "İnce kıyılmış mor lahana, çıtır Alman patates kızartması ve taze yeşilliklerin lezzetimizi katlayan uyumu.",
  },
];

export default function StatsSection() {
  return (
    <section className="relative py-24 bg-black overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] rounded-full bg-[#C8982B]/3 blur-[140px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-5 sm:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block text-xs font-bold tracking-[0.35em] text-[#C8982B] uppercase mb-4"
          >
            ◆ Gurme Deneyim Sırrı ◆
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display font-extrabold text-3xl sm:text-5xl text-white tracking-tight leading-tight"
          >
            Öz Usul'ü Eşsiz Kılan Nedir?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            className="text-slate-400 mt-4 text-sm sm:text-base max-w-xl mx-auto"
          >
            Dönerimizi sıradan bir yemekten çıkarıp eşsiz bir gurme şölene dönüştüren lezzet sırlarımızı keşfedin.
          </motion.p>
        </div>

        {/* Secrets Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {secrets.map((s, idx) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.12 }}
              whileHover={{ y: -8 }}
              className="group relative bg-[#0c0c12] border border-white/5 hover:border-[#C8982B]/20 p-6 sm:p-8 rounded-[28px] transition-all duration-400 flex flex-col justify-between shadow-xl"
            >
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  {s.icon}
                </div>
                <div>
                  <span className="text-xs text-slate-500 font-bold uppercase tracking-widest block">{s.subtitle}</span>
                  <h3 className="font-display font-bold text-lg text-white group-hover:text-amber-300 transition-colors mt-1 leading-snug">
                    {s.title}
                  </h3>
                </div>
                <p className="text-slate-400 text-sm sm:text-base leading-relaxed pt-2">
                  {s.desc}
                </p>
              </div>
              
              {/* Highlight bar */}
              <div className="h-1 w-8 bg-[#C8982B]/40 rounded-full mt-6 group-hover:w-16 group-hover:bg-[#C8982B] transition-all duration-300" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
