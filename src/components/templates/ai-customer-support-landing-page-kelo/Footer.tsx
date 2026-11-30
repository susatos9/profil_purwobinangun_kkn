import React from "react";
import { motion } from "framer-motion";
import { Mountain } from "lucide-react";
import { content } from "@/content";

export default function Footer04Kelo({ className }: { className?: string }) {
  const { unit, nav, footer } = content;

  const socialIcons = [
    {
      name: "Facebook",
      href: footer.tiktok,
      icon: (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="white">
          <path d="M14 8V6.2c0-.9.2-1.5 1.5-1.5H17V2h-2.6C11.3 2 10.4 3.6 10.4 6.2V8H8v3.2h2.4V22H14V11.2h2.7L17 8h-3z" />
        </svg>
      ),
    },
    {
      name: "YouTube",
      href: footer.youtube,
      icon: (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="white">
          <path d="M23 7s-.3-1.9-1.2-2.7c-1.1-1.2-2.4-1.2-3-1.3C16.2 3 12 3 12 3s-4.2 0-6.8.2c-.6.1-1.9.1-3 1.3C1.3 5.1 1 7 1 7S.7 9.1.7 11.2v2c0 2.1.3 4.2.3 4.2s.3 1.9 1.2 2.7c1.1 1.2 2.6 1.1 3.3 1.2C7.5 21.5 12 21.5 12 21.5s4.2 0 6.8-.3c.6-.1 1.9-.1 3-1.3.9-.8 1.2-2.7 1.2-2.7s.3-2.1.3-4.2v-2C23.3 9.1 23 7 23 7zM9.7 15.5V8.4l8 3.6-8 3.5z" />
        </svg>
      ),
    },
    {
      name: "Instagram",
      href: footer.instagram,
      icon: (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth={2}>
          <rect x="2" y="2" width="20" height="20" rx="5" />
          <circle cx="12" cy="12" r="5" />
          <circle cx="17.5" cy="6.5" r="1" fill="white" stroke="none" />
        </svg>
      ),
    },
  ];

  return (
    <section id="kontak" className={"w-full " + (className || "")}>
      <div className="m-2 rounded-[20px] overflow-hidden relative md:h-screen md:min-h-[800px] flex flex-col font-sans">
        {/* Background Image */}
        <div
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: "url('" + footer.image + "')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />

        {/* Row 1 — Headline + Link Pills */}
        <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-4 md:px-20 pt-2 md:pt-20 pb-1 md:pb-10">
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" as const }}
            className="hidden md:block font-[800] md:text-[80px] text-white leading-none tracking-[-0.02em] text-center break-words drop-shadow-[0_2px_16px_rgba(0,0,0,0.45)]"
          >
            {footer.headline}
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.25, ease: "easeOut" as const }}
            className="mt-0 md:mt-10 w-full max-w-[520px] h-[52px] md:h-16 p-1 md:p-2 gap-2 bg-white/18 backdrop-blur-md rounded-full border border-white/25 flex overflow-hidden"
          >
            <a
              href={footer.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center rounded-full bg-[#00bc7c] text-white text-[13px] font-bold tracking-[0.1em] hover:bg-[#00a66f] transition-colors whitespace-nowrap"
            >
              INSTAGRAM
            </a>
            <a
              href={footer.maps}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center rounded-full border border-white/40 text-white text-[13px] font-bold tracking-[0.1em] hover:bg-white/10 transition-colors whitespace-nowrap"
            >
              GOOGLE MAPS
            </a>
          </motion.div>
        </div>

        {/* Row 2 — Footer Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative z-10 bg-white/10 backdrop-blur-2xl border border-white/20 rounded-[20px] md:rounded-[24px] mx-3 md:mx-5 mb-1 md:mb-5 px-3 py-2.5 md:p-10 shadow-2xl"
        >
          {/* Footer Row A */}
          <div className="grid grid-cols-2 gap-x-4 gap-y-5 md:flex md:flex-row md:justify-between md:gap-10">
            {/* Column 1 — Brand */}
            <div className="col-span-2 text-center md:text-left md:w-[30%]">
              <div className="flex items-center justify-center gap-2 md:justify-start">
                <Mountain className="h-5 w-5 text-white md:hidden" aria-hidden="true" />
                <span className="text-white font-semibold text-[18px] leading-none tracking-tight">
                  {unit.name}
                </span>
              </div>
              <p className="hidden md:block mt-3 text-white/55 text-[13px] leading-relaxed max-w-[260px]">
                {unit.theme}
              </p>
            </div>

            {/* Column 2 — Lokasi */}
            <div className="hidden md:block">
              <h4 className="text-white text-[12px] md:text-[13px] font-semibold mb-2 md:mb-4">Lokasi</h4>
              <ul className="space-y-0 md:space-y-2">
                {[
                  "Desa " + unit.desa,
                  "Kecamatan " + unit.kecamatan,
                  "Kabupaten " + unit.kabupaten,
                  "Provinsi " + unit.provinsi,
                ].map((line: string) => (
                  <li key={line} className="text-white/60 text-[12px] md:text-[13px]">
                    {line}
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3 — Navigasi */}
            <div className="hidden md:block">
              <h4 className="text-white text-[12px] md:text-[13px] font-semibold mb-2 md:mb-4">Navigasi</h4>
              <ul className="space-y-0 md:space-y-2">
                {nav.map((item: { label: string; href: string }) => (
                  <li key={item.href}>
                    <a href={item.href} className="inline-flex min-h-[44px] items-center text-white/60 text-[13px] hover:text-white transition-colors md:min-h-0">
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 4 — Kontak */}
            <div className="hidden md:block">
              <h4 className="text-white text-[12px] md:text-[13px] font-semibold mb-2 md:mb-4">Kontak</h4>
              <ul className="space-y-0 md:space-y-2">
                <li>
                  <a href={footer.instagram} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[44px] items-center text-white/60 text-[13px] hover:text-white transition-colors md:min-h-0">
                    Instagram
                  </a>
                </li>
                <li>
                  <a href={"mailto:" + footer.email} className="inline-flex min-h-[44px] items-center break-all text-white/60 text-[13px] hover:text-white transition-colors md:min-h-0">
                    {footer.email}
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Footer Row B */}
          <div className="mt-2 md:mt-6 pt-2 md:pt-5 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-2 md:gap-4">
            <div className="flex items-center gap-4">
              <span className="hidden md:inline text-white/50 text-[12px]">Ikuti kami:</span>
              <div className="flex gap-3 md:gap-4">
                {socialIcons.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-11 h-11 md:w-8 md:h-8 rounded-full border border-white/20 flex items-center justify-center hover:bg-white/10 transition-colors"
                    aria-label={social.name}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
            <span className="hidden md:inline text-white/50 text-[12px]">© 2026 Kalurahan Purwobinangun</span>
          </div>

          {/* Photo credit */}
          <p className="mt-1.5 md:mt-4 text-center md:text-left text-white/40 text-[10px] md:text-[11px] leading-snug md:leading-relaxed">
            <span className="md:hidden">© 2026 Kalurahan Purwobinangun. Foto: Wikimedia Commons (CC BY-SA / CC BY). Data: purwobinangun.desa.id</span>
            <span className="hidden md:inline">Foto: Wikimedia Commons — Saska Rahmad Feriska (CC BY-SA 4.0), Bakti Wawan Kartyawan (CC BY-SA 4.0), Kennf1 (CC BY 4.0), Lip Kee (CC BY-SA 2.0), Nerissa Lyra (CC BY-SA 4.0). Data: purwobinangun.desa.id</span>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
