"use client";

import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-black border-t border-white/10 py-12 relative overflow-hidden">
      {/* Grain overlay */}
      <div className="absolute inset-0 opacity-[0.02] bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iMzAwIj48ZmlsdGVyIGlkPSJub2lzZSI+PGZlVHVyYnVsZW5jZSB0eXBlPSJmcmFjdGFsTm9pc2UiIGJhc2VGcmVxdWVuY3k9IjAuNjUiIG51bU9jdGF2ZXM9IjMiIHN0aXRjaFRpbGVzPSJzdGl0Y2giLz48L2ZpbHRlcj48cmVjdCB3aWR0aD0iMzAwIiBoZWlnaHQ9IjMwMCIgZmlsdGVyPSJ1cmwoI25vaXNlKSIgb3BhY2l0eT0iMSIvPjwvc3ZnPg==')] pointer-events-none" />
      {/* Gold glow bottom */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[500px] h-[150px] rounded-full bg-[#C8982B]/2 blur-[100px] pointer-events-none" />
      {/* Top gold line divider */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C8982B]/20 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col items-center justify-center">
        {/* Large Centered Logo */}
        <Link href="/" className="flex items-center justify-center group mb-8">
          <Image
            src="/logo.png"
            alt="Öz Usul Döner Logo"
            height={240}
            width={780}
            className="h-32 md:h-40 w-auto object-contain opacity-95 group-hover:opacity-100 transition-opacity"
            priority
          />
        </Link>

        {/* Minimal Copyright Row */}
        <div className="w-full max-w-lg border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-6 text-xs text-slate-500 text-center font-medium">
          <span>© 2026 Öz Usul Döner. Tüm Hakları Saklıdır.</span>
          <span className="hidden sm:inline text-white/10">|</span>
          <span>
            Designed by{" "}
            <a
              href="https://www.sezkon.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#C8982B] hover:text-[#FBE291] transition-colors font-bold"
            >
              Sezkon
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
