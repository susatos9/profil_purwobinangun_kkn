import React from "react";
import { motion } from "framer-motion";
import { content } from "@/content";

export default function AiCustomerSupport({ className }: { className?: string }) {
  return (
    <>
      <section className={"min-h-[110vh] flex flex-col bg-black relative w-full " + (className || "")}>
        {/* Image Background */}
        <img
          src={content.hero.image}
          alt="Panorama Gunung Merapi dari Bukit Turgo, Purwobinangun"
          className="absolute inset-0 w-full h-full object-cover z-0"
        />

        {/* Lighter Overlay */}
        <div className="absolute inset-0 bg-black/20 z-[1]" />

        {/* Navigation Bar */}
        <motion.nav
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" as const }}
          className="relative z-50 px-4 md:px-8 pt-6 pb-2"
        >
          <div className="max-w-5xl mx-auto flex items-center justify-between p-[10px] rounded-full bg-white/5 backdrop-blur-xl border border-white/10">
            <div className="flex-1 flex items-center pl-3 flex-shrink-0 whitespace-nowrap">
              <span className="text-white font-semibold text-[17px] leading-none tracking-tight">
                {content.unit.name}
              </span>
            </div>

            <div className="hidden md:flex items-center gap-8 flex-shrink-0">
              {content.nav.map((item: { label: string; href: string }) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="text-[15px] font-medium text-white/70 hover:text-white transition-colors relative group"
                >
                  {item.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-white transition-all group-hover:w-full" />
                </a>
              ))}
            </div>

            <div className="flex-1 flex items-center justify-end gap-3 flex-shrink-0 whitespace-nowrap">
              <a
                href="#kontak"
                className="rounded-full px-5 py-2 text-[15px] font-semibold bg-white text-black hover:bg-white/90 transition-all hover:scale-105 active:scale-95"
              >
                Hubungi Kami
              </a>
            </div>
          </div>
        </motion.nav>

        <div className="relative flex-1 flex flex-col items-center justify-center text-center px-6 pt-[148px] pb-16 z-10">
          <div className="flex flex-col items-center w-full">

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" as const }}
              className="text-center font-semibold text-5xl md:text-6xl lg:text-[66px] leading-[1.1] tracking-[-0.02em] text-white max-w-4xl mt-0 mb-5"
            >
              {content.hero.headline}
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" as const }}
              className="text-center text-base md:text-lg text-white/90 max-w-[480px] leading-relaxed mb-8"
            >
              {content.hero.subheadline}
            </motion.p>

            {/* CTA Button + Microcopy */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" as const }}
              className="flex flex-col items-center gap-3"
            >
              <a
                href="#program"
                className="rounded-full px-8 py-4 text-base font-semibold bg-white/10 backdrop-blur-lg border border-white/20 text-white hover:bg-white/20 transition-all shadow-2xl hover:scale-105 active:scale-95"
                style={{ boxShadow: "0 8px 32px 0 rgba(31, 38, 135, 0.37)" }}
              >
                {content.hero.ctaLabel}
              </a>
              <span className="text-sm text-white/60">
                {content.unit.period}
              </span>
            </motion.div>

            {/* Partner Chips */}
            <motion.div
              variants={{
                hidden: { opacity: 0 },
                show: {
                  opacity: 1,
                  transition: {
                    staggerChildren: 0.1,
                    delayChildren: 0.5
                  }
                }
              }}
              initial="hidden"
              animate="show"
              className="mt-[60px] flex flex-wrap justify-center items-center gap-x-12 gap-y-8 opacity-40 hover:opacity-80 transition-opacity duration-500"
            >
              {content.hero.partners.map((partner: string) => (
                <motion.span
                  key={partner}
                  variants={{
                    hidden: { opacity: 0, y: 10 },
                    show: { opacity: 1, y: 0 }
                  }}
                  whileHover={{ scale: 1.1, opacity: 1 }}
                  className="rounded-full bg-white/10 border border-white/20 text-white text-sm px-4 py-1.5"
                >
                  {partner}
                </motion.span>
              ))}
            </motion.div>

          </div>
        </div>
      </section>
    </>
  );
}
