import { motion } from "framer-motion";
import { content } from "@/content";
import { Treemap, type TreemapNode } from "@/components/arc/treemap/treemap";

const treemapData: TreemapNode = {
  id: "purwobinangun",
  label: "Purwobinangun",
  children: content.tim.klaster.map((k, i) => ({
    id: "kelompok-" + (i + 1),
    label: k.name,
    children: k.members.map(m => ({ id: m.name.toLowerCase(), label: m.name, value: m.jiwa })),
  })),
};

export default function Pricing06Kelo({ className }: { className?: string }) {
  return (
    <>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />

      <section id="tim" className={"w-full px-0 py-16 md:py-20 bg-[hsl(var(--background))] font-body overflow-hidden relative " + (className || "")}>
        {/* UPPER TEXT BLOCK */}
        <div className="text-center px-6 mb-10 relative z-10">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="font-sans font-semibold text-[32px] sm:text-[40px] md:text-[48px] text-[hsl(var(--foreground))] leading-[1.08] md:leading-[1.04] tracking-tight"
          >
            {content.sectionHeadings.tim.heading}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="mt-4 text-sm md:text-base text-[hsl(var(--foreground-dim))] font-body"
          >
            {content.sectionHeadings.tim.subheading}
          </motion.p>
        </div>

        {/* TREEMAP PANEL */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="mx-4 md:mx-10 lg:mx-auto max-w-[1200px] min-w-0 rounded-[20px] bg-white border border-[#eaebea] shadow-[var(--shadow-panel)] p-4 md:p-8"
        >
          <Treemap
            data={treemapData}
            label="Penduduk per padukuhan"
            formatValue={(v) => v.toLocaleString("id-ID") + " jiwa"}
            height={440}
          />

          <div className="mt-6 flex flex-wrap justify-center gap-3">
            {content.tim.klaster.map((k) => (
              <span
                key={k.name}
                className="rounded-full border border-[#eaebea] px-3 py-1.5 text-[13px] text-[#555]"
              >
                {k.name}: {k.tagline}
              </span>
            ))}
          </div>

          <p className="mt-4 text-center text-[12px] text-[#898989]">
            Klik kelompok untuk memperbesar. Sumber: purwobinangun.desa.id/data-wilayah
          </p>
        </motion.div>
      </section>
    </>
  );
}
