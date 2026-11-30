import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, X } from "lucide-react";
import { content } from "@/content";
import type { FaqItem } from "@/content";

type FaqKey = "tentang" | "kegiatan" | "kontak";

function MonitorIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
      <rect x="2" y="3" width="20" height="14" rx="2" />
      <line x1="8" y1="21" x2="16" y2="21" />
      <line x1="12" y1="17" x2="12" y2="21" />
    </svg>
  );
}

function SupportIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
      <path d="M3 18v-6a9 9 0 0 1 18 0v6" />
      <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3z" />
      <path d="M3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z" />
    </svg>
  );
}

function PaymentsIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
      <rect x="1" y="4" width="22" height="16" rx="2" />
      <line x1="1" y1="10" x2="23" y2="10" />
    </svg>
  );
}

export default function FAQ02Kelo({ className }: { className?: string }) {
  const [activeTab, setActiveTab] = useState<FaqKey>("tentang");
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const handleTabChange = (tab: FaqKey) => {
    setActiveTab(tab);
    setOpenIndex(null);
  };

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const tabs: { id: FaqKey; label: string; icon: React.ReactNode }[] = [
    { id: "tentang", label: content.faq.tabs.tentang, icon: <MonitorIcon /> },
    { id: "kegiatan", label: content.faq.tabs.kegiatan, icon: <SupportIcon /> },
    { id: "kontak", label: content.faq.tabs.kontak, icon: <PaymentsIcon /> },
  ];

  return (
    <section id="faq" className={"bg-white py-[80px] px-6 md:px-[80px] font-sans " + (className || "")}>
      <div className="max-w-[780px] mx-auto">
        {/* Header */}
        <div className="text-center mb-[40px]">
          <h2 className="text-[48px] font-semibold text-[#101010] leading-tight mb-[12px]">
            {content.sectionHeadings.faq.heading}
          </h2>
          <p className="text-[16px] text-[#888889]">
            {content.sectionHeadings.faq.subheading}
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex justify-center gap-[8px] border-b border-[#eeefee] mb-[32px] overflow-x-auto">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => handleTabChange(tab.id)}
              className={
                "inline-flex items-center gap-[8px] px-[20px] py-[10px] text-[15px] cursor-pointer transition-all border-b-2 whitespace-nowrap " +
                (activeTab === tab.id
                  ? "text-[#01bd7d] font-[600] border-[#01bd7d]"
                  : "text-[#888889] font-[500] border-transparent")
              }
            >
              <span className={activeTab === tab.id ? "text-[#01bd7d]" : "text-[#888889]"}>
                {tab.icon}
              </span>
              {tab.label}
            </button>
          ))}
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-0">
          {content.faq[activeTab].map((item: FaqItem, index: number) => (
            <div key={index} className="border-b border-[#eeefee] py-[20px]">
              <button
                onClick={() => toggleAccordion(index)}
                className="w-full flex justify-between items-center text-left cursor-pointer group"
              >
                <span className="text-[16px] font-[500] text-[#101010]">
                  {item.question}
                </span>
                <span className="text-[20px] text-[#888889] font-[300] transition-transform duration-300">
                  {openIndex === index ? (
                    <X size={20} strokeWidth={1.5} />
                  ) : (
                    <Plus size={20} strokeWidth={1.5} />
                  )}
                </span>
              </button>
              <AnimatePresence initial={false}>
                {openIndex === index && (
                  <motion.div
                    key={"faq-answer-" + index}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeOut" as const }}
                    className="overflow-hidden"
                  >
                    <div className="pt-[12px] pb-[4px] text-[15px] text-[#676767] leading-[1.7]">
                      {item.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>

        {/* Bottom Contact Card */}
        <div className="mt-[48px] bg-[#f6f6f8] rounded-[14px] p-[24px] md:p-[32px] flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center">
            <div className="flex -space-x-[12px]">
              {content.faq.contact.initials.map((initial: string, i: number) => (
                <div
                  key={initial + "-" + i}
                  className="w-[44px] h-[44px] rounded-full border-2 border-white relative bg-[#00bc7c] text-white text-[15px] font-semibold flex items-center justify-center"
                  style={{ zIndex: 3 - i }}
                  aria-hidden="true"
                >
                  {initial}
                </div>
              ))}
            </div>
            <div className="ml-[16px]">
              <p className="font-[600] text-[15px] text-[#101010]">{content.faq.contact.title}</p>
              <p className="text-[14px] text-[#888889]">{content.faq.contact.description}</p>
            </div>
          </div>
          <a
            href="#kontak"
            className="relative group bg-[#101010] text-white rounded-[16px] px-[24px] py-[14px] text-[15px] font-[600] transition-all hover:bg-[#1a1a1a] flex items-center gap-3 overflow-hidden"
          >
            <span className="relative z-10" style={{ textShadow: "0.5px 0 0 rgba(255,0,0,0.4), -0.5px 0 0 rgba(0,255,255,0.4)" }}>
              {content.faq.contact.button}
            </span>
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2.5}
              strokeLinecap="round"
              strokeLinejoin="round"
              className="relative z-10 transition-transform group-hover:translate-x-1"
            >
              <path d="M7 7v6a2 2 0 0 0 2 2h9" />
              <path d="m15 11 4 4-4 4" />
            </svg>
            <div className="absolute bottom-[-10px] left-1/2 -translate-x-1/2 w-[120%] h-[20px] bg-[radial-gradient(circle,rgba(160,100,255,0.4),rgba(100,150,255,0.2),transparent_70%)] blur-[15px] pointer-events-none opacity-80 group-hover:opacity-100 transition-opacity" />
          </a>
        </div>
      </div>
    </section>
  );
}
