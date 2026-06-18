"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import { MessageCircle, ArrowRight, TrendingUp, Users, ShoppingBag, Star, BarChart3 } from "lucide-react";
import "swiper/css";
import "swiper/css/pagination";

const slides = [
  {
    badge: "Solusi Digital Bisnis",
    headlinePlain: "Services Pembuatan",
    headlineAccent: "Website",
    headlinePlain2: "dan AI Sales",
    image: "/hero-1-removebg-preview.png",
    imagePosition: "object-center",
    cta: "Konsultasi sekarang",
    stats: [
      { label: "Rate Penjualan", value: "Efisien", icon: ShoppingBag },
      { label: "User / Visitor", value: "Meningkat", icon: Users },
    ],
    chat: "Bantu naikin Rate Penjualan pada BisnisMu secara efisien.",
  },
  {
    badge: "Untuk Bisnis & Eksportir",
    headlinePlain: "AI Sales otomatis,",
    headlineAccent: "closing nonstop",
    headlinePlain2: "24 jam.",
    image: "/hero-person-removebg-preview.png",
    imagePosition: "object-center",
    cta: "Lihat Solusi AI",
    stats: [
      { label: "Ekspor Bulan Ini", value: "10+ Kontainer", icon: TrendingUp },
      { label: "Klien Aktif", value: "2.500+", icon: Users },
    ],
    chat: "Halo! Saya butuh AI yang bisa balas WA otomatis 24 jam 🚀",
  },
  {
    badge: "Untuk Korporat & Enterprise",
    headlinePlain: "Branding digital",
    headlineAccent: "premium & elegan",
    headlinePlain2: "untuk bisnis Anda.",
    image: "/hero-3-removebg-preview.png",
    imagePosition: "object-top",
    cta: "Konsultasi Gratis",
    stats: [
      { label: "SEO Score", value: "100 / 100", icon: BarChart3 },
      { label: "Kepuasan Klien", value: "★ 4.9 / 5", icon: Star },
    ],
    chat: "Kami butuh website korporat yang elegan dan profesional ✨",
  },
];


