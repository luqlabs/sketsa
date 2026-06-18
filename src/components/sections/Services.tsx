"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";

const services = [
  {
    num: "01",
    title: "Customer Services AI di WhatsApp",
    desc: "Ubah WhatsApp Anda menjadi mesin closing 24 jam. Asisten AI kami dilatih khusus menggunakan SOP bisnis Anda untuk merespon instan dan mengamankan penjualan tanpa kenal lelah.",
    features: [
      "Balas pesan instan & otomatis 24/7",
      "Dilatih khusus dengan SOP Bisnis Anda",
      "Handling komplain & closing penjualan",
      "Bahasa natural seperti manusia asli",
    ],
  },
  {
    num: "02",
    title: "Website Company Profile",
    desc: "Tingkatkan kredibilitas dan kepercayaan klien dengan representasi digital yang elegan. Website kami dirancang untuk memukau pengunjung dan mengkonversi mereka menjadi klien loyal.",
    features: [
      "Desain UI/UX premium & eksklusif",
      "Mobile-first & responsif di semua layar",
      "Optimasi SEO dasar untuk Google",
      "Integrasi langsung ke WhatsApp",
    ],
  },
];

/* ── Shared Avatar ── */
function StaticAvatar() {
  return (
    <div className="relative w-full h-full">
      <Image
        src="/services-avatar-removebg-preview.png"
        fill
        sizes="(max-width: 1024px) 45vw, 44vw"
        className="object-contain object-bottom drop-shadow-[0_20px_50px_rgba(0,0,0,0.15)]"
        alt="LuqLabs AI Robot"
        priority
      />
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-48 h-6 bg-[#2563EB] rounded-full blur-2xl opacity-20 pointer-events-none" />
    </div>
  );
}

/* ── Shared Card ── */
function ServiceCard({
  item,
  i,
  padClass,
}: {
  item: (typeof services)[0];
  i: number;
  padClass: string;
}) {
  return (
    <motion.div
      key={item.num}
      initial={{ opacity: 0, y: 48 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, margin: "-10% 0px -10% 0px" }}
      transition={{ duration: 0.75, delay: i * 0.04, ease: [0.16, 1, 0.3, 1] }}
      className="relative bg-white rounded-[1.75rem] border border-gray-200 shadow-sm hover:border-blue-200 hover:shadow-[0_20px_60px_rgba(37,99,235,0.12)] transition-all duration-500 group overflow-hidden"
    >
      <div className="absolute top-0 left-8 right-8 h-px bg-gradient-to-r from-transparent via-[#2563EB]/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      <div className={padClass}>
        <div className="border-b border-gray-100 pb-5 mb-5 sm:pb-7 sm:mb-7">
          <span className="text-4xl sm:text-6xl font-extrabold text-slate-200 select-none leading-none block mb-2 sm:mb-3">
            {item.num}
          </span>
          <h3 className="text-[1.2rem] sm:text-2xl lg:text-[1.85rem] font-bold text-[#000000] tracking-tight leading-snug">
            {item.title}
          </h3>
        </div>
        <p className="text-gray-600 text-[13px] sm:text-[0.95rem] lg:text-base mb-6 sm:mb-9 leading-[1.8] font-normal">
          {item.desc}
        </p>
        <div className="flex flex-col">
          {item.features.map((feature, idx) => (
            <div
              key={idx}
              className="flex items-center gap-4 border-b border-gray-100 py-3 sm:py-4 group/row last:border-0 last:pb-0"
            >
              <span className="text-[#2563EB]/40 font-mono text-[10px] sm:text-[11px] tracking-[0.22em] shrink-0 group-hover/row:text-[#2563EB] transition-colors duration-200">
                /0{idx + 1}
              </span>
              <span className="text-gray-800 font-semibold text-[13px] sm:text-sm group-hover/row:text-[#000000] group-hover/row:translate-x-1.5 transition-all duration-200">
                {feature}
              </span>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export function Services() {
  const sectionRef = useRef<HTMLElement>(null);

  return (
    <section
      id="layanan"
      ref={sectionRef}
      className="relative w-full bg-white border-t border-gray-100"
    >
      {/* ════════════════════════════════════════════════
          📱 MOBILE  (< md / < 768px)
          Single column, no image, clean card stack
      ════════════════════════════════════════════════ */}
      <div className="md:hidden px-5 py-16 flex flex-col gap-8">
        <div className="text-center mb-2">
          <span className="text-[#2563EB] font-bold tracking-widest uppercase text-[10px] mb-2 block">
            Solusi Kami
          </span>
          <h2 className="text-2xl font-extrabold text-[#000000] mb-2">
            Solusi untuk bisnisMu
          </h2>
          <p className="text-gray-600 text-[13px] max-w-xs mx-auto leading-relaxed">
            Setiap layanan dirancang untuk satu tujuan: pertumbuhan bisnis Anda
            yang terukur dan konsisten.
          </p>
        </div>
        {services.map((item, i) => (
          <ServiceCard key={item.num} item={item} i={i} padClass="p-5" />
        ))}
      </div>

      {/* ════════════════════════════════════════════════
          📟 TABLET  (md → lg / 768px → 1023px)
          Two-column flex: cards left, sticky image right.
          Simple position:sticky — reliable on all tablets.
      ════════════════════════════════════════════════ */}
      <div className="hidden md:flex lg:hidden w-full">
        {/* LEFT: scrollable cards */}
        <div className="flex-1 py-20 px-6 sm:px-8 flex flex-col gap-10">
          <div>
            <span className="inline-flex items-center gap-2 text-[#2563EB] font-bold tracking-[0.28em] uppercase text-[11px] mb-4">
              <span className="w-5 h-px bg-[#2563EB]" />
              Solusi Kami
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#000000] tracking-tight leading-[1.05]">
              Solusi untuk <span className="text-[#2563EB]">bisnisMu.</span>
            </h2>
            <p className="text-gray-600 text-sm mt-4 max-w-sm leading-relaxed">
              Setiap layanan dirancang untuk satu tujuan: pertumbuhan bisnis
              Anda yang terukur dan konsisten.
            </p>
          </div>
          {services.map((item, i) => (
            <ServiceCard key={item.num} item={item} i={i} padClass="p-6 sm:p-8" />
          ))}
          <div className="h-16" />
        </div>

        {/* RIGHT: sticky image column */}
        <div className="w-[42%] shrink-0 relative">
          <div className="sticky top-0 h-[100dvh] overflow-hidden flex items-end justify-end">
            {/* Background */}
            <div className="absolute inset-0 bg-gradient-to-bl from-blue-50/70 via-white to-slate-50" />
            <div
              className="absolute inset-0 opacity-[0.025]"
              style={{
                backgroundImage:
                  "radial-gradient(circle, #2563EB 1px, transparent 1px)",
                backgroundSize: "32px 32px",
              }}
            />
            <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-[radial-gradient(ellipse,rgba(37,99,235,0.07),transparent_70%)] pointer-events-none" />
            {/* Avatar */}
            <div className="relative w-full h-[88%]">
              <StaticAvatar />
            </div>
          </div>
        </div>
      </div>

      {/* ════════════════════════════════════════════════
          🖥️  DESKTOP  (lg+ / 1024px+)
          CSS grid stacking: sticky bg+avatar behind cards.
          Full immersive scrolling experience.
      ════════════════════════════════════════════════ */}
      <div className="hidden lg:grid grid-cols-1">
        {/* Layer 1 — sticky bg + avatar (renders behind cards) */}
        <div className="col-start-1 row-start-1 h-full w-full pointer-events-none select-none">
          <div className="sticky top-0 w-full h-[100dvh] overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-50/60 via-white to-slate-50" />
            <div
              className="absolute inset-0 opacity-[0.025]"
              style={{
                backgroundImage:
                  "radial-gradient(circle, #2563EB 1px, transparent 1px)",
                backgroundSize: "36px 36px",
              }}
            />
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[radial-gradient(ellipse,rgba(37,99,235,0.07),transparent_70%)] pointer-events-none" />
            <div className="max-w-[1440px] mx-auto h-full flex items-end justify-end">
              <div className="relative w-[44%] h-[88%]">
                <StaticAvatar />
              </div>
            </div>
          </div>
        </div>

        {/* Layer 2 — scrollable cards (renders in front) */}
        <div className="col-start-1 row-start-1 w-full relative z-10">
          <div className="max-w-[1440px] mx-auto flex">
            <div className="w-[55%] py-[14vh] pl-16 pr-10 flex flex-col gap-24">
              <motion.div
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              >
                <span className="inline-flex items-center gap-2 text-[#2563EB] font-bold tracking-[0.28em] uppercase text-[11px] mb-5">
                  <span className="w-5 h-px bg-[#2563EB]" />
                  Solusi Kami
                </span>
                <h2 className="text-5xl xl:text-[3.6rem] font-extrabold text-[#000000] tracking-tight leading-[1.05]">
                  Solusi untuk{" "}
                  <span className="text-[#2563EB]">bisnisMu.</span>
                </h2>
                <p className="text-gray-600 font-normal text-lg mt-5 max-w-md leading-relaxed">
                  Setiap layanan dirancang untuk satu tujuan: pertumbuhan bisnis
                  Anda yang terukur dan konsisten.
                </p>
              </motion.div>
              {services.map((item, i) => (
                <ServiceCard key={item.num} item={item} i={i} padClass="p-11" />
              ))}
              <div className="h-36" />
            </div>
            {/* Right spacer — reserves space so cards don't overlap avatar */}
            <div className="w-[45%] pointer-events-none" />
          </div>
        </div>
      </div>
    </section>
  );
}
