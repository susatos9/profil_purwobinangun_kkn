import React, { useState } from "react";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { content } from "@/content";

export default function AiCustomerSupport({ className }: { className?: string }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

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
          className="relative z-50 px-4 md:px-8 pt-4 md:pt-6 pb-2"
        >
          <div className="relative max-w-5xl mx-auto">
            <div className="flex items-center justify-between gap-2 p-[10px] rounded-full bg-white/5 backdrop-blur-xl border border-white/10">
              <div className="flex-1 min-w-0 flex items-center pl-3">
                <span className="truncate text-white font-semibold text-[16px] md:text-[17px] leading-none tracking-tight">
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

              <div className="flex-shrink-0 md:flex-1 flex items-center justify-end gap-3 whitespace-nowrap">
                <a
                  href="#kontak"
                  className="hidden md:inline-flex items-center rounded-full px-5 py-2 text-[15px] font-semibold bg-white text-black hover:bg-white/90 transition-all hover:scale-105 active:scale-95"
                >
                  Hubungi Kami
                </a>
                <button
                  type="button"
                  onClick={() => setMenuOpen((open) => !open)}
                  aria-expanded={menuOpen}
                  aria-controls="mobile-nav"
                  aria-label={menuOpen ? "Tutup menu" : "Buka menu"}
                  className="md:hidden flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white border border-white/20 active:scale-95 transition-transform"
                >
                  {menuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
                </button>
              </div>
            </div>

            {/* Mobile menu: a panel under the bar, only below md */}
            {menuOpen && (
              <div
                id="mobile-nav"
                className="md:hidden absolute left-0 right-0 top-full mt-2 rounded-[24px] bg-black/70 backdrop-blur-xl border border-white/10 p-2 shadow-2xl"
              >
                {content.nav.map((item: { label: string; href: string }) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={closeMenu}
                    className="flex min-h-[44px] items-center rounded-2xl px-4 text-[16px] font-medium text-white/85 hover:bg-white/10 hover:text-white transition-colors"
                  >
                    {item.label}
                  </a>
                ))}
                <a
                  href="#kontak"
                  onClick={closeMenu}
                  className="mt-1 flex min-h-[44px] items-center justify-center rounded-full bg-white px-5 text-[15px] font-semibold text-black hover:bg-white/90 transition-colors"
                >
                  Hubungi Kami
                </a>
              </div>
            )}
          </div>
        </motion.nav>

        <div className="relative flex-1 flex flex-col items-center justify-center text-center px-4 sm:px-6 pt-[120px] md:pt-[148px] pb-16 z-10">
          <div className="flex flex-col items-center w-full">

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" as const }}
              className="text-center font-semibold text-4xl sm:text-5xl md:text-6xl lg:text-[66px] leading-[1.1] tracking-[-0.02em] text-white max-w-4xl mt-0 mb-5 break-words"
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
              className="mt-12 md:mt-[60px] flex flex-wrap justify-center items-center gap-x-4 gap-y-3 md:gap-x-12 md:gap-y-8 opacity-40 hover:opacity-80 transition-opacity duration-500"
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
