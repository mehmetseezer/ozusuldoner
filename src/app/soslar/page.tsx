"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import Image from "next/image";
import { motion } from "framer-motion";
import { Leaf, Flame, Sparkles, CheckCircle2, ShieldAlert, Award, Compass, Info, ShieldCheck } from "lucide-react";
import GoldMarquee from "@/components/GoldMarquee";

interface SauceDetail {
  id: string;
  name: string;
  chalkTitle: string;
  tagline: string;
  badge: string;
  badgeColor: string;
  icon: React.ReactNode;
  image: string;
  prepTime: string;
  visualAnalysis: string;
  chalkDetails: string[];
  ingredients: string[];
  bestPairing: string;
  spiceLevel: string;
  cardBg: string;
  cardBorder: string;
  cardShadow: string;
  accentColor: string;
  isLeft: boolean;
}

const sauces: SauceDetail[] = [
  {
    id: "krautersonse",
    name: "Kräutersoße (Otlu)",
    chalkTitle: "KRÄUTERSOßE (OTLU)",
    tagline: "Yoğurdun Ferahlığı ve Taze Bahçe Otlarının Canlandırıcı Uyumu",
    badge: "Ferah & Hafif",
    badgeColor: "text-emerald-400 bg-emerald-400/10 border-emerald-400/20",
    icon: <Leaf className="text-emerald-400 w-5 h-5" />,
    image: "/images/otlu_sos.png",
    prepTime: "12 Saat Soğuk Demleme",
    visualAnalysis: "Karakteristik yeşil yoğurt tabanı üzerinde taze kıyılmış dereotu ve fesleğen yaprakları. Görselde detaylandırıldığı gibi taze saksı nanesi, fesleğen demetleri ve özel havanlarda hazırlanan sarımsak çeşnisi ile harmanlanmaktadır.",
    chalkDetails: [
      "Saksıda yetiştirilen taze nane & fesleğen çizimleri",
      "Demlenmeye hazır bağlanmış dereotu ve maydanoz demetleri",
      "Süzme yoğurdu simgeleyen geleneksel seramik kase ve kaşık",
      "Sosun içerisine süzülen hafif sızma zeytinyağı şişesi"
    ],
    ingredients: [
      "Birinci Sınıf Süzme Yoğurt",
      "Taze Fesleğen Yaprakları",
      "Taze Bahçe Nanesi",
      "İnce Kıyılmış Dereotu",
      "Alman Döner Otları Baharatı"
    ],
    bestPairing: "Berlin Döner Box & Pita Arası Tavuk Döner",
    spiceLevel: "Yok (Ferahlatıcı Yoğurt)",
    cardBg: "bg-gradient-to-br from-[#06180f] via-[#020a06] to-[#000000]",
    cardBorder: "border-emerald-500/20",
    cardShadow: "shadow-[0_-15px_40px_rgba(16,185,129,0.06)]",
    accentColor: "border-emerald-500/10 hover:border-emerald-500/30",
    isLeft: true,
  },
  {
    id: "knoblauchsonse",
    name: "Knoblauchsoße (Sarımsaklı)",
    chalkTitle: "Knoblauchsoße (Sarımsaklı)",
    tagline: "Berlin Döner Kültürünün Kadim ve Zengin Klasiği",
    badge: "Efsane Berlin Formülü",
    badgeColor: "text-amber-400 bg-amber-400/10 border-amber-400/20",
    icon: <Sparkles className="text-amber-400 w-5 h-5" />,
    image: "/images/sarimsakli_sos.png",
    prepTime: "24 Saat Dinlendirme",
    visualAnalysis: "Kremamsı pürüzsüz dokuda sarımsak ve krema emülsiyonu. Berlin döner kültürüne bağlılığı simgelemek adına, görselin sağ üst arka planında tebeşirle çizilmiş ünlü Berlin Brandenburg Kapısı (Brandenburger Tor) silueti yer almaktadır.",
    chalkDetails: [
      "Arka planda detaylandırılmış Berlin Brandenburg Kapısı çizimi",
      "Havan ve havan eli ile ezilmiş sarımsak dişleri",
      "Bütün halinde taze sarımsak başı ve soyulmuş dişler",
      "Kıvamı yumuşatan mayonez-krema bazı ve dağ maydanozları"
    ],
    ingredients: [
      "Fırınlanmış Tatlı Sarımsak",
      "Taze Sarımsak Dişleri",
      "Özel Mayonez & Krema Emülsiyonu",
      "Kurutulmuş Dağ Maydanozu",
      "Berlin Usulü Gizli Çeşni"
    ],
    bestPairing: "Pita Arası Steak Yaprak Et Döner",
    spiceLevel: "Hafif Keskin (Sarımsak Aromalı)",
    cardBg: "bg-gradient-to-br from-[#181005] via-[#0a0702] to-[#000000]",
    cardBorder: "border-amber-500/20",
    cardShadow: "shadow-[0_-15px_40px_rgba(245,158,11,0.06)]",
    accentColor: "border-amber-500/10 hover:border-amber-500/30",
    isLeft: false,
  },
  {
    id: "scharfsonse",
    name: "Scharfsoße (Acılı)",
    chalkTitle: "SCHARFSOßE (ACILI)",
    tagline: "Köz Kırmızı Biberlerin Odun Ateşinden Gelen Yoğun Acısı",
    badge: "🔥 Alevli & Tütsülü",
    badgeColor: "text-rose-500 bg-rose-500/10 border-rose-500/20",
    icon: <Flame className="text-rose-500 w-5 h-5" />,
    image: "/images/acili_sos.png",
    prepTime: "6 Saat Kısık Ateşte Pişirme",
    visualAnalysis: "Meşe odunu ateşinde közlenmiş kırmızı biber tabanı üzerinde chili acı baharatları. Kaseden yükselen alev ve ısı dalgaları, sosa acılığını veren kırmızı chili biber saksısı ve tebeşirle yazılmış Türkçe açıklama metni dikkat çeker.",
    chalkDetails: [
      "Kaseden yükselen tebeşirle çizilmiş alev ve ısı dalgaları",
      "Sol tarafta saksıda yetişen acı chili biberi bitkisi",
      "Kurumaya bırakılmış acı kırmızı biber bağları ve biber pulları",
      "Sağ altta tebeşirle: 'Köz kırmızı biber ve chili baharatı içeren alevli sos.' açıklaması"
    ],
    ingredients: [
      "Meşe Ateşinde Köz Kırmızı Biber",
      "Kırılmış Kırmızı Chili Pulları",
      "Sızma Zeytinyağı",
      "Tütsülenmiş Paprika",
      "Acı Cayenne Biberi Özü"
    ],
    bestPairing: "Steak Yaprak İskender & Steak Yaprak Dürüm",
    spiceLevel: "Yüksek (Tütsülenmiş Köz Biber Acısı)",
    cardBg: "bg-gradient-to-br from-[#1a0509] via-[#0a0203] to-[#000000]",
    cardBorder: "border-rose-500/20",
    cardShadow: "shadow-[0_-15px_40px_rgba(244,63,94,0.06)]",
    accentColor: "border-rose-500/10 hover:border-rose-500/30",
    isLeft: true,
  }
];

