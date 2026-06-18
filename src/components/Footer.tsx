"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const navLinks = [
  { label: "Solusi AI", href: "#solusi-ai" },
  { label: "Solusi Web", href: "#solusi" },
  { label: "Testimoni", href: "#testimoni" },
];

const socialLinks = [
  { label: "Instagram", href: "#" },
  { label: "TikTok", href: "#" },
];

export function Footer() {
  return (
    <footer className="relative bg-[#F8FAFC] border-t border-gray-200 overflow-hidden">
      {/* Top blue glow line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#2563EB]/20 to-transparent" />

      {/* Ambient top glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-40 bg-[radial-gradient(ellipse,rgba(37,99,235,0.04),transparent_70%)] pointer-events-none" />

      {/* ── Main body ── */}
      <div className="px-5 lg:px-16 xl:px-24 py-12 sm:py-16 lg:py-20 max-w-[1440px] mx-auto">
        <div className="flex flex-col lg:grid lg:grid-cols-12 gap-8 lg:gap-16">

          {/* Brand column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5 flex flex-col"
          >
            <div
              className="text-3xl sm:text-4xl font-black italic tracking-tighter mb-4 lg:mb-12 inline-block"
              style={{
                fontFamily: "var(--font-bricolage)",
                color: "#2563EB",
                textShadow: "3px 3px 0px #1e40af",
                paddingRight: "8px",
              }}
            >
              LuqLabs
            </div>
            <div className="mt-0 lg:mt-auto">
              <a
                href="#"
                className="inline-flex items-center text-sm font-medium text-gray-500 hover:text-[#2563EB] transition-colors duration-200 underline underline-offset-4 decoration-gray-200 hover:decoration-[#2563EB]"
              >
                Privacy Policy & Syarat Ketentuan
              </a>
            </div>
          </motion.div>

          {/* Spacer desktop only */}
          <div className="hidden lg:block lg:col-span-1" />

          {/* Links row — 2 cols on mobile, continue grid on desktop */}
          <div className="grid grid-cols-2 gap-8 lg:contents">

            {/* Layanan */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="lg:col-span-3"
            >
              <h4 className="text-[10px] font-bold text-gray-600 uppercase tracking-[0.25em] mb-5">
                Layanan
              </h4>
              <ul className="space-y-3">
                {navLinks.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="text-gray-700 hover:text-[#2563EB] transition-colors duration-200 text-sm font-medium tracking-wide"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Sosial & Kontak */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="lg:col-span-3"
            >
              <h4 className="text-[10px] font-bold text-gray-600 uppercase tracking-[0.25em] mb-5">
                Sosial & Kontak
              </h4>
              <ul className="space-y-3">
                {socialLinks.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      target={item.href.startsWith("http") ? "_blank" : undefined}
                      rel="noopener noreferrer"
                      className="text-gray-700 hover:text-[#2563EB] transition-colors duration-200 text-sm font-medium tracking-wide inline-flex items-center gap-1.5 group"
                    >
                      {item.label}
                      <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>

          </div>
        </div>
      </div>
    </footer>
  );
}
