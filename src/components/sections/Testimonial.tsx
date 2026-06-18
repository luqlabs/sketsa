"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";

const testimonials = [
  {
    quote:
      "Sejak menggunakan AI dari LuqLabs, CS kami tidak pernah keteteran lagi membalas chat malam hari. Sales meningkat drastis dalam 2 bulan pertama!",
    name: "Andi Susanto",
    role: "Pemilik Toko Online",
    metric: "+87%",
    metricLabel: "Peningkatan Konversi",
    initial: "A",
  },
  {
    quote:
      "Website baru kami sangat profesional. Klien B2B langsung percaya setelah melihat company profile digital yang dibuat tim LuqLabs. Wajib coba!",
    name: "Budi Santoso",
    role: "Direktur PT Maju Jaya",
    metric: "3x",
    metricLabel: "Pertambahan Klien",
    initial: "B",
  },
  {
    quote:
      "Integrasi AI ke sistem kami sangat mulus. Pelanggan merasa seperti chatting dengan admin asli padahal AI yang balas. Sangat impressive!",
    name: "Citra Kirana",
    role: "Founder BeautyCare",
    metric: "24/7",
    metricLabel: "Layanan Nonstop",
    initial: "C",
  },
];

export function Testimonial() {
  return (
    <section
      id="testimoni"
      className="relative py-16 sm:py-20 lg:py-28 px-5 lg:px-16 xl:px-24 bg-white border-t border-gray-100 overflow-hidden"
    >
      {/* Ambient bottom glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[700px] h-60 bg-[radial-gradient(ellipse,rgba(37,99,235,0.04),transparent_70%)] pointer-events-none" />

      <div className="max-w-[1440px] mx-auto">
        {/* ── Header ── */}
        <div className="flex flex-col lg:flex-row lg:justify-between lg:items-end mb-10 sm:mb-14 lg:mb-20 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="text-center lg:text-left"
          >
            <span className="inline-flex items-center justify-center lg:justify-start gap-2 text-[#2563EB] font-bold tracking-[0.28em] uppercase text-[11px] mb-5">
              <span className="w-5 h-px bg-[#2563EB] hidden sm:block" />
              Testimoni
            </span>
            <h2 className="text-2xl sm:text-4xl md:text-5xl lg:text-[3.4rem] font-extrabold text-[#000000] tracking-tight leading-[1.08]">
              Kisah{" "}
              <i className="font-serif italic font-medium text-[#2563EB]">sukses</i>{" "}
              mereka.
            </h2>
          </motion.div>
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-gray-600 font-normal max-w-sm mx-auto lg:mx-0 text-center lg:text-left leading-relaxed tracking-wide text-[13px] sm:text-base lg:text-lg"
          >
            Bukan sekedar testimoni. Ini adalah angka nyata dari bisnis yang tumbuh bersama LuqLabs.
          </motion.p>
        </div>

        {/* ── Cards ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {testimonials.map((item, index) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="relative bg-white rounded-[1.75rem] border border-gray-200 shadow-[0_10px_40px_rgba(0,0,0,0.06)] p-5 sm:p-8 flex flex-col justify-between hover:border-blue-300 hover:shadow-[0_20px_60px_rgba(37,99,235,0.15)] transition-all duration-400 group overflow-hidden"
            >
              {/* Hover glow */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none bg-[radial-gradient(ellipse_at_50%_0%,rgba(37,99,235,0.04),transparent_60%)]" />

              <div>
                {/* Stars */}
                <div className="flex gap-1 mb-4 sm:mb-6">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>

                {/* Quote */}
                <p className="text-gray-700 text-[13px] sm:text-sm font-normal leading-[1.85] mb-6 sm:mb-8">
                  &ldquo;{item.quote}&rdquo;
                </p>

                {/* Metric chip */}
                <div className="bg-blue-50 border border-blue-100 rounded-xl px-4 py-3 sm:px-5 sm:py-4 mb-6 sm:mb-8 inline-block w-full">
                  <p className="text-2xl sm:text-3xl font-extrabold text-[#000000]">{item.metric}</p>
                  <p className="text-[9px] sm:text-[10px] text-[#2563EB] font-bold uppercase tracking-widest mt-0.5">
                    {item.metricLabel}
                  </p>
                </div>
              </div>

              {/* Author */}
              <div className="flex items-center gap-3.5 pt-6 border-t border-gray-100">
                <div className="w-10 h-10 bg-blue-50 border border-blue-100 rounded-full flex items-center justify-center text-[#2563EB] font-bold text-sm flex-shrink-0">
                  {item.initial}
                </div>
                <div>
                  <h5 className="text-sm font-bold text-[#000000] uppercase tracking-wider">
                    {item.name}
                  </h5>
                  <span className="text-xs text-gray-600">{item.role}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
