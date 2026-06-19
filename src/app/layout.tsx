import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Outfit, Dancing_Script } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

const outfit = Outfit({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

const dancingScript = Dancing_Script({
  variable: "--font-pen",
  subsets: ["latin"],
  weight: ["600", "700"],
});

export const metadata: Metadata = {
  title: "Öz Usul Döner | Alman Usulü Gerçek Yaprak Döner Lezzeti",
  description: "Öz Usul Döner'in özel reçeteli Alman usulü sosları, taze malzemeleri ve %100 steak yaprak etiyle hazırlanan benzersiz döner lezzetlerini keşfedin. Hemen online menümüzü inceleyin ve lezzete ortak olun!",
  keywords: "öz usul döner, alman usulü döner, yaprak döner, steak döner, tavuk döner, döner sosu, lezzetli döner, döner menü",
  authors: [{ name: "Öz Usul Döner" }],
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1.0,
  themeColor: "#0a0a0f",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="tr"
      className={`${plusJakartaSans.variable} ${outfit.variable} ${dancingScript.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans bg-black selection:bg-amber-500 selection:text-black">
        {children}
      </body>
    </html>
  );
}

