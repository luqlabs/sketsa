"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { SearchX, Clock, ShieldAlert } from "lucide-react";

const problems = [
  {
    icon: SearchX,
    number: "01",
    title: "Sulit Ditemukan",
    desc: "Calon pelanggan kesulitan menemukan bisnis Anda secara online karena tidak memiliki eksistensi digital yang kuat.",
    iconBg: "bg-blue-50 border-blue-100 group-hover:bg-blue-100 group-hover:border-blue-300",
    iconColor: "text-[#2563EB]",
  },
  {
    icon: Clock,
    number: "02",
    title: "Respon Lambat",
    desc: "Pelanggan beralih ke kompetitor karena respon chat lambat di luar jam kerja. Potensi konversi terbuang begitu saja.",
    iconBg: "bg-amber-50 border-amber-100 group-hover:bg-amber-100 group-hover:border-amber-300",
    iconColor: "text-amber-500",
  },
  {
    icon: ShieldAlert,
    number: "03",
    title: "Kurang Trust",
    desc: "Tanpa website profesional, klien ragu bertransaksi dalam jumlah besar. Kepercayaan adalah aset paling mahal.",
    iconBg: "bg-rose-50 border-rose-100 group-hover:bg-rose-100 group-hover:border-rose-300",
    iconColor: "text-rose-500",
  },
];

export function Problem() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="py-16 md:py-28 px-5 lg:px-16 xl:px-24 border-t border-gray-100">
      <div className="max-w-[1440px] mx-auto">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:justify-between lg:items-end mb-10 md:mb-20 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <h2 className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-extrabold text-karviz-navy tracking-tight leading-[1.1]">
              Menghadapi{" "}
              <br className="hidden md:block" />
              <i className="font-serif italic font-medium text-gray-300">masalah</i> ini?
            </h2>
          </motion.div>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-gray-600 text-[13px] sm:text-lg font-normal max-w-sm leading-relaxed tracking-wide"
          >
            Tantangan yang sering dialami pemilik bisnis di era digital. Kami hadir sebagai jawabannya.
          </motion.p>
        </div>

        {/* Cards */}
        <div ref={ref} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {problems.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.7,
                delay: index * 0.12,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group bg-white rounded-3xl border border-gray-100 p-5 md:p-10 hover:border-karviz-navy/20 transition-all duration-300 relative overflow-hidden"
            >
              {/* Hover BG accent */}
              <div className="absolute inset-0 bg-gray-50/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-3xl" />

              <div className="relative z-10">
                <div className="flex justify-between items-start mb-6 md:mb-10">
                  <div className={`w-10 h-10 md:w-14 md:h-14 rounded-2xl border flex items-center justify-center transition-all duration-300 ${item.iconBg}`}>
                    <item.icon
                      className={`w-5 h-5 md:w-6 md:h-6 group-hover:scale-110 transition-transform duration-300 ${item.iconColor}`}
                      strokeWidth={1.5}
                    />
                  </div>
                  <span className="text-3xl md:text-4xl font-extrabold text-gray-100 group-hover:text-gray-200 transition-colors">
                    {item.number}
                  </span>
                </div>
                <h3 className="text-lg md:text-xl font-bold text-karviz-navy mb-2 md:mb-3">{item.title}</h3>
                <p className="text-gray-600 text-[13px] md:text-base font-normal leading-relaxed tracking-wide">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
