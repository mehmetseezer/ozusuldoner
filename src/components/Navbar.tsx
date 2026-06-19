"use client";

import { useState, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { Phone, ArrowRight, Home } from "lucide-react";

const navLinks = [
  { name: "Ana Sayfa", href: "/" },
  { name: "Menü", href: "/menu" },
  { name: "Soslarımız", href: "/soslar" },
  { name: "Hakkımızda", href: "/hakkimizda" },
  { name: "İletişim", href: "/iletisim" },
];

// ─── Hamburger Icon ──────────────────────────────────────────────
function HamburgerIcon({ isOpen }: { isOpen: boolean }) {
  return (
    <div className="w-6 h-5 relative flex flex-col justify-between" aria-hidden="true">
      <motion.span
        animate={isOpen ? { rotate: 45, y: 9 } : { rotate: 0, y: 0 }}
        transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
        className="block h-[2px] w-full bg-current rounded-full origin-center"
      />
      <motion.span
        animate={isOpen ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
        transition={{ duration: 0.2 }}
        className="block h-[2px] w-4/5 bg-current rounded-full origin-center"
      />
      <motion.span
        animate={isOpen ? { rotate: -45, y: -9 } : { rotate: 0, y: 0 }}
        transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
        className="block h-[2px] w-full bg-current rounded-full origin-center"
      />
    </div>
  );
}

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastScrollY = useRef(0);
  const pathname = usePathname();
  const isHome = pathname === "/";

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      setHidden(currentY > lastScrollY.current && currentY > 250);
      setScrolled(currentY > 80);
      lastScrollY.current = currentY;
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  const isTransparent = !scrolled;

  // Responsive dynamic shrinking navbar height (1.5x larger)
  const navHeightClass = scrolled
    ? "h-24 sm:h-28"
    : "h-28 sm:h-36 md:h-44 lg:h-52";

  // Responsive dynamic shrinking logo container height (1.5x larger)
  const logoHeightClass = scrolled
    ? "h-16 sm:h-20"
    : "h-[84px] sm:h-[120px] md:h-[168px] lg:h-[192px]";

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${hidden ? "-translate-y-full" : "translate-y-0"
          } ${isTransparent
            ? "bg-transparent border-b border-transparent"
            : "bg-black/90 backdrop-blur-xl border-b border-[#547962]/15 shadow-[0_4px_30px_rgba(0,0,0,0.5)]"
          }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className={`flex items-center justify-between ${navHeightClass} relative transition-all duration-500`}>

            {/* ── Sol boşluk (hamburger ile simetri) ── */}
            <div className="w-10 sm:w-12" />

            {/* ── Logo – ortalanmış ve dinamik ölçeklenen ── */}
            <Link
              href="/"
              className="absolute left-1/2 -translate-x-1/2 flex-shrink-0"
              aria-label="Öz Usul Döner - Ana Sayfa"
            >
              <div className={`relative ${logoHeightClass} w-auto transition-all duration-500`}>
                <Image
                  src="/logo.png"
                  alt="Öz Usul Döner"
                  height={280}
                  width={910}
                  className="h-full w-auto object-contain brightness-0 invert"
                  priority
                />
              </div>
            </Link>

            {/* ── Hamburger – sağda ── */}
            <button
              onClick={() => setIsOpen((p) => !p)}
              className={`relative z-50 p-2.5 rounded-xl transition-all duration-300 ${isOpen
                  ? "text-white bg-white/10"
                  : "text-white hover:bg-white/10"
                }`}
              aria-label={isOpen ? "Menüyü Kapat" : "Menüyü Aç"}
              aria-expanded={isOpen}
            >
              <HamburgerIcon isOpen={isOpen} />
            </button>
          </div>
        </div>

        {scrolled && !isOpen && (
          <div className="h-[1.5px] bg-gradient-to-r from-transparent via-[#547962]/60 to-transparent" />
        )}
      </nav>

      {/* ─── Full-Screen Drawer Overlay ──────────────────────── */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm"
            />

            <motion.div
              key="drawer"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 260 }}
              className="fixed top-0 right-0 bottom-0 z-50 w-[320px] sm:w-[380px] bg-[#050508] border-l border-white/5 flex flex-col"
            >
              <div className="flex items-center justify-between px-7 pt-5 pb-6 border-b border-white/8">
                <Link href="/" onClick={() => setIsOpen(false)}>
                  <Image
                    src="/logo.png"
                    alt="Öz Usul Döner"
                    height={40}
                    width={130}
                    className="h-9 w-auto object-contain brightness-0 invert"
                  />
                </Link>
                <svg width="10" height="10" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                  <path d="M5.07042 12L0 5.44681L6.92958 0L12 6.55319L5.07042 12Z" fill="url(#drawer-diamond)" />
                  <defs>
                    <linearGradient id="drawer-diamond" x1="6" y1="0" x2="6" y2="12" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#FBE291" />
                      <stop offset="100%" stopColor="#C8982B" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>

              <nav className="flex-1 px-5 py-8 space-y-1.5" aria-label="Ana Navigasyon">
                {navLinks.map((link, i) => {
                  const isActive = pathname === link.href;
                  return (
                    <motion.div
                      key={link.href}
                      initial={{ opacity: 0, x: 40 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.05 + i * 0.07, type: "spring", damping: 25, stiffness: 300 }}
                    >
                      <Link
                        href={link.href}
                        onClick={() => setIsOpen(false)}
                        className={`flex items-center justify-between w-full px-5 py-4 rounded-2xl font-display font-bold text-xl transition-all duration-200 group ${isActive
                            ? "bg-[#C8982B]/10 text-white border border-[#C8982B]/30"
                            : "text-slate-300 hover:text-white hover:bg-white/5"
                          }`}
                      >
                        <span className="flex items-center gap-3">
                          {link.name}
                        </span>
                        <motion.div
                          initial={{ opacity: 0, x: -4 }}
                          animate={{ opacity: isActive ? 1 : 0, x: isActive ? 0 : -4 }}
                          className="w-2 h-2 rounded-full bg-[#C8982B]"
                        />
                      </Link>
                    </motion.div>
                  );
                })}
              </nav>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35 }}
                className="px-5 pb-8 pt-4 border-t border-white/8 space-y-3"
              >
                <a
                  href="tel:+902125555555"
                  className="flex items-center justify-center gap-2.5 w-full py-4 rounded-2xl bg-gradient-to-r from-amber-400 to-amber-600 text-slate-950 font-black text-base shadow-lg shadow-amber-500/25 hover:scale-[1.02] active:scale-[0.98] transition-all"
                >
                  <Phone size={18} />
                  <span>Hemen Sipariş Ver</span>
                </a>
                <Link
                  href="/menu"
                  onClick={() => setIsOpen(false)}
                  className="flex items-center justify-center gap-2 w-full py-3.5 rounded-2xl border border-white/20 text-white hover:border-[#C8982B] hover:bg-[#C8982B]/10 font-bold text-sm transition-all duration-200"
                >
                  <span>Menümüzü İncele</span>
                  <ArrowRight size={15} />
                </Link>
                <p className="text-center text-xs text-slate-600 pt-1">
                  Çalışma Saatleri: 11:00 – 22:00
                </p>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}