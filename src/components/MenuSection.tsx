"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, ShoppingBag, Flame, Sparkles } from "lucide-react";
import Image from "next/image";

interface MenuItem {
  id: string;
  name: string;
  category: "klasik" | "box-porsiyon" | "ekstralar" | "tatli-icecek";
  description?: string;
  servingInfo?: string;
  image: string;
  sizes?: { label: string; price: number }[];
  price?: number;
  isPopular?: boolean;
}

const menuItems: MenuItem[] = [
  // DÖNER KLASİKLERİ
  {
    id: "steak-doner",
    name: "Steak Yaprak Et Döner",
    category: "klasik",
    description: "Pita Ekmek Arası veya Dürüm seçeneğiyle.",
    servingInfo: "Alman Patates Kızartması, Domates, Soğan, Kıvırcık, Mor Lahana ve Alman Usulü Özel Reçete Döner Soslarıyla Servis Edilir.",
    image: "/images/hero_doner.png",      // steak pita
    sizes: [
      { label: "100 gr", price: 380 },
      { label: "125 gr", price: 475 },
      { label: "150 gr", price: 570 },
    ],
    isPopular: true,
  },
  {
    id: "tavuk-doner",
    name: "Tavuk But Döner",
    category: "klasik",
    description: "Pita Ekmek Arası veya Dürüm seçeneğiyle.",
    servingInfo: "Alman Patates Kızartması, Domates, Soğan, Kıvırcık, Mor Lahana ve Alman Usulü Özel Reçete Döner Soslarıyla Servis Edilir.",
    image: "/images/luxury_sauce_drizzle.png",  // sauce drizzle shot (chicken)
    sizes: [
      { label: "100 gr", price: 180 },
      { label: "125 gr", price: 230 },
      { label: "150 gr", price: 260 },
    ],
  },
  // BOX & PORSİYONLAR
  {
    id: "steak-box",
    name: "Steak Yaprak Et Döner Box",
    category: "box-porsiyon",
    description: "Kutuda servis edilen çıtır patates ve döner keyfi.",
    servingInfo: "Alman Patates Kızartması, Domates, Soğan, Kıvırcık, Mor Lahana ve Alman Usulü Özel Reçete Döner Soslarıyla Servis Edilir.",
    image: "/images/doner_box.png",
    sizes: [
      { label: "100 gr", price: 420 },
      { label: "125 gr", price: 490 },
      { label: "150 gr", price: 570 },
    ],
    isPopular: true,
  },
  {
    id: "tavuk-box",
    name: "Tavuk But Döner Box",
    category: "box-porsiyon",
    description: "Tavuk döner severlere pratik ve lezzetli kutu seçeneği.",
    servingInfo: "Alman Patates Kızartması, Domates, Soğan, Kıvırcık, Mor Lahana ve Alman Usulü Özel Reçete Döner Soslarıyla Servis Edilir.",
    image: "/images/tavuk_doner_box.png",
    sizes: [
      { label: "100 gr", price: 220 },
      { label: "125 gr", price: 270 },
      { label: "150 gr", price: 320 },
    ],
  },
  {
    id: "steak-porsiyon",
    name: "Pilavüstü Steak Yaprak Et Döner",
    category: "box-porsiyon",
    description: "Sıcak tereyağlı pilav veya patates eşliğinde porsiyon servis.",
    servingInfo: "Alman Patates Kızartması, Domates, Soğan, Kıvırcık, Mor Lahana ve Alman Usulü Özel Reçete Döner Soslarıyla Servis Edilir.",
    image: "/images/luxury_steak_plate.png",
    sizes: [
      { label: "100 gr", price: 420 },
      { label: "125 gr", price: 490 },
      { label: "150 gr", price: 570 },
    ],
  },
  {
    id: "tavuk-porsiyon",
    name: "Pilavüstü Tavuk But Döner",
    category: "box-porsiyon",
    description: "Tavuk but dönerin pilavüstü veya patates eşliğinde lezzeti.",
    servingInfo: "Alman Patates Kızartması, Domates, Soğan, Kıvırcık, Mor Lahana ve Alman Usulü Özel Reçete Döner Soslarıyla Servis Edilir.",
    image: "/images/steak_plate.png",      // different plating
    sizes: [
      { label: "100 gr", price: 220 },
      { label: "125 gr", price: 270 },
      { label: "150 gr", price: 320 },
    ],
  },
  {
    id: "iskender",
    name: "Steak Yaprak İskender",
    category: "box-porsiyon",
    description: "Pideler üzerinde yaprak döner, sıcak tereyağı ve sos eşliğinde.",
    image: "/images/luxury_salt_sprinkle.png",  // close-up salt hero shot
    sizes: [
      { label: "1 Porsiyon", price: 650 },
      { label: "1.5 Porsiyon", price: 850 },
    ],
    isPopular: true,
  },
  // EKSTRA LEZZETLER
  {
    id: "tavuk-pizza",
    name: "Tavuk But Döner Pizza",
    category: "ekstralar",
    description: "Özel pizza hamuru üzerine taze mozerella ve lezzetli tavuk but döner dilimleri.",
    image: "/images/tavuk_doner_pizza.png",
    price: 250,
  },
  {
    id: "steak-pizza",
    name: "Steak Et Döner Pizza",
    category: "ekstralar",
    description: "Sos, mozerella ve nefis steak yaprak dönerin pizza ile buluşması.",
    image: "/images/doner_pizza.png",
    price: 450,
    isPopular: true,
  },
  {
    id: "corba",
    name: "Günün Çorbası",
    category: "ekstralar",
    description: "Her gün taze pişen sıcacık geleneksel mercimek çorbası.",
    image: "/images/soup.png",
    price: 125,
  },
  {
    id: "biberli-ekmek",
    name: "Biberli Ekmek (Adet)",
    category: "ekstralar",
    description: "Özel harcıyla taş fırında pişen lezzetli biberli ekmek.",
    image: "/images/biberli_ekmek.png",
    price: 75,
  },
  {
    id: "icli-kofte",
    name: "İçli Köfte (Adet)",
    category: "ekstralar",
    description: "Dışı çıtır, içi bol baharatlı ve kıymalı el yapımı içli köfte.",
    image: "/images/icli_kofte.png",
    price: 100,
  },
  // TATLILAR & İÇECEKLER
  {
    id: "hamsikoy-sutlac",
    name: "Hamsiköy Sütlacı",
    category: "tatli-icecek",
    description: "Fırınlanmış, bol fındıklı meşhur Trabzon Hamsiköy sütlacı.",
    image: "/images/sutlac.png",
    price: 130,
    isPopular: true,
  },
  {
    id: "okyanus-ferahligi",
    name: "Okyanus Ferahlığı",
    category: "tatli-icecek",
    description: "Nefis meyveli ferah tatlı tabağı seçeneği.",
    image: "/images/okyanus_ferahligi.png",
    price: 280,
  },
  {
    id: "jelly-senligi",
    name: "Jelly Şenliği",
    category: "tatli-icecek",
    description: "Özel soslu meyveli ve jöleli tatlı.",
    image: "/images/jelly_senligi.png",
    price: 280,
  },
  {
    id: "meyve-eglencesi",
    name: "Meyve Eğlencesi",
    category: "tatli-icecek",
    description: "Meyve dilimleriyle hazırlanan özel şölen tabağı.",
    image: "/images/meyve_eglencesi.png",
    price: 280,
  },
  {
    id: "meyve-havuzu",
    name: "Meyve Havuzu",
    category: "tatli-icecek",
    description: "Meyve ve tatlı sosların bir araya geldiği havuz sunumu.",
    image: "/images/meyve_havuzu.png",
    price: 280,
  },
  {
    id: "gazli-icecekler",
    name: "Gazlı İçecekler",
    category: "tatli-icecek",
    description: "Kutu kola, fanta, gazoz vb.",
    image: "/images/gazli_icecekler.png",
    price: 80,
  },
  {
    id: "ayran",
    name: "Ayran",
    category: "tatli-icecek",
    description: "Köpüklü, serinletici geleneksel ayran.",
    image: "/images/ayran.png",
    price: 80,
  },
  {
    id: "ice-tea",
    name: "Ice Tea",
    category: "tatli-icecek",
    description: "Şeftali veya Limon aromalı soğuk çay.",
    image: "/images/ice_tea.png",
    price: 80,
  },
  {
    id: "salgam",
    name: "Şalgam",
    category: "tatli-icecek",
    description: "Acılı veya Acısız Çukurova şalgamı.",
    image: "/images/salgam_suyu.png",
    price: 60,
  },
  {
    id: "meyve-suyu",
    name: "Meyve Suyu",
    category: "tatli-icecek",
    description: "Karışık, şeftali, kayısı meyve suları.",
    image: "/images/meyve_suyu.png",
    price: 80,
  },
  {
    id: "su",
    name: "Su",
    category: "tatli-icecek",
    description: "Pet şişe doğal kaynak suyu.",
    image: "/images/su.png",
    price: 30,
  },
  {
    id: "soda",
    name: "Soda",
    category: "tatli-icecek",
    description: "Doğal maden suyu.",
    image: "/images/soda.png",
    price: 40,
  },
  {
    id: "cay",
    name: "Çay",
    category: "tatli-icecek",
    description: "1 adet ücretsiz ve self servis sunulur.",
    image: "/images/turkish_tea.png",
    price: 50,
  },
];

