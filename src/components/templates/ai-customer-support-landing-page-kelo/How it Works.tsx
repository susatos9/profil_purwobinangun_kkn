import { useRef, useState, type KeyboardEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { content } from "@/content";
import { LineChart, type LineChartDatum, type LineChartSeries } from "@/components/arc/line-chart/line-chart";

const AXIS_MIN = 1945;
const AXIS_MAX = 2026;
const TICKS = [1970, 1990];

const { milestones, populasi, ctaPrimary, ctaSecondary } = content.alur;

// The Arc chart always starts its axis at zero, so it plots growth since the first count; the readout shows the full population.
const BASE = populasi[0]?.jiwa ?? 0;
const BASE_YEAR = populasi[0]?.year ?? 2018;
const POP_SERIES: LineChartSeries[] = [{ key: "jiwa", label: `Pertambahan sejak ${BASE_YEAR}` }];
const POP_DATA: LineChartDatum[] = populasi.map((point) => ({
  key: String(point.year),
  label: String(point.year),
  axisLabel: String(point.year),
  values: { jiwa: point.jiwa - BASE },
}));
const POP_SOURCES = Array.from(new Set(populasi.map((point) => point.source))).join("; ");
const CURRENT_JIWA = Number(content.profil.geografis.stats[0]?.value.replace(/\D/g, "") ?? 0);

const formatNumber = (value: number) => value.toLocaleString("id-ID");
const formatChange = (value: number) => (value > 0 ? "+" : "") + formatNumber(value);
const toPercent = (at: number) => ((at - AXIS_MIN) / (AXIS_MAX - AXIS_MIN)) * 100;

const fadeSlide = {
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -8 },
  transition: { duration: 0.3, ease: "easeOut" as const },
};

