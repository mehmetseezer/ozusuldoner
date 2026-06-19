"use client";

import { motion } from "framer-motion";

interface FoodIllustrationProps {
  id: string;
  name: string;
}

export default function FoodIllustration({ id, name }: FoodIllustrationProps) {
  // Common container with dark background and glow
  const renderIllustration = () => {
    switch (id) {
      case "tavuk-box":
        return (
          <svg className="w-full h-full" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="box-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#fff8e7" />
                <stop offset="100%" stopColor="#dfae3c" />
              </linearGradient>
              <linearGradient id="fry-grad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#FBE291" />
                <stop offset="100%" stopColor="#dfae3c" />
              </linearGradient>
              <linearGradient id="meat-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#e5ba73" />
                <stop offset="100%" stopColor="#8d5b24" />
              </linearGradient>
            </defs>
            {/* Background Glow */}
            <circle cx="100" cy="100" r="80" fill="url(#box-grad)" opacity="0.05" />
            
            {/* Crispy French Fries Sticking Out */}
            <motion.path 
              initial={{ y: 5 }} animate={{ y: 0 }} transition={{ repeat: Infinity, repeatType: "mirror", duration: 2 }}
              d="M75 50 h8 v35 h-8 z M88 45 h6 v40 h-6 z M98 48 h7 v35 h-7 z M108 43 h8 v42 h-8 z M120 52 h6 v33 h-6 z" 
              fill="url(#fry-grad)" 
            />

            {/* Sliced Chicken Meat */}
            <motion.path 
              initial={{ y: 3 }} animate={{ y: 0 }} transition={{ repeat: Infinity, repeatType: "mirror", duration: 1.8, delay: 0.2 }}
              d="M70 70 q15-20 30-10 t25-5 t10 15 h-65 z" 
              fill="url(#meat-grad)" 
            />

            {/* Cardboard Box front */}
            <path d="M60 85 l15 65 h50 l15-65 z" fill="url(#box-grad)" stroke="#C8982B" strokeWidth="2" />
            <path d="M60 85 l40 25 l40-25" fill="none" stroke="#dfae3c" strokeWidth="2" />

            {/* Specialty white sauce drizzle */}
            <motion.path 
              initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.5 }}
              d="M 75 75 q 15 -10 25 15 t 20 -15" 
              fill="none" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" opacity="0.9" 
            />

            {/* Steam animation */}
            <motion.path 
              animate={{ y: [-5, -15], opacity: [0, 0.7, 0] }}
              transition={{ repeat: Infinity, duration: 2.5, ease: "easeOut" }}
              d="M90 35 q-5-8 0-15 M110 32 q5-8 0-15" 
              fill="none" stroke="#FBE291" strokeWidth="1.5" strokeLinecap="round"
            />
          </svg>
        );

      case "okyanus-ferahligi":
        return (
          <svg className="w-full h-full" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="blue-lagoon" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#38bdf8" />
                <stop offset="50%" stopColor="#0284c7" />
                <stop offset="100%" stopColor="#0369a1" />
              </linearGradient>
              <linearGradient id="lime-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#a3e635" />
                <stop offset="100%" stopColor="#65a30d" />
              </linearGradient>
            </defs>
            {/* Ambient Background Glow */}
            <circle cx="100" cy="100" r="75" fill="url(#blue-lagoon)" opacity="0.08" />

            {/* Blue Lagoon Liquid */}
            <path d="M70 60 L85 140 H115 L130 60 Z" fill="url(#blue-lagoon)" opacity="0.85" />

            {/* Glass Shape Outline */}
            <path d="M68 55 L85 145 H115 L132 55 Z" fill="none" stroke="#ffffff" strokeWidth="2" opacity="0.4" />
            <path d="M100 145 V175 M80 175 H120" fill="none" stroke="#ffffff" strokeWidth="3" opacity="0.5" />

            {/* Floating Ice cubes */}
            <rect x="85" y="80" width="14" height="14" rx="3" fill="#ffffff" opacity="0.3" transform="rotate(15 85 80)" />
            <rect x="100" y="105" width="14" height="14" rx="3" fill="#ffffff" opacity="0.3" transform="rotate(-10 100 105)" />

            {/* Bubbles */}
            <motion.circle animate={{ y: [0, -40], opacity: [0, 0.8, 0] }} transition={{ repeat: Infinity, duration: 2.2 }} cx="92" cy="120" r="2.5" fill="#ffffff" />
            <motion.circle animate={{ y: [0, -50], opacity: [0, 0.8, 0] }} transition={{ repeat: Infinity, duration: 2.8, delay: 0.5 }} cx="105" cy="130" r="3.5" fill="#ffffff" />
            <motion.circle animate={{ y: [0, -35], opacity: [0, 0.8, 0] }} transition={{ repeat: Infinity, duration: 1.9, delay: 1 }} cx="98" cy="115" r="2" fill="#ffffff" />

            {/* Lemon wedge on rim */}
            <circle cx="68" cy="55" r="16" fill="url(#lime-grad)" />
            <circle cx="68" cy="55" r="13" fill="#ecfccb" />
            <path d="M68 55 L54 50 M68 55 L68 39 M68 55 L78 43 M68 55 L60 67" stroke="url(#lime-grad)" strokeWidth="1.5" />

            {/* Green mint leaf */}
            <path d="M125 50 C135 40 145 48 135 55 C125 62 120 55 125 50 Z" fill="#22c55e" />
          </svg>
        );

      case "jelly-senligi":
        return (
          <svg className="w-full h-full" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="jelly-grad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#f43f5e" />
                <stop offset="100%" stopColor="#be123c" />
              </linearGradient>
              <linearGradient id="cream-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="100%" stopColor="#f1f5f9" />
              </linearGradient>
            </defs>
            {/* Background Glow */}
            <circle cx="100" cy="100" r="75" fill="url(#jelly-grad)" opacity="0.08" />

            {/* Jelly Pudding Base */}
            <motion.path 
              whileHover={{ scaleY: 0.95 }}
              d="M70 140 C65 140 60 135 65 105 L72 70 H128 L135 105 C140 135 135 140 130 140 Z" 
              fill="url(#jelly-grad)" 
            />

            {/* Glossy Highlights on Jelly */}
            <path d="M78 80 C74 90 73 110 77 125" stroke="#ffffff" strokeWidth="3.5" strokeLinecap="round" opacity="0.45" />

            {/* Whipped Cream Top */}
            <path d="M70 70 C70 58 85 55 90 62 C95 52 110 55 110 65 C115 50 130 62 130 70 Z" fill="url(#cream-grad)" />

            {/* Cherry on top */}
            <motion.circle 
              animate={{ y: [0, -2, 0] }} transition={{ repeat: Infinity, duration: 1.5 }}
              cx="100" cy="48" r="9" fill="#9f1239" 
            />
            <path d="M100 45 Q105 32 118 30" fill="none" stroke="#4c0519" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        );

      case "meyve-eglencesi":
        return (
          <svg className="w-full h-full" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="plate-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#1e293b" />
                <stop offset="100%" stopColor="#0f172a" />
              </linearGradient>
            </defs>
            {/* Elegant slate plate */}
            <ellipse cx="100" cy="115" rx="72" ry="42" fill="url(#plate-grad)" stroke="#334155" strokeWidth="2.5" />
            <ellipse cx="100" cy="115" rx="60" ry="32" fill="#020617" opacity="0.5" />

            {/* Orange Slice */}
            <path d="M60 110 C50 95 70 85 80 100 Z" fill="#f97316" stroke="#fff" strokeWidth="1" />
            
            {/* Kiwi Slice */}
            <circle cx="105" cy="100" r="14" fill="#84cc16" stroke="#fff" strokeWidth="1.5" />
            <circle cx="105" cy="100" r="6" fill="#ecfccb" />
            <circle cx="105" cy="100" r="10" stroke="#3f6212" strokeWidth="1.5" strokeDasharray="3 3" />

            {/* Strawberry */}
            <path d="M130 115 C130 100 150 105 140 125 C130 130 125 125 130 115 Z" fill="#ef4444" />
            <path d="M130 108 L133 112 M138 107 L137 112" stroke="#22c55e" strokeWidth="1.5" strokeLinecap="round" />
            <circle cx="134" cy="118" r="0.75" fill="#fef08a" />
            <circle cx="138" cy="122" r="0.75" fill="#fef08a" />

            {/* Grapes */}
            <circle cx="85" cy="115" r="7" fill="#8b5cf6" />
            <circle cx="94" cy="118" r="7" fill="#7c3aed" />
            <circle cx="89" cy="124" r="7" fill="#6d28d9" />
          </svg>
        );

      case "meyve-havuzu":
        return (
          <svg className="w-full h-full" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="cream-base" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#fffbeb" />
                <stop offset="100%" stopColor="#fef3c7" />
              </linearGradient>
            </defs>
            {/* Background Glow */}
            <circle cx="100" cy="100" r="75" fill="#fef3c7" opacity="0.08" />

            {/* Bowl shape */}
            <path d="M50 80 Q100 200 150 80 Z" fill="url(#cream-base)" stroke="#f59e0b" strokeWidth="2.5" />
            <ellipse cx="100" cy="80" rx="50" ry="12" fill="#fffbeb" stroke="#f59e0b" strokeWidth="2.5" />

            {/* Floating Fruit Chunks */}
            <motion.path 
              animate={{ y: [0, -3, 0] }} transition={{ repeat: Infinity, duration: 2 }}
              d="M75 75 h12 v12 h-12 z" fill="#ef4444" rx="2" 
            />
            <motion.path 
              animate={{ y: [0, -2, 0] }} transition={{ repeat: Infinity, duration: 2.2, delay: 0.3 }}
              d="M110 72 h14 v10 h-14 z" fill="#eab308" rx="2" 
            />
            <motion.circle 
              animate={{ y: [0, -4, 0] }} transition={{ repeat: Infinity, duration: 1.8, delay: 0.6 }}
              cx="95" cy="78" r="7" fill="#84cc16" 
            />

            {/* Wave ripples */}
            <path d="M 60 85 Q 80 88 100 85 T 140 85" stroke="#f59e0b" strokeWidth="1.5" fill="none" opacity="0.4" />
          </svg>
        );

      case "gazli-icecekler":
        return (
          <svg className="w-full h-full" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="cola-can" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#ef4444" />
                <stop offset="45%" stopColor="#b91c1c" />
                <stop offset="70%" stopColor="#ef4444" />
                <stop offset="100%" stopColor="#991b1b" />
              </linearGradient>
            </defs>
            <circle cx="100" cy="100" r="75" fill="#ef4444" opacity="0.08" />

            {/* Can Body */}
            <rect x="75" y="60" width="50" height="95" rx="8" fill="url(#cola-can)" stroke="#b91c1c" strokeWidth="1.5" />
            
            {/* Top and Bottom Silver Rim */}
            <rect x="78" y="54" width="44" height="6" rx="2" fill="#cbd5e1" stroke="#94a3b8" strokeWidth="1" />
            <rect x="78" y="155" width="44" height="6" rx="2" fill="#cbd5e1" stroke="#94a3b8" strokeWidth="1" />

            {/* Can Tab */}
            <path d="M96 52 H104 V54 H96 Z" fill="#94a3b8" />

            {/* Abstract dynamic stripes on the label */}
            <path d="M76 90 q15 15 30-10 t20 15 v12 q-15-15-30 10 t-20-15 Z" fill="#ffffff" opacity="0.25" />

            {/* Drops of condensation */}
            <circle cx="85" cy="85" r="1.5" fill="#ffffff" opacity="0.6" />
            <circle cx="115" cy="110" r="2" fill="#ffffff" opacity="0.6" />
            <circle cx="90" cy="130" r="1.5" fill="#ffffff" opacity="0.6" />
          </svg>
        );

      case "ice-tea":
        return (
          <svg className="w-full h-full" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="tea-grad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#f59e0b" />
                <stop offset="100%" stopColor="#b45309" />
              </linearGradient>
            </defs>
            <circle cx="100" cy="100" r="75" fill="#f59e0b" opacity="0.08" />

            {/* Tea Liquid */}
            <path d="M78 65 L86 150 H114 L122 65 Z" fill="url(#tea-grad)" opacity="0.9" />

            {/* Glass Outline */}
            <path d="M75 58 L85 153 H115 L125 58 Z" fill="none" stroke="#ffffff" strokeWidth="2.5" opacity="0.35" />

            {/* Straw */}
            <line x1="90" y1="42" x2="110" y2="135" stroke="#ef4444" strokeWidth="4" strokeLinecap="round" opacity="0.8" />

            {/* Lemon slice inside glass */}
            <circle cx="98" cy="95" r="16" fill="#facc15" opacity="0.85" />
            <circle cx="98" cy="95" r="13" fill="#fef08a" opacity="0.8" />
            <line x1="98" y1="79" x2="98" y2="111" stroke="#facc15" strokeWidth="1" />
            <line x1="82" y1="95" x2="114" y2="95" stroke="#facc15" strokeWidth="1" />
          </svg>
        );

      case "salgam":
        return (
          <svg className="w-full h-full" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="salgam-grad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#701a75" />
                <stop offset="100%" stopColor="#4a044e" />
              </linearGradient>
            </defs>
            <circle cx="100" cy="100" r="75" fill="#701a75" opacity="0.08" />

            {/* Şalgam Liquid */}
            <path d="M78 65 L86 150 H114 L122 65 Z" fill="url(#salgam-grad)" opacity="0.95" />

            {/* Glass Outline */}
            <path d="M75 58 L85 153 H115 L125 58 Z" fill="none" stroke="#ffffff" strokeWidth="2.5" opacity="0.35" />

            {/* Turnip/Carrot Stick */}
            <motion.rect 
              animate={{ y: [0, -4, 0] }} transition={{ repeat: Infinity, duration: 2.5 }}
              x="92" y="50" width="10" height="75" rx="2" fill="#4c0519" stroke="#701a75" strokeWidth="1" 
            />
          </svg>
        );

      case "meyve-suyu":
        return (
          <svg className="w-full h-full" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="juice-grad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#fb923c" />
                <stop offset="100%" stopColor="#ea580c" />
              </linearGradient>
            </defs>
            <circle cx="100" cy="100" r="75" fill="#fb923c" opacity="0.08" />

            {/* Juice Liquid */}
            <path d="M78 65 L86 150 H114 L122 65 Z" fill="url(#juice-grad)" opacity="0.9" />

            {/* Glass Outline */}
            <path d="M75 58 L85 153 H115 L125 58 Z" fill="none" stroke="#ffffff" strokeWidth="2.5" opacity="0.35" />

            {/* Orange Wedge on Rim */}
            <circle cx="122" cy="58" r="15" fill="#fb923c" />
            <circle cx="122" cy="58" r="12" fill="#ffedd5" />
            <line x1="122" y1="43" x2="122" y2="73" stroke="#fb923c" strokeWidth="1" />
            <line x1="107" y1="58" x2="137" y2="58" stroke="#fb923c" strokeWidth="1" />
          </svg>
        );

      case "su":
        return (
          <svg className="w-full h-full" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="water-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#e0f2fe" />
                <stop offset="50%" stopColor="#bae6fd" />
                <stop offset="100%" stopColor="#7dd3fc" />
              </linearGradient>
            </defs>
            <circle cx="100" cy="100" r="75" fill="#bae6fd" opacity="0.08" />

            {/* Bottle Shape */}
            <rect x="80" y="65" width="40" height="90" rx="6" fill="url(#water-grad)" stroke="#7dd3fc" strokeWidth="1.5" opacity="0.85" />
            <rect x="88" y="47" width="24" height="18" rx="2" fill="url(#water-grad)" stroke="#7dd3fc" strokeWidth="1" opacity="0.85" />
            
            {/* Blue Cap */}
            <rect x="86" y="40" width="28" height="8" rx="1.5" fill="#0284c7" />

            {/* Rippling Waves */}
            <path d="M 80 110 Q 90 113 100 110 T 120 110" stroke="#0284c7" strokeWidth="1" fill="none" opacity="0.3" />
            <path d="M 80 130 Q 90 133 100 130 T 120 130" stroke="#0284c7" strokeWidth="1" fill="none" opacity="0.3" />
          </svg>
        );

      case "soda":
        return (
          <svg className="w-full h-full" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="green-bottle" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#15803d" />
                <stop offset="45%" stopColor="#166534" />
                <stop offset="75%" stopColor="#15803d" />
                <stop offset="100%" stopColor="#14532d" />
              </linearGradient>
            </defs>
            <circle cx="100" cy="100" r="75" fill="#15803d" opacity="0.08" />

            {/* Green Bottle Body */}
            <rect x="82" y="70" width="36" height="85" rx="5" fill="url(#green-bottle)" stroke="#166534" strokeWidth="1.5" />
            <path d="M89 70 L93 45 H107 L111 70 Z" fill="url(#green-bottle)" stroke="#166534" strokeWidth="1.5" />

            {/* Gold Crown Cap */}
            <rect x="91" y="38" width="18" height="7" rx="1.5" fill="#eab308" />

            {/* Rising Bubbles */}
            <motion.circle animate={{ y: [0, -35], opacity: [0, 0.9, 0] }} transition={{ repeat: Infinity, duration: 1.8 }} cx="95" cy="115" r="1.5" fill="#ffffff" />
            <motion.circle animate={{ y: [0, -45], opacity: [0, 0.9, 0] }} transition={{ repeat: Infinity, duration: 2.2, delay: 0.4 }} cx="103" cy="125" r="2" fill="#ffffff" />
            <motion.circle animate={{ y: [0, -30], opacity: [0, 0.9, 0] }} transition={{ repeat: Infinity, duration: 1.5, delay: 0.8 }} cx="99" cy="105" r="1" fill="#ffffff" />
          </svg>
        );

      default:
        return (
          <div className="w-full h-full flex items-center justify-center bg-white/5">
            <span className="text-white text-xs">{name}</span>
          </div>
        );
    }
  };

  return (
    <div className="relative w-full h-full min-h-[224px] bg-[#09090e] flex items-center justify-center overflow-hidden border-b border-white/5">
      {/* Visual illustration */}
      <div className="w-44 h-44 flex items-center justify-center p-2">
        {renderIllustration()}
      </div>

      {/* Decorative Grid Mesh Overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(rgba(251,226,145,0.02)_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none" />
    </div>
  );
}
