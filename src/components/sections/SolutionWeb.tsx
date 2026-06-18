"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import { Check, Globe, Search, BarChart3 } from "lucide-react";

const webFeatures = [
  { icon: Globe, label: "Company Profile Premium" },
  { icon: Search, label: "SEO Teknis Lanjutan" },
  { icon: BarChart3, label: "Core Web Vitals Optimal" },
];

export function SolutionWeb() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="solusi"
      className="relative py-16 sm:py-20 lg:py-28 px-5 lg:px-16 xl:px-24 bg-white border-t border-gray-100"
    >
      <div className="max-w-[1440px] mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-center lg:text-left mb-10 sm:mb-14 lg:mb-20"
        >
            <span className="inline-flex items-center gap-2 text-[#2563EB] font-bold tracking-[0.28em] uppercase text-[11px] mb-4 sm:mb-6">
              <span className="w-5 h-px bg-[#2563EB] hidden sm:block" />
              Layanan 2
            </span>
            <div className="flex flex-col lg:flex-row lg:justify-between lg:items-end gap-4 sm:gap-6">
              <h3 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-[#000000] tracking-tight leading-[1.1]">
                Website yang bisa{" "}
                <i className="font-serif italic font-medium text-[#2563EB]">menjadi Solusi.</i>
              </h3>
              <p className="text-gray-600 font-normal max-w-sm mx-auto lg:mx-0 leading-relaxed tracking-wide text-[13px] sm:text-lg">
                Kantor digital Anda yang bekerja 24/7 membangun kredibilitas dan menarik pelanggan baru.
              </p>
            </div>
          </motion.div>

        {/* Feature 1: Trust — Full width split */}
        <div
          ref={ref}
          className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-24 items-center mb-16 sm:mb-24 lg:mb-32"
        >
          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          >
            <h4 className="text-[1.35rem] sm:text-3xl lg:text-4xl font-bold text-[#000000] mb-3 sm:mb-6 tracking-tight leading-tight">
              Naikin Trust dan<br />Brand bisnisMu.
            </h4>
            <p className="text-gray-600 font-normal leading-relaxed text-[13px] sm:text-lg tracking-wide mb-6 sm:mb-10">
              Desain website yang premium dan informasi yang terstruktur akan secara instan meningkatkan
              kredibilitas di mata calon klien dan mitra bisnis. Kesan pertama hanya terjadi sekali.
            </p>
            <ul className="space-y-3 sm:space-y-5">
              {webFeatures.map((f) => (
                <li key={f.label} className="flex items-center gap-3 sm:gap-4">
                  <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-blue-50 border border-blue-100 flex items-center justify-center flex-shrink-0">
                    <Check className="w-3 h-3 sm:w-4 sm:h-4 text-[#2563EB]" strokeWidth={2.5} />
                  </div>
                  <span className="text-[#000000] font-semibold text-[13px] sm:text-base">{f.label}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Browser Mockup */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="relative order-2 lg:order-1"
          >
            <div className="relative bg-white rounded-[2rem] border border-gray-100 shadow-[0_8px_30px_rgba(0,0,0,0.06)] overflow-hidden">
              {/* Browser chrome */}
              <div className="border-b border-gray-100 px-5 py-3 flex items-center gap-3 bg-gray-50/80">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-gray-300" />
                  <div className="w-3 h-3 rounded-full bg-gray-300" />
                  <div className="w-3 h-3 rounded-full bg-gray-300" />
                </div>
                <div className="flex-1 bg-white border border-gray-100 rounded-full px-4 py-1.5 text-xs text-gray-600 font-mono">
                  luqlabs.id
                </div>
              </div>

              {/* Page preview */}
              <div className="relative w-full aspect-[16/10] bg-gray-100">
                <Image
                  src="/Gambar 5.png"
                  alt="LuqLabs Website Mockup"
                  fill
                  className="object-cover object-top"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Feature 2: SEO — Reversed */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="relative order-2 lg:order-1"
          >
            <div className="relative w-full aspect-[4/3] flex items-center justify-center">
               {/* Desktop */}
               <div className="absolute top-4 left-0 w-[70%] rounded-[1.5rem] overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.08)] border border-gray-100 bg-white">
                  <Image src="/pagespeed-desktop.png" alt="PageSpeed Desktop" width={800} height={500} className="w-full h-auto object-cover" />
               </div>
               {/* Mobile */}
               <div className="absolute bottom-4 right-0 w-[45%] rounded-[1.5rem] overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.12)] border border-gray-100 bg-white">
                  <Image src="/pagespeed-mobile.png" alt="PageSpeed Mobile" width={400} height={800} className="w-full h-auto object-cover" />
               </div>
            </div>
          </motion.div>

          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="order-1 lg:order-2"
          >
            <h4 className="text-[1.35rem] sm:text-3xl lg:text-4xl font-bold text-[#000000] mb-3 sm:mb-6 tracking-tight leading-tight">
              Mudah<br />ditemukan.
            </h4>
            <p className="text-gray-600 font-normal leading-relaxed text-[13px] sm:text-lg tracking-wide mb-6 sm:mb-10">
              Kami membangun website Anda di atas fondasi teknis SEO yang kuat — dari struktur HTML semantik,
              kecepatan halaman, hingga optimasi Core Web Vitals — agar bisnis Anda mendominasi pencarian.
            </p>
            <ul className="space-y-3 sm:space-y-5">
              {[
                { label: "Struktur SEO Teknis Lanjutan", color: "bg-blue-50 border-blue-100", check: "text-[#2563EB]" },
                { label: "Kecepatan Loading Super Cepat", color: "bg-blue-50 border-blue-100", check: "text-[#2563EB]" },
                { label: "Peringkat Lebih Baik di Pencarian", color: "bg-blue-50 border-blue-100", check: "text-[#2563EB]" },
              ].map((item) => (
                <li key={item.label} className="flex items-center gap-3 sm:gap-4">
                  <div className={`w-6 h-6 sm:w-8 sm:h-8 rounded-full ${item.color} border flex items-center justify-center flex-shrink-0`}>
                    <Check className={`w-3 h-3 sm:w-4 sm:h-4 ${item.check}`} strokeWidth={2.5} />
                  </div>
                  <span className="text-[#000000] font-semibold text-[13px] sm:text-base">{item.label}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