export default function SaucesPage() {
  return (
    <div className="flex flex-col min-h-screen bg-black text-white">
      <Navbar />

      <PageHero
        title="Özel Soslarımız"
        subtitle="Berlin döner kültürünün baş tacı olan, kara tahta tebeşir çizimleriyle tescilli Alman usulü soslarımızın lezzet sırları."
        badge="Tebeşir Sanatı & Reçete"
        backgroundImage="/images/luxury_sauce_drizzle.png"
      />

      {/* Main Content */}
      <main className="relative z-20 bg-black rounded-t-[32px] sm:rounded-t-[48px] -mt-10 sm:-mt-14 shadow-[0_-20px_50px_rgba(0,0,0,0.9)] border-t border-white/5 overflow-hidden">
        
        {/* Decorative marquee */}
        <div className="overflow-hidden bg-black pt-8 pb-4">
          <GoldMarquee rotate="-rotate-1" opacity="opacity-[0.05]" text="Sos Atölyesi ◆ Sauce Crafting ◆ Sos Atölyesi ◆ Sauce Crafting" className="py-2" />
        </div>

        {/* Philosophy Intro */}
        <section className="py-16 max-w-4xl mx-auto px-4 text-center space-y-6">
          <span className="inline-flex items-center gap-2 bg-[#C8982B]/10 border border-[#C8982B]/20 px-4 py-1.5 rounded-full text-sm font-semibold tracking-wider text-[#FBE291] uppercase">
            Kara Tahta (Blackboard) Reçeteleri
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight leading-tight">
            Görselleşen <span className="text-gold-gradient">Lezzet Hikayesi</span>
          </h2>
          <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-3xl mx-auto font-medium">
            Berlin sokak lezzetlerinden ilham alan soslarımızı, tıpkı mutfağımızdaki gibi kara tahta üzerine tebeşirle işlenmiş illüstrasyonlarıyla sunuyoruz. Her illüstrasyon, soslarımızın içeriğindeki taze bileşenleri ve Berlin kültürü ile olan derin bağını görselleştirmektedir.
          </p>
        </section>

        {/* Sauce Grid Showcase - Multi-column Detailed Layout */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-32 space-y-24 relative">
          {sauces.map((sauce) => {
            return (
              <div
                key={sauce.id}
                className={`w-full rounded-[40px] border ${sauce.cardBorder} ${sauce.cardBg} ${sauce.cardShadow} overflow-hidden shadow-2xl p-6 sm:p-10 lg:p-12 transition-all duration-300`}
              >
                <div className="flex flex-col lg:flex-row gap-10 lg:gap-14 items-stretch">
                  
                  {/* Image Column - Takes 55% width on desktop for detailed view */}
                  <div className="w-full lg:w-[55%] flex flex-col justify-between space-y-6">
                    <div className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden border border-white/10 group shadow-lg">
                      <Image
                        src={sauce.image}
                        alt={sauce.name}
                        fill
                        className="object-cover group-hover:scale-[1.03] transition-transform duration-700"
                        sizes="(max-width: 1024px) 100vw, 55vw"
                        priority
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
                      <div className="absolute inset-0 ring-1 ring-white/10 rounded-2xl pointer-events-none" />
                    </div>

                    {/* Chalkboard Analysis Box */}
                    <div className="bg-black/50 border border-white/5 p-6 rounded-2xl space-y-3">
                      <h4 className="text-xs font-black uppercase tracking-widest text-[#C8982B] flex items-center gap-2">
                        <Compass size={14} className="text-[#C8982B]" />
                        <span>Tebeşir Çizim Detay Analizi</span>
                      </h4>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-xs text-slate-400 font-medium">
                        {sauce.chalkDetails.map((detail, idx) => (
                          <li key={idx} className="flex items-start gap-2 leading-relaxed">
                            <span className="text-[#C8982B] mt-0.5">•</span>
                            <span>{detail}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Text Details Column - Takes 45% width on desktop */}
                  <div className="w-full lg:w-[45%] flex flex-col justify-between space-y-6">
                    <div className="space-y-6">
                      <div className="flex flex-wrap items-center gap-3">
                        <span className={`text-xs font-black uppercase tracking-wider border px-3.5 py-1.5 rounded-full ${sauce.badgeColor}`}>
                          {sauce.badge}
                        </span>
                        <div className="flex items-center gap-1.5 text-slate-500 text-xs font-bold uppercase tracking-wider">
                          <Award size={14} className="text-slate-500" />
                          <span>{sauce.prepTime}</span>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <span className="text-xs font-bold text-slate-500 tracking-widest uppercase font-mono block">
                          {sauce.chalkTitle}
                        </span>
                        <h3 className="font-display font-black text-3xl sm:text-4xl text-white tracking-tight leading-none">
                          {sauce.name}
                        </h3>
                      </div>

                      <p className="text-[#FBE291] font-bold text-sm sm:text-base italic leading-relaxed">
                        "{sauce.tagline}"
                      </p>

                      <div className="h-px w-full bg-gradient-to-r from-[#C8982B]/35 to-transparent" />

                      <div className="space-y-3">
                        <h4 className="font-bold text-white text-base flex items-center gap-2">
                          {sauce.icon}
                          <span>Karakter ve Görsel Analiz</span>
                        </h4>
                        <p className="text-slate-300 text-sm sm:text-base leading-relaxed font-medium">
                          {sauce.visualAnalysis}
                        </p>
                      </div>

                      {/* Ingredients */}
                      <div className="space-y-3 bg-white/[0.01] border border-white/5 p-5 rounded-2xl">
                        <h4 className="font-bold text-xs uppercase tracking-widest text-[#C8982B] flex items-center gap-1.5">
                          <Info size={13} />
                          <span>Öne Çıkan Doğal İçerikler</span>
                        </h4>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          {sauce.ingredients.map((ing) => (
                            <div key={ing} className="flex items-center gap-2 text-xs sm:text-sm text-slate-300 font-medium">
                              <CheckCircle2 size={13} className="text-emerald-400 shrink-0" />
                              <span>{ing}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Footer Pairing & Spice Info */}
                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 pt-4 border-t border-white/8 text-xs sm:text-sm font-medium">
                      <div>
                        <span className="text-slate-500 text-[10px] sm:text-xs uppercase tracking-wider block">Acılık Derecesi</span>
                        <span className="text-slate-200 mt-0.5 block">{sauce.spiceLevel}</span>
                      </div>
                      <div className="bg-[#C8982B]/10 border border-[#C8982B]/20 px-4 py-2.5 rounded-xl">
                        <span className="text-slate-400 text-[10px] sm:text-xs uppercase tracking-wider block">Uyumlu Ürünler</span>
                        <span className="text-[#FBE291] font-bold mt-0.5 block">{sauce.bestPairing}</span>
                      </div>
                    </div>

                  </div>

                </div>
              </div>
            );
          })}
        </section>

        {/* Quality Banner */}
        <section className="bg-gradient-to-b from-white/[0.01] to-[#050508] py-20 border-t border-white/5">
          <div className="max-w-5xl mx-auto px-4 flex flex-col md:flex-row items-center gap-8 md:gap-12 justify-center text-center md:text-left">
            <div className="w-14 h-14 rounded-full bg-rose-500/10 flex items-center justify-center text-[#C8982B] shrink-0 border border-[#C8982B]/20">
              <ShieldCheck size={28} />
            </div>
            <div className="space-y-2 max-w-2xl">
              <h4 className="font-bold text-white text-lg">Katkısız Kara Tahta Reçetesi Garantisi</h4>
              <p className="text-slate-400 text-sm leading-relaxed font-medium">
                Öz Usul soslarında endüstriyel boyalar, yapay tatlandırıcılar veya hazır koruyucu karışımları yer almaz. Kara tahtada tebeşirle çizilen her bir taze ot, sarımsak dişi ve kırmızı biber gerçektir; mutfağımızda her sabah taze süzme yoğurt ve doğal sızma zeytinyağı ile buluşturulur.
              </p>
            </div>
          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
}