export function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);

  return (
    <section className="relative overflow-hidden bg-[#FFFFFF]">

      {/* HERO SWIPER */}
      {!mounted ? (
        <div className="w-full relative overflow-hidden">
          <div className="w-full grid grid-cols-1 lg:grid-cols-12 items-center px-5 lg:px-16 xl:px-24 pt-24 sm:pt-28 lg:pt-32 pb-16 sm:pb-20 max-w-[1440px] mx-auto gap-8 lg:gap-12">
            <div className="lg:col-span-7 flex flex-col justify-center text-center lg:text-left">
              <div>
                <div className="inline-flex items-center gap-2.5 border border-blue-200/70 rounded-full px-4 py-2 mb-6 bg-blue-50/70">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB] block shrink-0" />
                  <span className="text-[11px] font-bold text-[#2563EB] tracking-[0.15em] uppercase">
                    {slides[0].badge}
                  </span>
                </div>
                <h1 className="text-3xl sm:text-4xl md:text-6xl xl:text-[4.5rem] font-extrabold text-[#000000] tracking-tight leading-[1.1] mb-5 sm:mb-8">
                  <span className="block">{slides[0].headlinePlain}</span>
                  <span className="block font-serif italic font-semibold text-[#2563EB]">
                    {slides[0].headlineAccent}
                  </span>
                  <span className="block">{slides[0].headlinePlain2}</span>
                </h1>
                <div className="flex flex-wrap justify-center lg:justify-start items-center gap-2 mb-7">
                  <p className="text-base sm:text-lg font-medium text-gray-600">
                    Untuk bantu naikin Rate Penjualan pada BisnisMu secara efisien
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row justify-center lg:justify-start items-center gap-3">
                  <a href="#paket" className="w-full sm:w-auto inline-flex justify-center items-center gap-2 px-7 py-3.5 bg-[#2563EB] text-white rounded-full font-bold hover:bg-[#1d4ed8] transition-all duration-300 group text-sm">
                    {slides[0].cta}
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </a>
                  <a href="https://wa.me/6281234567890" target="_blank" className="w-full sm:w-auto inline-flex justify-center items-center gap-2 px-7 py-3.5 bg-white text-[#000000] border border-gray-200 rounded-full font-bold hover:border-gray-300 hover:bg-gray-50 transition-all duration-300 text-sm">
                    <svg viewBox="0 0 24 24" className="w-5 h-5 fill-[#25D366]" xmlns="http://www.w3.org/2000/svg">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.888-.788-1.489-1.761-1.663-2.06-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                    </svg>
                    Hubungi Kami
                  </a>
                </div>
              </div>
            </div>
            <div className="lg:col-span-5 relative hidden sm:flex items-center justify-center w-full mt-4 lg:mt-0 order-1 lg:order-2">
              <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[160px] h-[160px] lg:w-[400px] lg:h-[400px] bg-blue-100/30 rounded-[60%_40%_50%_50%/50%_60%_40%_50%] blur-3xl pointer-events-none" />
              <div className="relative z-10 w-full max-w-[160px] sm:max-w-md mx-auto flex items-center justify-center">
                <Image src={slides[0].image} alt={`LuqLabs slide 1`} width={500} height={500} className={`w-full h-auto ${slides[0].imagePosition} object-contain drop-shadow-[0_20px_30px_rgba(0,0,0,0.08)]`} priority />
              </div>
              {/* Floating cards — only on sm+ */}
              <div className="absolute top-8 right-2 lg:right-8 bg-white rounded-2xl border border-gray-100 shadow-[0_6px_24px_rgba(0,0,0,0.04)] px-4 py-3.5 z-20 min-w-[148px] hidden sm:block">
                <p className="text-[9px] text-gray-700 font-bold uppercase tracking-widest mb-1">{slides[0].stats[0].label}</p>
                <p className="text-lg font-extrabold text-[#000000]">{slides[0].stats[0].value}</p>
                <div className="flex items-center gap-1 mt-1">
                  <TrendingUp className="w-3 h-3 text-emerald-500" />
                  <span className="text-[9px] text-emerald-600 font-semibold">+12% bulan ini</span>
                </div>
              </div>
              <div className="absolute bottom-16 left-0 lg:left-2 bg-white rounded-2xl border border-gray-100 shadow-[0_6px_24px_rgba(0,0,0,0.04)] px-4 py-3.5 z-20 min-w-[148px]">
                <p className="text-[9px] text-gray-700 font-bold uppercase tracking-widest mb-1">{slides[0].stats[1].label}</p>
                <p className="text-lg font-extrabold text-[#000000]">{slides[0].stats[1].value}</p>
                <div className="flex items-center gap-1 mt-1">
                  <Users className="w-3 h-3 text-[#2563EB]" />
                  <span className="text-[9px] text-[#2563EB] font-semibold">Aktif Sekarang</span>
                </div>
              </div>
              <div className="absolute bottom-36 right-0 lg:right-2 bg-[#2563EB] text-white rounded-2xl rounded-br-sm px-4 py-3 z-20 shadow-[0_10px_30px_rgba(37,99,235,0.2)] max-w-[160px]">
                <p className="text-[11px] font-medium leading-snug">{slides[0].chat}</p>
                <p className="text-[9px] text-white/70 mt-1.5 text-right">Baru saja ✓✓</p>
              </div>
            </div>
          </div>
        </div>
      ) : (
      <Swiper
        modules={[Autoplay, Pagination]}
        autoplay={{ delay: 5500, disableOnInteraction: false }}
        pagination={{ clickable: true, el: ".hero-pagination" }}
        onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
        loop
        className="w-full relative"
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index}>
            <div className="w-full grid grid-cols-1 lg:grid-cols-12 items-center px-5 lg:px-16 xl:px-24 pt-24 sm:pt-28 lg:pt-32 pb-16 sm:pb-20 max-w-[1440px] mx-auto gap-8 lg:gap-12">

              {/* LEFT */}
              <div className="lg:col-span-7 flex flex-col justify-center text-center lg:text-left order-2 lg:order-1">
                <motion.div
                  key={`content-${index}`}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                >
                  {/* Badge */}
                  <div className="inline-flex items-center gap-2 sm:gap-2.5 border border-blue-200/70 rounded-full px-3 py-1.5 sm:px-4 sm:py-2 mb-4 sm:mb-6 bg-blue-50/70">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB] block shrink-0" />
                    <span className="text-[9px] sm:text-[11px] font-bold text-[#2563EB] tracking-[0.15em] uppercase">
                      {slide.badge}
                    </span>
                  </div>

                  {/* Headline */}
                  <h1 className="text-2xl leading-snug sm:text-4xl md:text-6xl xl:text-[4.5rem] font-extrabold text-[#000000] tracking-tight sm:leading-[1.1] mb-3 sm:mb-8">
                    <span className="block">{slide.headlinePlain}</span>
                    <span className="block font-serif italic font-semibold text-[#2563EB]">
                      {slide.headlineAccent}
                    </span>
                    <span className="block">{slide.headlinePlain2}</span>
                  </h1>

                  {/* Description */}
                  <div className="flex flex-wrap justify-center lg:justify-start items-center gap-2 mb-5 sm:mb-7">
                    {index === 0 ? (
                      <p className="text-[13px] sm:text-lg font-medium text-gray-600">
                        Untuk bantu naikin Rate Penjualan pada BisnisMu secara efisien
                      </p>
                    ) : (
                      <div className="flex flex-wrap justify-center lg:justify-start items-center gap-2">
                        <span className="text-[10px] sm:text-xs font-semibold text-gray-700 uppercase tracking-widest">Mulai dari</span>
                        <span className="text-base sm:text-xl font-extrabold text-[#000000]">Rp1.500.000</span>
                        <span className="bg-[#2563EB] text-white text-[9px] sm:text-[10px] font-bold px-2 py-1 sm:px-2.5 sm:py-1.5 rounded-full uppercase tracking-wider">
                          Konsultasi Gratis
                        </span>
                      </div>
                    )}
                  </div>

                  {/* CTAs */}
                  <div className="flex flex-col sm:flex-row justify-center lg:justify-start items-center gap-2.5 sm:gap-3">
                    <a
                      href="#paket"
                      className="w-full sm:w-auto inline-flex justify-center items-center gap-2 px-4 sm:px-7 py-2.5 sm:py-3.5 bg-[#2563EB] text-white rounded-full font-bold hover:bg-[#1d4ed8] transition-all duration-300 group text-xs sm:text-sm"
                    >
                      {slide.cta}
                      <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 group-hover:translate-x-1 transition-transform" />
                    </a>
                    <a
                      href="https://wa.me/6281234567890"
                      target="_blank"
                      className="w-full sm:w-auto inline-flex justify-center items-center gap-2 px-4 sm:px-7 py-2.5 sm:py-3.5 bg-white text-[#000000] border border-gray-200 rounded-full font-bold hover:border-gray-300 hover:bg-gray-50 transition-all duration-300 text-xs sm:text-sm"
                    >
                      <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 sm:w-5 sm:h-5 fill-[#25D366]" xmlns="http://www.w3.org/2000/svg">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.888-.788-1.489-1.761-1.663-2.06-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                      </svg>
                      Hubungi Kami
                    </a>
                  </div>
                </motion.div>
              </div>

              {/* RIGHT: image + floating cards */}
              <div className="lg:col-span-5 relative hidden sm:flex items-center justify-center w-full mt-4 lg:mt-0 order-1 lg:order-2">
                {/* Organic blob background */}
                <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[160px] h-[160px] lg:w-[400px] lg:h-[400px] bg-blue-100/30 rounded-[60%_40%_50%_50%/50%_60%_40%_50%] blur-3xl pointer-events-none" />
                <div className="absolute left-4 bottom-8 w-20 h-20 sm:w-32 sm:h-32 bg-blue-50/40 rounded-full blur-2xl pointer-events-none" />

                {/* Hero Image */}
                <motion.div
                  key={`img-${index}`}
                  initial={{ opacity: 0, scale: 0.97, y: 8 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  className="relative z-10 w-full max-w-[160px] sm:max-w-md mx-auto flex items-center justify-center"
                >
                  <Image
                    src={slide.image}
                    alt={`LuqLabs slide ${index + 1}`}
                    width={500}
                    height={500}
                    className={`w-full h-auto ${slide.imagePosition} object-contain drop-shadow-[0_20px_30px_rgba(0,0,0,0.08)]`}
                    priority={index === 0}
                  />
                </motion.div>

                {/* Floating Card 1 */}
                <motion.div
                  key={`c1-${index}`}
                  initial={{ opacity: 0, y: -14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.45, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute top-8 right-2 lg:right-8 bg-white rounded-2xl border border-gray-100 shadow-[0_6px_24px_rgba(0,0,0,0.04)] px-3 py-2.5 z-20 min-w-[120px] hidden sm:block"
                >
                  <p className="text-[8px] text-gray-700 font-bold uppercase tracking-widest mb-0.5">{slide.stats[0].label}</p>
                  <p className="text-sm font-extrabold text-[#000000]">{slide.stats[0].value}</p>
                  <div className="flex items-center gap-1 mt-0.5">
                    <TrendingUp className="w-2.5 h-2.5 text-emerald-500" />
                    <span className="text-[8px] text-emerald-600 font-semibold">+12%</span>
                  </div>
                </motion.div>

                {/* Floating Card 2 */}
                <motion.div
                  key={`c2-${index}`}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute bottom-16 left-0 lg:left-2 bg-white rounded-2xl border border-gray-100 shadow-[0_6px_24px_rgba(0,0,0,0.04)] px-3 py-2.5 z-20 min-w-[120px] hidden sm:block"
                >
                  <p className="text-[8px] text-gray-700 font-bold uppercase tracking-widest mb-0.5">{slide.stats[1].label}</p>
                  <p className="text-sm font-extrabold text-[#000000]">{slide.stats[1].value}</p>
                  <div className="flex items-center gap-1 mt-0.5">
                    <Users className="w-2.5 h-2.5 text-[#2563EB]" />
                    <span className="text-[8px] text-[#2563EB] font-semibold">Aktif</span>
                  </div>
                </motion.div>

                {/* Chat Bubble */}
                <motion.div
                  key={`chat-${index}`}
                  initial={{ opacity: 0, x: 14 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.75, duration: 0.6 }}
                  className="absolute bottom-36 right-0 lg:right-2 bg-[#2563EB] text-white rounded-2xl rounded-br-sm px-3 py-2 z-20 shadow-[0_10px_30px_rgba(37,99,235,0.2)] max-w-[140px] hidden sm:block"
                >
                  <p className="text-[10px] font-medium leading-snug">{slide.chat}</p>
                  <p className="text-[8px] text-white/70 mt-1 text-right">Baru saja ✓✓</p>
                </motion.div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
      )}

      {/* Pagination dots & counter */}
      <div className="flex items-center justify-center lg:justify-start gap-6 px-5 lg:px-16 xl:px-24 pb-10 relative z-20">
        <div className="hero-pagination !static !w-auto flex items-center gap-2 [&_.swiper-pagination-bullet]:w-2.5 [&_.swiper-pagination-bullet]:h-2.5 [&_.swiper-pagination-bullet]:rounded-full [&_.swiper-pagination-bullet]:bg-[#cbd5e1] [&_.swiper-pagination-bullet]:opacity-100 [&_.swiper-pagination-bullet]:transition-all [&_.swiper-pagination-bullet]:duration-300 [&_.swiper-pagination-bullet-active]:bg-[#2563EB] [&_.swiper-pagination-bullet-active]:w-10" />
        <div className="text-[#64748b] font-semibold tracking-[0.2em] text-xs whitespace-nowrap">
          0{activeIndex + 1} / 0{slides.length}
        </div>
      </div>
    </section>
  );
}
