import { useState } from "react";
import { MapPin } from "lucide-react";
import { content } from "@/content";
import type { Program } from "@/content";
import { mapPoints } from "@/data/wilayah";

const DEFAULT_QUERY = "Purwobinangun, Pakem, Sleman, Daerah Istimewa Yogyakarta";
const DEFAULT_ZOOM = 13;
const POINT_ZOOM = 16;

export default function Integration01Kelo({ className }: { className?: string }) {
  // Several potensi share one map point (e.g. UMKM at the kantor), so the selection tracks the item, not the point.
  const [activeTitle, setActiveTitle] = useState<string | null>(null);

  const activeProgram = content.programs.find((p) => p.title === activeTitle);
  const activePoint = mapPoints.find((p) => p.id === activeProgram?.pointId) ?? null;
  const query = activePoint ? `${activePoint.lat},${activePoint.lng}` : DEFAULT_QUERY;
  const zoom = activePoint ? POINT_ZOOM : DEFAULT_ZOOM;
  const mapSrc = `https://maps.google.com/maps?q=${encodeURIComponent(query)}&z=${zoom}&hl=id&output=embed`;
  const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;

  const selectProgram = (item: Program) => {
    if (!item.pointId) return;
    const point = mapPoints.find((p) => p.id === item.pointId);
    if (!point) return;
    setActiveTitle(item.title);
  };

  return (
    <>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" crossOrigin="anonymous" />

      <section id="program" className={"bg-white py-14 md:py-20 px-4 md:px-20 font-sans overflow-hidden " + (className || "")}>
        <div className="max-w-[1200px] mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-8 md:mb-10">
            <div className="flex-1">
              <h2 className="font-semibold text-[32px] sm:text-4xl md:text-[42px] text-[#101010] mb-2 leading-tight">
                {content.sectionHeadings.program.heading}
              </h2>
              <p className="text-[15px] text-[#888889]">Peta wilayah dan potensi Kalurahan Purwobinangun</p>
            </div>
          </div>

          <div className="grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-6">
            <div className="order-1 lg:order-2 flex flex-col gap-2">
              <div className="relative z-0 h-[260px] sm:h-[360px] lg:h-[560px] rounded-[20px] overflow-hidden border border-[#eaebea]">
                <iframe
                  key={mapSrc}
                  src={mapSrc}
                  title={activePoint ? activePoint.name : "Peta Kalurahan Purwobinangun"}
                  className="w-full h-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />

                {activePoint && (
                  <button
                    type="button"
                    onClick={() => setActiveTitle(null)}
                    className="absolute top-3 left-3 z-10 flex min-h-[44px] items-center rounded-full bg-white/90 px-4 text-[12px] font-semibold text-[#00bc7c] shadow cursor-pointer"
                  >
                    Tampilkan seluruh desa
                  </button>
                )}
              </div>

              <a
                href={mapsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="self-end flex min-h-[44px] items-center text-[12px] text-[#00bc7c] font-semibold hover:underline"
              >
                Buka di Google Maps ↗
              </a>
            </div>

            <div className="order-2 lg:order-1 flex gap-2 -mx-4 px-4 pb-1 overflow-x-auto scroll-px-4 snap-x snap-mandatory md:mx-0 md:scroll-px-0 md:px-0 md:pb-0 md:flex-col md:gap-3 md:overflow-visible md:snap-none lg:max-h-[560px] lg:overflow-y-auto lg:pr-1">
              {content.programs.map((item) => {
                const isActive = item.pointId !== undefined && activeTitle === item.title;
                const card = (
                  <>
                    <h3 className={"whitespace-nowrap text-[14px] font-semibold md:whitespace-normal md:text-[15px] md:font-bold " + (isActive ? "text-white md:text-[#101010]" : "text-[#101010]")}>{item.title}</h3>
                    <span className="hidden self-start rounded-full bg-[#00bc7c]/10 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 md:block">
                      {item.klaster}
                    </span>
                    <p className="hidden text-[13px] text-[#888889] leading-[1.5] md:block">{item.description}</p>
                    {item.lokasi && (
                      <span className="mt-1 hidden text-[12px] text-[#898989] md:block">Lokasi: {item.lokasi}</span>
                    )}
                    {item.pointId && (
                      <span className="mt-1 hidden items-center gap-1 text-[12px] font-semibold text-[#00bc7c] md:flex">
                        <MapPin className="h-3.5 w-3.5" strokeWidth={2} />
                        Lihat di peta
                      </span>
                    )}
                  </>
                );

                if (item.pointId) {
                  return (
                    <button
                      key={item.title}
                      type="button"
                      onClick={() => selectProgram(item)}
                      className={
                        "shrink-0 snap-start min-h-[44px] rounded-full border px-4 py-2 text-left flex items-center gap-2 transition-colors cursor-pointer hover:border-[#00bc7c]/60 md:w-full md:min-h-0 md:shrink md:rounded-[14px] md:p-5 md:flex-col md:items-stretch md:gap-2 " +
                        (isActive ? "border-[#00bc7c] bg-[#00bc7c] md:bg-[#00bc7c]/5" : "border-[#eaeaea] bg-[#f9f9f9]")
                      }
                    >
                      {card}
                    </button>
                  );
                }

                return (
                  <div
                    key={item.title}
                    className="shrink-0 snap-start min-h-[44px] rounded-full border border-[#eaeaea] bg-[#f9f9f9] px-4 py-2 flex items-center gap-2 md:w-full md:min-h-0 md:shrink md:rounded-[14px] md:p-5 md:flex-col md:items-stretch md:gap-2"
                  >
                    {card}
                  </div>
                );
              })}
            </div>
          </div>

          <p className="mt-4 text-[12px] leading-relaxed text-[#898989]">
            Peta: Google Maps. Titik lokasi potensi: situs resmi purwobinangun.desa.id dan OpenStreetMap.
          </p>
        </div>
      </section>
    </>
  );
}