export default function HowItWorks01Kelo({ className }: { className?: string }) {
  const [activeIndex, setActiveIndex] = useState(milestones.length - 1);
  const [hovered, setHovered] = useState<{ label: string; jiwa: number } | null>(null);
  const buttonRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const lastIndex = milestones.length - 1;
  const active = milestones[activeIndex];

  const moveTo = (index: number) => {
    setActiveIndex(Math.min(Math.max(index, 0), lastIndex));
  };

  const handleTrackKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    const next = Math.min(Math.max(activeIndex + (event.key === "ArrowRight" ? 1 : -1), 0), lastIndex);
    setActiveIndex(next);
    buttonRefs.current[next]?.focus();
  };

  const handleActiveChange = (_index: number | null, datum: LineChartDatum | null) => {
    const point = datum ? populasi.find((p) => String(p.year) === datum.key) : undefined;
    setHovered(datum ? { label: datum.label + (point ? " · " + point.source : ""), jiwa: (datum.values.jiwa ?? 0) + BASE } : null);
  };

  // At rest the readout shows the current figure from the Profil Desa section, so the page quotes one number for today.
  const readout = hovered ?? { label: "Saat ini · " + content.profil.geografis.source, jiwa: CURRENT_JIWA };

  if (!active) return null;

  const activePercent = toPercent(active.at);

  return (
    <>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />

      <section id="alur" className={"w-full px-4 md:px-12 lg:px-20 py-16 md:py-24 bg-white relative overflow-hidden " + (className || "")}>
        {/* Decorative Background Elements */}
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden">
          <motion.div
            animate={{
              y: [0, -20, 0],
              rotate: [0, 5, 0],
            }}
            transition={{ duration: 8, repeat: Infinity as number, ease: "easeInOut" as const }}
            className="absolute -top-24 -left-24 w-96 h-96 bg-[#00bc7c]/5 rounded-full blur-3xl"
          />
          <motion.div
            animate={{
              y: [0, 20, 0],
              rotate: [0, -5, 0],
            }}
            transition={{ duration: 10, repeat: Infinity as number, ease: "easeInOut" as const, delay: 1 }}
            className="absolute -bottom-24 -right-24 w-96 h-96 bg-[#00bc7c]/5 rounded-full blur-3xl"
          />
        </div>

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" as const }}
          viewport={{ once: true }}
          className="text-center mb-12 md:mb-20 flex flex-col items-center gap-4 relative z-10"
        >
          <h2 className="font-bold text-[32px] sm:text-[40px] md:text-[48px] text-center leading-[1.1] max-w-2xl">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="block"
            >
              {content.sectionHeadings.alur.heading}
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="block"
            >
              {content.sectionHeadings.alur.subheading}
            </motion.span>
          </h2>
        </motion.div>

        <div className="mx-auto w-full max-w-[1200px] relative z-10">
          {/* Timeline Axis */}
          <div className="px-6 md:px-14">
            <div
              role="group"
              aria-label="Linimasa sejarah kalurahan"
              onKeyDown={handleTrackKeyDown}
              className="relative h-[120px]"
            >
              <div className="absolute inset-x-0 top-1/2 h-[2px] -translate-y-1/2 rounded-full bg-[#eaebea]" />
              <motion.div
                initial={false}
                animate={{ width: activePercent + "%" }}
                transition={{ duration: 0.5, ease: "easeOut" as const }}
                className="absolute left-0 top-1/2 h-[2px] -translate-y-1/2 rounded-full bg-[#00bc7c]"
              />

              {TICKS.map((year) => (
                <div
                  key={year}
                  className="pointer-events-none absolute top-1/2 hidden h-0 w-0 md:block"
                  style={{ left: toPercent(year) + "%" }}
                >
                  <span className="absolute left-0 top-0 h-2 w-px -translate-x-1/2 -translate-y-1/2 bg-[#cfd0cf]" />
                  <span className="absolute left-0 top-3 -translate-x-1/2 whitespace-nowrap text-[11px] text-[#b0b0b0]">
                    {year}
                  </span>
                </div>
              ))}

              {milestones.map((milestone, index) => {
                const isActive = index === activeIndex;
                const above = index % 2 === 0;
                return (
                  <button
                    key={milestone.id}
                    ref={(el) => {
                      buttonRefs.current[index] = el;
                    }}
                    type="button"
                    onClick={() => moveTo(index)}
                    aria-label={milestone.year + ": " + milestone.title}
                    aria-current={isActive ? "step" : undefined}
                    className="absolute top-1/2 flex h-11 w-11 md:h-6 md:w-6 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full outline-none focus-visible:ring-2 focus-visible:ring-[#00bc7c]/50"
                    style={{ left: toPercent(milestone.at) + "%" }}
                  >
                    <span
                      className={
                        "block rounded-full transition-all duration-300 " +
                        (isActive
                          ? "h-5 w-5 bg-[#00bc7c] ring-4 ring-[#00bc7c]/20"
                          : "h-3.5 w-3.5 border-2 border-[#00bc7c] bg-white")
                      }
                    />
                    <span
                      className={
                        "absolute left-1/2 -translate-x-1/2 whitespace-nowrap text-[12px] font-semibold transition-colors duration-300 " +
                        (above ? "bottom-full mb-2 " : "top-full mt-2 ") +
                        (isActive ? "text-[#101010]" : "hidden text-[#898989] md:block")
                      }
                    >
                      {milestone.year}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Detail Card */}
          <div className="mt-10 overflow-hidden rounded-[24px] border border-[#eaebea] bg-white">
            <div className="grid md:grid-cols-2">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={active.id}
                  {...fadeSlide}
                  className="relative h-[240px] min-h-[240px] sm:h-[260px] sm:min-h-[320px] md:h-auto"
                >
                  <img
                    src={active.image}
                    alt={active.imageAlt}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                  <span className="absolute left-5 top-5 rounded-full bg-white px-3 py-1 text-[12px] font-semibold text-[#101010] shadow-sm">
                    {active.year}
                  </span>
                </motion.div>
              </AnimatePresence>

              <div className="flex flex-col p-6 md:p-8">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-[12px] font-semibold text-[#898989]">
                    {activeIndex + 1} / {milestones.length}
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      aria-label="Sebelumnya"
                      disabled={activeIndex === 0}
                      onClick={() => moveTo(activeIndex - 1)}
                      className="flex h-11 w-11 items-center justify-center rounded-full border border-[#eaebea] bg-white text-[#101010] transition-colors hover:bg-[#f6f7f6] disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      aria-label="Berikutnya"
                      disabled={activeIndex === lastIndex}
                      onClick={() => moveTo(activeIndex + 1)}
                      className="flex h-11 w-11 items-center justify-center rounded-full border border-[#eaebea] bg-white text-[#101010] transition-colors hover:bg-[#f6f7f6] disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      <ChevronRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                <AnimatePresence mode="wait" initial={false}>
                  <motion.div key={active.id} {...fadeSlide} className="mt-6 flex flex-1 flex-col gap-4">
                    <h3 className="text-[22px] md:text-[26px] font-bold leading-tight text-[#101010] break-words">{active.title}</h3>
                    <p className="text-[15px] leading-[1.7] text-[#555]">{active.description}</p>
                    <div className="mt-auto grid grid-cols-2 gap-3 pt-2">
                      {active.stats.map((stat) => (
                        <div key={stat.label} className="rounded-[14px] bg-[#f6f7f6] p-4">
                          <p className="text-[22px] font-bold leading-tight text-[#101010]">{stat.value}</p>
                          <p className="mt-1 text-[12px] text-[#898989]">{stat.label}</p>
                        </div>
                      ))}
                    </div>
                    <p className="text-[11px] text-[#b0b0b0]">{"Sumber: " + active.source}</p>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* Population Graph */}
          <div className="mt-8 rounded-[24px] border border-[#eaebea] bg-white p-6 md:p-8">
            <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
              <div>
                <h3 className="text-[20px] font-bold text-[#101010]">Pertumbuhan penduduk</h3>
                <p className="mt-1 text-[13px] text-[#898989]">
                  Pertambahan penduduk Purwobinangun sejak {BASE_YEAR} ({formatNumber(BASE)} jiwa)
                </p>
              </div>
              {readout && (
                <div className="md:text-right">
                  <p className="text-[24px] md:text-[28px] font-bold leading-tight text-[#101010]">
                    {formatNumber(readout.jiwa) + " jiwa"}
                  </p>
                  <p className="text-[12px] text-[#898989]">{readout.label}</p>
                </div>
              )}
            </div>

            <div className="mt-6">
              <LineChart
                label={`Pertambahan penduduk sejak ${BASE_YEAR}`}
                data={POP_DATA}
                series={POP_SERIES}
                unit="jiwa"
                height={240}
                curve="linear"
                categoryLabel="Tahun"
                formatValue={formatChange}
                formatTick={formatChange}
                legend={false}
                onActiveChange={handleActiveChange}
              />
            </div>

            <p className="mt-4 text-[11px] leading-relaxed text-[#b0b0b0]">
              {"Sumber grafik: " + POP_SOURCES + ". Data 2019 dan 2024 tidak tersedia."}
              <br />
              {"Angka saat ini (" + formatNumber(CURRENT_JIWA) + " jiwa) mengikuti Profil Desa: "}
              <a
                href={content.profil.geografis.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-2 hover:text-[#00bc7c]"
              >
                {content.profil.geografis.source}
              </a>
              {". Angka BPS/Dukcapil dihitung pada waktu dan cara berbeda, sehingga dapat berbeda."}
            </p>
          </div>
        </div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          viewport={{ once: true }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-12 md:mt-16 relative z-10"
        >
          <motion.a
            href="#program"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            className="w-full sm:w-auto rounded-full px-10 py-4 text-sm font-bold tracking-widest uppercase bg-[#00bc7c] text-white shadow-xl shadow-[#00bc7c]/20 hover:shadow-2xl hover:shadow-[#00bc7c]/30 transition-all duration-300 text-center"
          >
            {ctaPrimary}
          </motion.a>
          <motion.a
            href="#kabar"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            className="w-full sm:w-auto rounded-full px-10 py-4 text-sm font-bold tracking-widest uppercase bg-white text-gray-900 border border-gray-200 shadow-lg hover:shadow-xl transition-all duration-300 text-center"
          >
            {ctaSecondary}
          </motion.a>
        </motion.div>
      </section>
    </>
  );
}
