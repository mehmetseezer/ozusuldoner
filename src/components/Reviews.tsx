"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const galleryItems = [
  {
    side: "left",
    image: "/images/hero_doner.png",
    title: "%100 Steak Yaprak Döner Kesimi",
    desc: "Usta ellerden sıcacık pita ekmeğine dilimlenen, hiçbir kıyma veya katkı maddesi barındırmayan hakiki döner keyfi.",
  },
  {
    side: "right",
    image: "/images/luxury_steak_plate.png",
    title: "Gurme Sunum Yaprak Döner Tabağı",
    desc: "48 saat özel marinasyonda dinlendirilen marine yaprak etimizin tereyağlı pilav eşliğindeki lüks sunumu.",
  },
  {
    side: "left",
    image: "/images/doner_box.png",
    title: "Berlin Usulü Yaprak Döner Box",
    desc: "Özel taze garnitürler, çıtır patates kızartması ve Berlin'in meşhur Kräuter sosuyla harmanlanan kutu lezzeti.",
  },
  {
    side: "right",
    image: "/images/luxury_sauce_drizzle.png",
    title: "İmza Sos Formülleri & Sos Sanatı",
    desc: "Taze otlar ve ithal Alman baharatları ile günlük hazırlanan otlu, sarımsaklı ve acılı soslarımızın lezzet dökümü.",
  },
];

export default function Reviews() {
  return (
    <section className="relative py-24 bg-white overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-1/3 left-[-10%] w-[400px] h-[400px] rounded-full bg-[#547962]/4 blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/3 right-[-10%] w-[400px] h-[400px] rounded-full bg-[#C8982B]/4 blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 relative z-10">
        
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <span className="inline-block text-xs font-bold tracking-[0.35em] text-[#547962] uppercase mb-4">
            ◆ Lezzetin Görsel Şöleni ◆
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-[#1b4332] tracking-tight leading-tight">
            Her Aşamada Gurme Sanatı
          </h2>
          <p className="text-slate-600 mt-4 text-sm sm:text-base">
            Göz alıcı gurme detaylarımızı ve usta dokunuşlarımızı içeren özel lezzet galerimiz.
          </p>
        </div>

        {/* Staggered Parallax Rows */}
        <div className="space-y-24 sm:space-y-36">
          {galleryItems.map((item, idx) => {
            const isLeft = item.side === "left";
            return (
              <div
                key={idx}
                className={`flex flex-col ${
                  isLeft ? "lg:flex-row" : "lg:flex-row-reverse"
                } items-center justify-between gap-10 md:gap-16`}
              >
                {/* Image Section - Slides in/out on scroll */}
                <motion.div
                  initial={{ opacity: 0, x: isLeft ? -100 : 100, scale: 0.95 }}
                  whileInView={{ opacity: 1, x: 0, scale: 1 }}
                  viewport={{ once: false, amount: 0.15 }}
                  transition={{ duration: 0.75, ease: "easeOut" }}
                  className="w-full lg:w-3/5"
                >
                  <div className="relative aspect-[16/10] w-full rounded-[32px] overflow-hidden border border-slate-100 shadow-2xl group">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-700 brightness-[0.9] group-hover:brightness-100"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
                  </div>
                </motion.div>

                {/* Text Description - Slides in from the opposite side */}
                <motion.div
                  initial={{ opacity: 0, x: isLeft ? 100 : -100 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: false, amount: 0.25 }}
                  transition={{ duration: 0.75, ease: "easeOut", delay: 0.1 }}
                  className="w-full lg:w-2/5 space-y-4"
                >
                  <span className="text-xs font-black tracking-widest text-[#C8982B] uppercase">
                    DETAY {String(idx + 1).padStart(2, "0")}
                  </span>
                  <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-slate-900 tracking-tight leading-tight">
                    {item.title}
                  </h3>
                  <p className="text-slate-700 text-sm sm:text-base leading-relaxed font-medium">
                    {item.desc}
                  </p>
                  <div className={`w-12 h-[2px] bg-gradient-to-r from-[#FBE291] to-[#C8982B] ${
                    isLeft ? "mr-auto" : "ml-auto lg:mr-auto"
                  } mt-6`} />
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