const categories = [
  { id: "all", name: "Tümü" },
  { id: "klasik", name: "Döner Klasikleri" },
  { id: "box-porsiyon", name: "Box & Porsiyonlar" },
  { id: "ekstralar", name: "Ekstra Lezzetler" },
  { id: "tatli-icecek", name: "Tatlılar & İçecekler" },
];

export default function MenuSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedSizes, setSelectedSizes] = useState<{ [key: string]: number }>({});

  const handleSizeChange = (itemId: string, index: number) => {
    setSelectedSizes((prev) => ({ ...prev, [itemId]: index }));
  };

  const filteredItems = menuItems.filter((item) => {
    const matchesCategory = selectedCategory === "all" || item.category === selectedCategory;
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (item.description && item.description.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="menu" className="py-16 bg-black relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[400px] h-[400px] rounded-full bg-[#C8982B]/3 blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-brand-green/3 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Filter & Search */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-5 mb-12 bg-[#0c0c12] border border-[#547962]/20 p-4 rounded-3xl">
          {/* Category Tabs - Horizontal Scrolling on Mobile */}
          <div className="flex overflow-x-auto no-scrollbar scroll-smooth flex-nowrap md:flex-wrap items-center gap-2 w-full md:w-auto pb-2 md:pb-0 -mx-4 px-4 md:mx-0 md:px-0">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-5 py-2.5 rounded-2xl font-bold text-sm transition-all duration-300 shrink-0 ${
                  selectedCategory === cat.id
                    ? "bg-gradient-to-r from-[#FBE291] to-[#C8982B] text-black shadow-lg shadow-amber-500/10"
                    : "text-slate-400 hover:text-white hover:bg-white/5"
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          {/* Search */}
          <div className="relative w-full md:w-72">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 w-5 h-5" />
            <input
              type="text"
              placeholder="Menüde ara..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white/5 border border-white/10 text-white placeholder:text-slate-600 pl-12 pr-4 py-2.5 rounded-2xl focus:outline-none focus:border-[#547962]/55 focus:ring-1 focus:ring-[#547962]/30 transition-all text-sm font-medium"
            />
          </div>
        </div>

        {/* Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => {
              const hasSizes = item.sizes && item.sizes.length > 0;
              const activeSizeIndex = selectedSizes[item.id] ?? 0;
              const displayPrice = hasSizes ? item.sizes![activeSizeIndex].price : item.price;

              return (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.92 }}
                  transition={{ duration: 0.3 }}
                  key={item.id}
                  className="group bg-[#0c0c12] rounded-[28px] overflow-hidden border border-[#547962]/15 hover:border-[#C8982B]/35 transition-all duration-400 flex flex-col shadow-xl hover:shadow-amber-500/5 hover:-translate-y-1.5"
                >
                  {/* Image or SVG Illustration */}
                  <div className="relative w-full h-56 overflow-hidden">
                    {item.isPopular && (
                      <div className="absolute top-4 left-4 z-10 bg-gradient-to-r from-[#FBE291] to-[#C8982B] text-black text-xs font-black px-3 py-1 rounded-full flex items-center gap-1 shadow-lg">
                        <Flame size={11} />
                        <span>Popüler</span>
                      </div>
                    )}
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-cover group-hover:scale-108 transition-transform duration-600"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0c0c12] via-transparent to-transparent" />
                  </div>

                  {/* Content */}
                  <div className="p-6 sm:p-7 space-y-4 flex-1 flex flex-col">
                    <div className="flex-1">
                      <h3 className="font-display font-extrabold text-xl sm:text-2xl text-white group-hover:text-amber-300 transition-colors leading-tight">
                        {item.name}
                      </h3>

                      {item.description && (
                        <p className="text-slate-300 text-sm sm:text-base leading-relaxed mt-2.5 min-h-[44px]">
                          {item.description}
                        </p>
                      )}

                      {item.servingInfo && (
                        <div className="text-xs text-slate-200 bg-white/[0.03] p-3.5 rounded-xl leading-relaxed border border-white/10 mt-3">
                          <strong className="text-[#C8982B]">Servis: </strong>
                          {item.servingInfo}
                        </div>
                      )}

                      {/* Size selector */}
                      {hasSizes && (
                        <div className="pt-3.5">
                          <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block mb-2">
                            Porsiyon Seçimi:
                          </span>
                          <div className="grid grid-cols-3 gap-2">
                            {item.sizes!.map((size, idx) => (
                              <button
                                key={size.label}
                                onClick={() => handleSizeChange(item.id, idx)}
                                className={`text-xs py-2 rounded-xl font-bold transition-all duration-200 border ${
                                  activeSizeIndex === idx
                                    ? "bg-[#C8982B]/15 border-[#C8982B]/60 text-[#FBE291]"
                                    : "bg-white/[0.02] border-white/10 text-slate-300 hover:text-white hover:bg-white/5"
                                }`}
                              >
                                {size.label}
                              </button>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Pricing */}
                    <div className="pt-4 border-t border-white/10 flex items-center justify-between mt-2">
                      <div>
                        <span className="text-xs text-slate-400 uppercase tracking-widest block">Fiyat</span>
                        <span className="font-display font-black text-2xl text-gold-gradient">{displayPrice} ₺</span>
                      </div>
                      <a
                        href="tel:+902125555555"
                        className="flex items-center gap-1.5 bg-white/5 hover:bg-gradient-to-r hover:from-[#FBE291] hover:to-[#C8982B] border border-white/10 hover:border-transparent text-slate-200 hover:text-black px-4 py-2.5 rounded-2xl transition-all duration-300 group-hover:scale-105 font-bold text-sm"
                        title="Sipariş Ver"
                      >
                        <ShoppingBag size={15} />
                        <span className="hidden sm:inline text-sm">Sipariş</span>
                      </a>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Empty state */}
        {filteredItems.length === 0 && (
          <div className="text-center py-20">
            <Sparkles className="w-10 h-10 text-amber-400/30 mx-auto mb-4" />
            <p className="text-slate-500">Arama kriterlerinize uygun ürün bulunamadı.</p>
          </div>
        )}

        {/* Footer note */}
        <div className="mt-14 text-center text-xs text-slate-600">
          * Fiyatlarımıza KDV Dahildir. Paket servis ücretleri bölgeye göre değişiklik gösterebilir.
        </div>
      </div>
    </section>
  );
}
