"use client";

import { motion } from "framer-motion";
import { Check, Sparkles } from "lucide-react";

const benefits = [
  "Domain dan Hosting 1 Tahun",
  "Full halaman design Website sesuai fungsi",
  "6 Bulan hosting server AI",
  "Full Traning AI Sales/CS sesuai SOP",
  "Setup AI sesuai dengan sistem bisnismu",
  "Full Maintenance Website dan AI",
  "Optimasi SEO",
];

export function Pricing() {
  return (
    <section id="paket" className="relative py-16 sm:py-20 lg:py-28 border-t border-gray-100 bg-slate-50/50 overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] rounded-full bg-[radial-gradient(ellipse,rgba(37,99,235,0.06),transparent_65%)] pointer-events-none" />

      <div className="max-w-[1440px] mx-auto px-5 lg:px-16 xl:px-24">
        {/* ── Header ── */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center gap-2 text-[#2563EB] font-bold tracking-[0.28em] uppercase text-[11px] mb-5">
            <span className="w-5 h-px bg-[#2563EB]" />
            Paket Harga
            <span className="w-5 h-px bg-[#2563EB]" />
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl xl:text-[3.4rem] font-extrabold text-[#000000] tracking-tight leading-[1.08] mb-5">
            Investasi terbaik untuk{" "}
            <i className="font-serif italic font-medium text-[#2563EB]">bisnis Anda.</i>
          </h2>
          <p className="text-gray-600 text-base font-normal tracking-wide max-w-lg mx-auto">
            Satu solusi lengkap untuk website profesional dan AI Sales yang siap meningkatkan omset Anda.
          </p>
        </motion.div>

        {/* ── Wide Card ── */}
        <div className="flex justify-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            className="w-full max-w-5xl"
          >
            <div className="relative rounded-[2rem] border border-[#2563EB] bg-[#2563EB] shadow-[0_20px_60px_rgba(37,99,235,0.25)] overflow-hidden">
              {/* Scanline */}
              <div
                className="absolute inset-0 pointer-events-none opacity-[0.04]"
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(0deg,transparent,transparent 3px,rgba(255,255,255,1) 3px,rgba(255,255,255,1) 4px)",
                }}
              />
              {/* Top glow line */}
              <div className="absolute top-0 left-8 right-8 h-px bg-gradient-to-r from-transparent via-white/60 to-transparent" />

              <div className="p-5 sm:p-8 md:p-12 flex flex-col lg:flex-row gap-6 sm:gap-12 lg:gap-20 relative z-10">
                {/* Left Side: Info & Price */}
                <div className="flex flex-col flex-1">
                  <div className="flex items-center gap-3 sm:gap-4 mb-4 sm:mb-6">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-white/10 flex items-center justify-center">
                      <Sparkles className="w-5 h-5 sm:w-6 sm:h-6 text-white" strokeWidth={1.5} />
                    </div>
                    <span className="text-[10px] sm:text-[11px] font-bold px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-full uppercase tracking-wider bg-white/20 text-white">
                      Bisnis Pro
                    </span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold mb-2 sm:mb-4 text-white">
                    Paket Lengkap
                  </h3>
                  <p className="text-xs sm:text-base leading-relaxed mb-6 sm:mb-8 font-normal text-white/80 max-w-sm">
                    Semua yang Anda butuhkan untuk membangun kehadiran digital yang kuat dan otomatis dengan AI.
                  </p>

                  <div className="mt-auto pt-5 sm:pt-6 border-t border-white/20">
                    <p className="text-xs sm:text-sm font-medium text-white/70 mb-1">Mulai dari</p>
                    <div className="flex items-end gap-3 mb-1 sm:mb-2">
                      <p className="text-4xl sm:text-5xl font-extrabold text-white">
                        Rp4 Juta
                      </p>
                    </div>
                    <p className="text-[9px] sm:text-[11px] font-bold uppercase tracking-widest mb-6 sm:mb-10 text-white/70">
                      Sekali Pembayaran
                    </p>

                    <a
                      href="https://wa.me/6281234567890"
                      target="_blank"
                      className="inline-flex items-center justify-center gap-2 sm:gap-3 w-full sm:w-auto px-5 sm:px-8 py-3.5 sm:py-4 rounded-full font-bold transition-all duration-300 group text-[13px] sm:text-base bg-white text-[#000000] hover:bg-gray-50 shadow-lg"
                    >
                      {/* WA Official Logo SVG */}
                      <svg
                        viewBox="0 0 24 24"
                        width="24"
                        height="24"
                        fill="currentColor"
                        className="text-[#25D366]"
                      >
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
                      </svg>
                      Hubungi kami
                    </a>
                  </div>
                </div>

                {/* Right Side: Benefits */}
                <div className="flex-1 bg-white/5 rounded-3xl p-5 sm:p-6 md:p-8 border border-white/10">
                  <h4 className="text-base sm:text-lg font-bold text-white mb-4 sm:mb-6">Yang Anda dapatkan:</h4>
                  <ul className="grid grid-cols-1 gap-3 sm:gap-4">
                    {benefits.map((item) => (
                      <li key={item} className="flex items-start gap-2 sm:gap-3">
                        <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 bg-[#4ade80]/20">
                          <Check className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#4ade80]" strokeWidth={3} />
                        </div>
                        <span className="text-xs sm:text-sm font-medium leading-relaxed text-white">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Footnote */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-xs text-gray-600 font-normal mt-10 tracking-wide"
        >
          Konsultasi gratis &lt; 5 menit · Tanpa biaya tersembunyi
        </motion.p>
      </div>
    </section>
  );
}
