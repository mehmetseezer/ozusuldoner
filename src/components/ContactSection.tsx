"use client";

import { useState } from "react";
import { Phone, Mail, MapPin, Clock, Send, MessageCircle } from "lucide-react";

export default function ContactSection() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSent(true);
    setTimeout(() => {
      setIsSent(false);
      setFormState({ name: "", email: "", subject: "", message: "" });
    }, 3000);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormState((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <section id="contact" className="py-24 bg-black relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-[#C8982B]/3 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 bg-[#C8982B]/10 border border-[#C8982B]/20 px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider text-[#FBE291] uppercase mb-4">
            <MapPin size={12} className="text-[#C8982B]" />
            <span>Bize Ulaşın</span>
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white tracking-tight">
            İletişim ve Lokasyon
          </h2>
          <p className="text-slate-400 mt-3">
            Sipariş vermek, rezervasyon yaptırmak veya görüşlerinizi iletmek için bizimle iletişime geçin.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column: Contact Cards & Hours */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Quick Contact Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              <a
                href="tel:+902125555555"
                className="bg-[#0c0c12] border border-[#547962]/15 hover:border-[#C8982B]/30 p-5 rounded-2xl flex flex-col space-y-3 transition-colors shadow-sm"
              >
                <div className="w-10 h-10 rounded-xl bg-[#C8982B]/10 border border-[#C8982B]/10 flex items-center justify-center text-[#FBE291]">
                  <Phone size={18} />
                </div>
                <div>
                  <span className="text-xs text-slate-400 block font-semibold">Sipariş Hattı</span>
                  <span className="font-bold text-white text-sm">+90 212 555 5555</span>
                </div>
              </a>

              <a
                href="https://wa.me/905555555555"
                target="_blank"
                className="bg-[#0c0c12] border border-[#547962]/15 hover:border-emerald-500/30 p-5 rounded-2xl flex flex-col space-y-3 transition-colors shadow-sm"
              >
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/5 flex items-center justify-center text-emerald-500">
                  <MessageCircle size={18} />
                </div>
                <div>
                  <span className="text-xs text-slate-400 block font-semibold">WhatsApp Sipariş</span>
                  <span className="font-bold text-white text-sm">+90 555 555 5555</span>
                </div>
              </a>

            </div>

            {/* Address Card */}
            <div className="bg-[#0c0c12] border border-[#547962]/15 p-6 rounded-2xl space-y-4 shadow-sm">
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 rounded-xl bg-[#C8982B]/10 border border-[#C8982B]/10 flex items-center justify-center text-[#FBE291] shrink-0">
                  <MapPin size={18} />
                </div>
                <div>
                  <h4 className="font-bold text-white text-base">Restoran Adresi</h4>
                  <p className="text-slate-300 text-xs sm:text-sm mt-1 leading-relaxed">
                    Bağlarbaşı Mahallesi, Atatürk Caddesi No:45, Maltepe, İstanbul
                  </p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 rounded-xl bg-[#C8982B]/10 border border-[#C8982B]/10 flex items-center justify-center text-[#FBE291] shrink-0">
                  <Mail size={18} />
                </div>
                <div>
                  <h4 className="font-bold text-white text-base">E-Posta</h4>
                  <p className="text-slate-300 text-xs sm:text-sm mt-1">
                    info@ozusludoner.com
                  </p>
                </div>
              </div>
            </div>

            {/* Working Hours Card */}
            <div className="bg-[#C8982B]/10 border border-[#C8982B]/20 p-6 rounded-2xl shadow-sm">
              <div className="flex items-center space-x-4 mb-4">
                <div className="w-10 h-10 rounded-xl bg-[#C8982B]/10 flex items-center justify-center text-[#FBE291]">
                  <Clock size={18} />
                </div>
                <h4 className="font-display font-extrabold text-white text-lg">Çalışma Saatleri</h4>
              </div>
              <div className="space-y-2 text-sm sm:text-base text-slate-300">
                <div className="flex justify-between">
                  <span>Pazartesi - Cumartesi</span>
                  <span className="font-bold text-white">11:00 - 22:00</span>
                </div>
                <div className="flex justify-between">
                  <span>Pazar</span>
                  <span className="font-bold text-white">12:00 - 22:00</span>
                </div>
                <div className="pt-2 text-xs text-[#FBE291]/70 font-bold border-t border-white/10">
                  * Paket servis saatleri salon çalışma saatleri ile aynıdır.
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Map & Form */}
          <div className="lg:col-span-7 grid grid-cols-1 gap-6">
            
            {/* Embedded Google Maps */}
            <div className="w-full h-72 rounded-3xl overflow-hidden border border-[#547962]/15 relative bg-[#0c0c12] shadow-sm">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3008.9712799343714!2d29.004128576483582!3d41.042318017325514!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14cab7a23a3cb067%3A0x64e622ef50f4a8b7!2zQmXFn2lrdGHFnywgxLBzdGFuYnVs!5e0!3m2!1str!2str!4v1718812345678!5m2!1str!2str"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="opacity-90"
              />
            </div>

            {/* Contact Form */}
            <div className="bg-[#0c0c12] border border-[#547962]/15 p-6 sm:p-8 rounded-3xl shadow-sm">
              <h4 className="font-display font-extrabold text-white text-lg mb-4">Geri Bildirim Formu</h4>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    name="name"
                    required
                    placeholder="Adınız Soyadınız"
                    value={formState.name}
                    onChange={handleChange}
                    className="w-full bg-white/5 border border-white/10 text-white placeholder:text-slate-600 px-4 py-2.5 rounded-xl focus:outline-none focus:border-[#547962]/55 focus:ring-1 focus:ring-[#547962]/30 transition-all text-sm font-medium"
                  />
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="E-Posta Adresiniz"
                    value={formState.email}
                    onChange={handleChange}
                    className="w-full bg-white/5 border border-white/10 text-white placeholder:text-slate-600 px-4 py-2.5 rounded-xl focus:outline-none focus:border-[#547962]/55 focus:ring-1 focus:ring-[#547962]/30 transition-all text-sm font-medium"
                  />
                </div>
                <input
                  type="text"
                  name="subject"
                  required
                  placeholder="Konu Başlığı"
                  value={formState.subject}
                  onChange={handleChange}
                  className="w-full bg-white/5 border border-white/10 text-white placeholder:text-slate-600 px-4 py-2.5 rounded-xl focus:outline-none focus:border-[#547962]/55 focus:ring-1 focus:ring-[#547962]/30 transition-all text-sm font-medium"
                />
                <textarea
                  name="message"
                  required
                  rows={4}
                  placeholder="Mesajınız..."
                  value={formState.message}
                  onChange={handleChange}
                  className="w-full bg-white/5 border border-white/10 text-white placeholder:text-slate-600 px-4 py-2.5 rounded-xl focus:outline-none focus:border-[#547962]/55 focus:ring-1 focus:ring-[#547962]/30 transition-all text-sm font-medium resize-none"
                />
                <button
                  type="submit"
                  disabled={isSent}
                  className="w-full bg-gradient-to-r from-[#FBE291] to-[#C8982B] hover:from-[#fff0c7] hover:to-[#dfae3c] text-black font-bold py-3 rounded-xl transition-all duration-300 shadow-lg shadow-amber-500/10 flex items-center justify-center space-x-2"
                >
                  <Send size={16} />
                  <span>{isSent ? "Mesajınız Gönderildi!" : "Mesaj Gönder"}</span>
                </button>
              </form>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
