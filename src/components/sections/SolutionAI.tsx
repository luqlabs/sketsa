"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { Bot, Database, Zap, ChevronLeft, ChevronRight } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

const aiFeatures = [
  {
    icon: Bot,
    title: "Auto Follow Up",
    desc: "AI otomatis follow-up prospek yang belum membalas. Tidak ada lagi peluang yang terlewat.",
  },
  {
    icon: Database,
    title: "Database Terintegrasi",
    desc: "Semua interaksi tersimpan rapi. AI belajar dan berkembang dari setiap percakapan.",
  },
  {
    icon: Zap,
    title: "Respon Instan",
    desc: "Balasan dalam hitungan detik, kapan pun — bahkan pukul 3 pagi sekalipun.",
  },
];

// ── Typing animation dots ──
function TypingDots() {
  return (
    <div className="flex gap-1.5 items-center px-4 py-3">
      {[0, 150, 300].map((delay) => (
        <span
          key={delay}
          className="w-2 h-2 bg-gray-300 rounded-full animate-bounce"
          style={{ animationDelay: `${delay}ms` }}
        />
      ))}
    </div>
  );
}

export function SolutionAI() {
  const featureRef = useRef(null);
  const isInView = useInView(featureRef, { once: true, margin: "-100px" });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section
      id="solusi-ai"
      className="relative py-16 sm:py-20 lg:py-28 px-5 lg:px-16 xl:px-24 bg-white border-t border-gray-100 overflow-hidden"
    >
      {/* Subtle top-right blue accent */}
      <div className="absolute top-0 right-0 w-[480px] h-[480px] bg-[radial-gradient(ellipse,rgba(37,99,235,0.05),transparent_70%)] pointer-events-none" />

      <div className="max-w-[1440px] mx-auto">
        {/* ── Section Header ── */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center lg:text-left mb-10 sm:mb-14 lg:mb-20"
        >
          <span className="inline-block py-1.5 px-4 rounded-full bg-white border border-gray-200 text-[#000000] font-bold text-[10px] sm:text-xs uppercase tracking-widest mb-4 sm:mb-6 shadow-sm">
              Layanan 1
            </span>
            <div className="flex flex-col lg:flex-row lg:justify-between lg:items-end gap-4 sm:gap-6">
              <h3 className="text-2xl leading-tight sm:text-4xl md:text-5xl lg:text-[3.4rem] font-extrabold text-[#000000] tracking-tight sm:leading-[1.08]">
                AI yang bisa{" "}
                <i className="font-serif italic font-medium text-[#2563EB]">menjadi Solusi.</i>
              </h3>
              <p className="text-gray-600 font-normal max-w-sm mx-auto lg:mx-0 leading-relaxed tracking-wide text-[13px] sm:text-lg">
                Bukan sekadar chatbot biasa. AI kami dilatih dengan SOP dan seluruh wawasan bisnis Anda.
              </p>
            </div>
          </motion.div>

        {/* ── Two-column layout ── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-20 items-center">

          {/* LEFT: Feature cards */}
          <div ref={featureRef} className="flex flex-col gap-10">
            {/* AI SEBAGAI SOLUSI text section */}
            <motion.div
              initial={{ opacity: 0, x: -28 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              <h4 className="text-lg sm:text-xl font-extrabold text-[#000000] mb-3 sm:mb-5 uppercase tracking-wide">
                AI Sebagai Solusi
              </h4>
              <div className="space-y-3 sm:space-y-4 mb-6 sm:mb-8">
                <div>
                  <h5 className="font-bold text-[#000000] flex items-center gap-2 text-[13px] sm:text-base"><span className="w-1.5 h-1.5 bg-[#2563EB] rounded-full"></span> Tangani Chat 24/7</h5>
                  <p className="text-gray-600 text-[11px] sm:text-sm ml-3.5 mt-1">Menggantikan peran CS manusia di luar jam kerja dengan respon yang tetap natural dan sesuai SOP.</p>
                </div>
                <div>
                  <h5 className="font-bold text-[#000000] flex items-center gap-2 text-[13px] sm:text-base"><span className="w-1.5 h-1.5 bg-[#2563EB] rounded-full"></span> Hadir sebagai Konsultan</h5>
                  <p className="text-gray-600 text-[11px] sm:text-sm ml-3.5 mt-1">Memberikan saran, mengedukasi prospek, dan mengarahkan mereka untuk melakukan transaksi kapan saja.</p>
                </div>
              </div>
            </motion.div>

            {/* Fitur-fitur AI Slider */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="w-full relative"
            >
              <h4 className="text-base font-bold text-[#000000] mb-4">Fitur-Fitur yang dimiliki AI:</h4>
              
              {!mounted ? (
                <div className="p-4 sm:p-7 bg-gray-50 rounded-2xl border border-gray-100 flex flex-col sm:flex-row items-start gap-3 sm:gap-5">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center flex-shrink-0">
                    <Bot className="w-4 h-4 sm:w-5 sm:h-5 text-[#2563EB]" strokeWidth={1.5} />
                  </div>
                  <div>
                    <h4 className="text-[13px] sm:text-base font-bold text-[#000000] mb-1 sm:mb-1.5">Auto Follow Up</h4>
                    <p className="text-gray-600 font-normal leading-relaxed text-[11px] sm:text-sm tracking-wide">
                      AI otomatis follow-up prospek yang belum membalas. Tidak ada lagi peluang yang terlewat.
                    </p>
                  </div>
                </div>
              ) : (
                <>
                  <Swiper
                    modules={[Autoplay, Pagination]}
                    autoplay={{ delay: 3500, disableOnInteraction: false }}
                    pagination={{ clickable: true, el: ".ai-pagination" }}
                    loop
                    className="w-full"
                  >
                    {aiFeatures.map((item, index) => (
                      <SwiperSlide key={item.title}>
                        <div className="flex flex-col sm:flex-row items-start gap-3 sm:gap-5 p-4 sm:p-7 bg-gray-50 rounded-2xl border border-gray-100 hover:border-blue-200 hover:bg-blue-50/40 hover:shadow-[0_6px_24px_rgba(37,99,235,0.06)] transition-all duration-300">
                          <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center flex-shrink-0">
                            <item.icon className="w-4 h-4 sm:w-5 sm:h-5 text-[#2563EB]" strokeWidth={1.5} />
                          </div>
                          <div>
                            <h4 className="text-[13px] sm:text-base font-bold text-[#000000] mb-1 sm:mb-1.5">{item.title}</h4>
                            <p className="text-gray-600 font-normal leading-relaxed text-[11px] sm:text-sm tracking-wide">
                              {item.desc}
                            </p>
                          </div>
                        </div>
                      </SwiperSlide>
                    ))}
                  </Swiper>
                  <div className="ai-pagination flex justify-center items-center gap-2 mt-5 [&_.swiper-pagination-bullet]:w-2.5 [&_.swiper-pagination-bullet]:h-2.5 [&_.swiper-pagination-bullet]:rounded-full [&_.swiper-pagination-bullet]:bg-gray-300 [&_.swiper-pagination-bullet]:opacity-100 [&_.swiper-pagination-bullet]:transition-all [&_.swiper-pagination-bullet]:duration-300 [&_.swiper-pagination-bullet-active]:bg-[#2563EB] [&_.swiper-pagination-bullet-active]:w-8" />
                </>
              )}
            </motion.div>
          </div>

          {/* RIGHT: WhatsApp Chat Mockup — restyled for dark theme */}
          <motion.div
            initial={{ opacity: 0, x: 36 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            {/* Ambient glow behind phone */}
            <div className="absolute inset-0 bg-[#2563EB] rounded-full blur-3xl opacity-[0.08] scale-90 pointer-events-none" />

            {/* Phone shell */}
            <div className="relative bg-white rounded-[2rem] border border-gray-100 shadow-[0_20px_60px_rgba(0,0,0,0.08)] overflow-hidden">

              {/* WhatsApp top bar */}
              <div className="bg-[#075E54] px-4 py-3 sm:px-5 sm:py-4 flex items-center gap-2 sm:gap-3">
                <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white/20 flex items-center justify-center shrink-0">
                  <Bot className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                </div>
                <div>
                  <p className="text-white font-bold text-[11px] sm:text-sm">LuqLabs AI Assistant</p>
                  <p className="text-green-300 text-[9px] sm:text-xs">Online • Merespon instan</p>
                </div>
              </div>

              {/* Chat body */}
              <div
                className="px-3 sm:px-4 py-4 sm:py-6 space-y-3 sm:space-y-4 min-h-[260px] sm:min-h-[340px] bg-[#ECE5DD]"
              >
                {/* User bubble */}
                <div className="flex justify-end">
                  <div className="bg-[#DCF8C6] rounded-2xl rounded-tr-sm px-3 sm:px-4 py-2 sm:py-3 max-w-[80%] sm:max-w-[75%] shadow-sm">
                    <p className="text-gray-800 text-[11px] sm:text-sm">
                      Halo, saya mau tanya soal paket website dong 🙏
                    </p>
                    <p className="text-gray-600 text-[9px] sm:text-[10px] text-right mt-1">10:41 AM ✓✓</p>
                  </div>
                </div>

                {/* AI reply */}
                <div className="flex justify-start">
                  <div className="bg-white rounded-2xl rounded-tl-sm px-3 sm:px-4 py-2 sm:py-3 max-w-[85%] sm:max-w-[80%] shadow-sm">
                    <p className="text-gray-800 text-[11px] sm:text-sm">
                      Halo! Selamat datang di LuqLabs 👋 Kami menyediakan paket website + AI Sales mulai{" "}
                      <strong className="text-[#2563EB]">Rp1,5 Juta</strong>.
                    </p>
                    <p className="text-gray-600 text-[9px] sm:text-[10px] mt-1">10:41 AM</p>
                  </div>
                </div>

                {/* User bubble 2 */}
                <div className="flex justify-end">
                  <div className="bg-[#DCF8C6] rounded-2xl rounded-tr-sm px-3 sm:px-4 py-2 sm:py-3 max-w-[80%] sm:max-w-[75%] shadow-sm">
                    <p className="text-gray-800 text-[11px] sm:text-sm">Wah menarik! Bisa dibantu jelaskan lebih detail?</p>
                    <p className="text-gray-600 text-[9px] sm:text-[10px] text-right mt-1">10:42 AM ✓✓</p>
                  </div>
                </div>

                {/* AI reply 2 */}
                <div className="flex justify-start">
                  <div className="bg-white rounded-2xl rounded-tl-sm px-3 sm:px-4 py-2 sm:py-3 max-w-[85%] sm:max-w-[80%] shadow-sm">
                    <p className="text-gray-800 text-[11px] sm:text-sm">
                      Tentu! Paket kami mencakup: ✅ Website premium ✅ AI Sales 24/7 ✅ Maintenance 6 bulan. Mau saya jadwalkan konsultasi gratis?
                    </p>
                    <p className="text-gray-600 text-[9px] sm:text-[10px] mt-1">10:42 AM</p>
                  </div>
                </div>

                {/* Typing indicator */}
                <div className="flex justify-start">
                  <div className="bg-white rounded-2xl rounded-tl-sm shadow-sm scale-90 origin-left sm:scale-100">
                    <TypingDots />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
