import React, { useState } from "react";
import { REGIONS, Problem } from "../types";
import { translations, Language, getProblemDescription } from "../translations";
import { motion, AnimatePresence } from "motion/react";
import { AlertTriangle, MapPin, Eye, ArrowRight, Sparkles } from "lucide-react";

interface MapMoroccoProps {
  problems: Problem[];
  onSelectRegionForFilter: (regionId: string) => void;
  onSelectRegionForReport: (regionId: string) => void;
  lang: Language;
}

// Precise percentage-based coordinates on the official, unified vertical map of Morocco
// (Aspect ratio of the official regions image is perfectly suited for these pins)
const MAP_COORDINATES: { [key: string]: { top: string; left: string; num: number } } = {
  "tanger-tetouan-al-hoceima": { top: "6%", left: "68%", num: 1 },
  "oriental": { top: "16%", left: "82%", num: 2 },
  "fes-meknes": { top: "14%", left: "69%", num: 3 },
  "rabat-sale-kenitra": { top: "11%", left: "57%", num: 4 },
  "beni-mellal-khenifra": { top: "21%", left: "58%", num: 5 },
  "casablanca-settat": { top: "18%", left: "48%", num: 6 },
  "marrakech-safi": { top: "26%", left: "44%", num: 7 },
  "draa-tafilalet": { top: "27%", left: "64%", num: 8 },
  "souss-massa": { top: "38%", left: "42%", num: 9 },
  "guelmim-oued-noun": { top: "49%", left: "33%", num: 10 },
  "laayoune-sakia-el-hamra": { top: "65%", left: "24%", num: 11 },
  "dakhla-oued-ed-dahab": { top: "85%", left: "15%", num: 12 },
};

export default function MapMorocco({
  problems,
  onSelectRegionForFilter,
  onSelectRegionForReport,
  lang,
}: MapMoroccoProps) {
  const [hoveredRegionId, setHoveredRegionId] = useState<string | null>(null);
  const [selectedRegionId, setSelectedRegionId] = useState<string | null>(null);

  const t = translations[lang];

  // Calculate problem count per region
  const getRegionCount = (regionId: string) => {
    return problems.filter((p) => p.regionId === regionId).length;
  };

  // Get total likes in a region
  const getRegionLikes = (regionId: string) => {
    return problems
      .filter((p) => p.regionId === regionId)
      .reduce((sum, p) => sum + p.likes, 0);
  };

  const activeRegionId = hoveredRegionId || selectedRegionId;
  const activeRegion = activeRegionId ? REGIONS[activeRegionId] : null;
  const activeCount = activeRegionId ? getRegionCount(activeRegionId) : 0;
  const activeLikes = activeRegionId ? getRegionLikes(activeRegionId) : 0;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch bg-white rounded-sm p-4 lg:p-6 border-2 border-maroc-dark">
      
      {/* MAP & LIST CONTAINER (lg:col-span-7) */}
      <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-12 gap-4">
        
        {/* Interactive Visual Map (md:col-span-7) */}
        <div className="md:col-span-7 flex flex-col items-center justify-center relative bg-slate-50 border-2 border-maroc-dark rounded-sm p-4 overflow-hidden h-[540px]">
          
          {/* Top Info Tag */}
          <div className="absolute top-3 left-3 text-slate-400 flex items-center gap-1.5 font-mono text-[9px] tracking-widest uppercase z-20 select-none">
            <Sparkles className="w-3.5 h-3.5 text-maroc-red animate-pulse" />
            {t.map_interactive}
          </div>

          {/* Bottom Left: Official Tag */}
          <div className="absolute bottom-3 left-3 bg-white/95 px-2 py-1 border-2 border-maroc-dark text-[8px] font-black text-slate-500 uppercase tracking-widest z-20 shadow-[1px_1px_0px_0px_#1A1A1A] select-none">
            {lang === "ar" ? "خريطة رسمية موحدة" : lang === "en" ? "Official Unified Map" : "Carte Officielle Unifiée"}
          </div>

          {/* Bottom Right: Density Indicator */}
          <div className="absolute bottom-3 right-3 bg-white/95 p-2 rounded-sm border-2 border-maroc-dark text-[8px] space-y-1 shadow-[2px_2px_0px_0px_#1A1A1A] font-sans text-slate-700 z-20 select-none">
            <div className="font-black uppercase tracking-wider text-slate-900 text-[8px] mb-1">{t.map_density_title}</div>
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 bg-maroc-red border border-maroc-dark rounded-xs"></span>
              <span>{t.map_density_high}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 bg-white border border-maroc-dark rounded-xs"></span>
              <span>{t.map_density_low}</span>
            </div>
          </div>

          {/* Aspect-wrapped Map Image & Pins */}
          <div className="relative h-full max-h-[480px] aspect-[400/555] max-w-full flex items-center justify-center p-1">
            <img
              src="/api/map-image"
              alt="Carte Officielle du Royaume du Maroc"
              className="h-full w-auto object-contain select-none pointer-events-none rounded-sm transition-all duration-300"
            />

            {/* Interactive Overlay Pins */}
            {Object.entries(MAP_COORDINATES).map(([id, coords]) => {
              const count = getRegionCount(id);
              const isSelected = selectedRegionId === id;
              const isHovered = hoveredRegionId === id;
              const isActive = isSelected || isHovered;

              return (
                <button
                  key={id}
                  style={{ top: coords.top, left: coords.left }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 z-10 group cursor-pointer transition-all duration-300 focus:outline-none"
                  onMouseEnter={() => setHoveredRegionId(id)}
                  onMouseLeave={() => setHoveredRegionId(null)}
                  onClick={() => setSelectedRegionId(id === selectedRegionId ? null : id)}
                >
                  {/* Glowing Pulse for regions with active problems */}
                  {count > 0 && (
                    <span className="absolute inline-flex h-8 w-8 -top-1.5 -left-1.5 rounded-full bg-maroc-red/30 animate-ping pointer-events-none" />
                  )}

                  {/* Main Pin button */}
                  <div
                    className={`w-6 h-6 md:w-7 md:h-7 rounded-full flex items-center justify-center border-2 border-maroc-dark font-black text-[10px] md:text-xs transition-all duration-200 shadow-[2px_2px_0px_0px_rgba(26,26,26,0.3)] ${
                      isActive 
                        ? "scale-125 bg-maroc-dark text-white ring-4 ring-white shadow-md"
                        : count > 0 
                          ? "bg-maroc-red text-white hover:scale-110" 
                          : "bg-white text-maroc-dark hover:bg-slate-100 hover:scale-110"
                    }`}
                  >
                    {coords.num}
                  </div>

                  {/* Mini floating pill for report count */}
                  {count > 0 && !isActive && (
                    <span className="absolute -top-1.5 -right-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-maroc-dark border border-white text-[8px] font-black text-white">
                      {count}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Sidebar Region Selector List (md:col-span-5) */}
        <div className="md:col-span-5 flex flex-col h-[540px] bg-slate-50 border-2 border-maroc-dark rounded-sm p-3">
          <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2.5 flex items-center justify-between border-b-2 border-slate-200 pb-1.5 select-none">
            <span>{lang === "ar" ? "الجهات الـ12 للمملكة" : lang === "en" ? "The 12 Regions" : "Les 12 Régions"}</span>
            <span className="bg-maroc-dark text-white px-1.5 py-0.5 rounded-sm font-mono text-[9px]">1-12</span>
          </div>
          
          <div className="flex-1 overflow-y-auto space-y-1.5 pr-1 scrollbar-thin">
            {Object.entries(MAP_COORDINATES).map(([id, coords]) => {
              const region = REGIONS[id];
              const count = getRegionCount(id);
              const isSelected = selectedRegionId === id;
              const isHovered = hoveredRegionId === id;

              let colorBg = "bg-slate-500";
              if (id === "tanger-tetouan-al-hoceima") colorBg = "bg-emerald-500";
              else if (id === "oriental") colorBg = "bg-amber-500";
              else if (id === "fes-meknes") colorBg = "bg-teal-500";
              else if (id === "rabat-sale-kenitra") colorBg = "bg-cyan-500";
              else if (id === "casablanca-settat") colorBg = "bg-indigo-500";
              else if (id === "beni-mellal-khenifra") colorBg = "bg-sky-500";
              else if (id === "marrakech-safi") colorBg = "bg-orange-500";
              else if (id === "draa-tafilalet") colorBg = "bg-rose-500";
              else if (id === "souss-massa") colorBg = "bg-pink-500";
              else if (id === "guelmim-oued-noun") colorBg = "bg-purple-500";
              else if (id === "laayoune-sakia-el-hamra") colorBg = "bg-violet-500";
              else if (id === "dakhla-oued-ed-dahab") colorBg = "bg-fuchsia-500";

              // Localized regional name
              const displayName = lang === "ar" ? (
                id === "tanger-tetouan-al-hoceima" ? "طنجة-تطوان-الحسيمة" :
                id === "oriental" ? "الشرق" :
                id === "fes-meknes" ? "فاس-مكناس" :
                id === "rabat-sale-kenitra" ? "الرباط-سلا-القنيطرة" :
                id === "casablanca-settat" ? "الدار البيضاء-سطات" :
                id === "beni-mellal-khenifra" ? "بني ملال-خنيفرة" :
                id === "marrakech-safi" ? "مراكش-آسفي" :
                id === "draa-tafilalet" ? "درعة-تافيلالت" :
                id === "souss-massa" ? "سوس-ماسة" :
                id === "guelmim-oued-noun" ? "كلميم-واد نون" :
                id === "laayoune-sakia-el-hamra" ? "العيون-الساقية الحمراء" :
                id === "dakhla-oued-ed-dahab" ? "الداخلة-وادي الذهب" :
                region.name
              ) : lang === "en" ? (
                id === "tanger-tetouan-al-hoceima" ? "Tangier-Tetouan-Al Hoceima" :
                id === "oriental" ? "The Oriental" :
                id === "fes-meknes" ? "Fez-Meknes" :
                id === "rabat-sale-kenitra" ? "Rabat-Sale-Kenitra" :
                id === "casablanca-settat" ? "Casablanca-Settat" :
                id === "beni-mellal-khenifra" ? "Beni Mellal-Khenifra" :
                id === "marrakech-safi" ? "Marrakech-Safi" :
                id === "draa-tafilalet" ? "Draa-Tafilalet" :
                id === "souss-massa" ? "Souss-Massa" :
                id === "guelmim-oued-noun" ? "Guelmim-Oued Noun" :
                id === "laayoune-sakia-el-hamra" ? "Laayoune-Sakia El Hamra" :
                id === "dakhla-oued-ed-dahab" ? "Dakhla-Oued Ed-Dahab" :
                region.name
              ) : (
                region.name
              );

              return (
                <button
                  key={id}
                  className={`w-full text-left flex items-center justify-between p-2 rounded-sm border-2 transition-all duration-150 cursor-pointer focus:outline-none ${
                    isSelected
                      ? "border-maroc-dark bg-white shadow-[2px_2px_0px_0px_#1A1A1A] translate-y-[-1px] translate-x-[-1px]"
                      : isHovered
                        ? "border-slate-400 bg-slate-100"
                        : "border-transparent bg-transparent hover:bg-slate-100"
                  }`}
                  onMouseEnter={() => setHoveredRegionId(id)}
                  onMouseLeave={() => setHoveredRegionId(null)}
                  onClick={() => setSelectedRegionId(id === selectedRegionId ? null : id)}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    {/* Circle with number matching the map */}
                    <div className={`w-5.5 h-5.5 rounded-full flex items-center justify-center font-black text-[10px] text-white shrink-0 ${colorBg} border border-maroc-dark/20`}>
                      {coords.num}
                    </div>
                    <span className={`text-[11px] font-bold truncate ${isSelected ? "text-maroc-dark font-black" : "text-slate-700"}`}>
                      {displayName}
                    </span>
                  </div>

                  {/* Problems pill count */}
                  <span className={`text-[9px] font-black px-2 py-0.5 rounded-sm uppercase tracking-wider shrink-0 ${
                    count > 0
                      ? "bg-maroc-red text-white border border-maroc-red"
                      : "bg-slate-200 text-slate-500 border border-slate-300"
                  }`}>
                    {count} {lang === "ar" ? "بلاغ" : "défi"}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

      </div>

      {/* INFO DISPLAY & QUICK ACTIONS (lg:col-span-5) */}
      <div className="lg:col-span-5 flex flex-col h-full justify-between space-y-6">
        <AnimatePresence mode="wait">
          {activeRegion ? (
            <motion.div
              key={activeRegionId}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.2 }}
              className="space-y-5"
            >
              {/* Region Heading */}
              <div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-maroc-dark text-white mb-2.5 font-display text-[9px] font-black uppercase tracking-widest border-2 border-maroc-dark rounded-sm select-none">
                  <MapPin className="w-3.5 h-3.5 text-white" />
                  {t.map_selected_region}
                </span>
                <h3 className="text-2xl font-black text-maroc-dark leading-tight uppercase font-display tracking-tight">
                  {lang === "ar" ? (
                    activeRegionId === "tanger-tetouan-al-hoceima" ? "طنجة-تطوان-الحسيمة" :
                    activeRegionId === "oriental" ? "الشرق" :
                    activeRegionId === "fes-meknes" ? "فاس-مكناس" :
                    activeRegionId === "rabat-sale-kenitra" ? "الرباط-سلا-القنيطرة" :
                    activeRegionId === "casablanca-settat" ? "الدار البيضاء-سطات" :
                    activeRegionId === "beni-mellal-khenifra" ? "بني ملال-خنيفرة" :
                    activeRegionId === "marrakech-safi" ? "مراكش-آسفي" :
                    activeRegionId === "draa-tafilalet" ? "درعة-تافيلالت" :
                    activeRegionId === "souss-massa" ? "سوس-ماسة" :
                    activeRegionId === "guelmim-oued-noun" ? "كلميم-واد نون" :
                    activeRegionId === "laayoune-sakia-el-hamra" ? "العيون-الساقية الحمراء" :
                    activeRegionId === "dakhla-oued-ed-dahab" ? "الداخلة-وادي الذهب" :
                    activeRegion.name
                  ) : lang === "en" ? (
                    activeRegionId === "tanger-tetouan-al-hoceima" ? "Tangier-Tetouan-Al Hoceima" :
                    activeRegionId === "oriental" ? "The Oriental" :
                    activeRegionId === "fes-meknes" ? "Fez-Meknes" :
                    activeRegionId === "rabat-sale-kenitra" ? "Rabat-Sale-Kenitra" :
                    activeRegionId === "casablanca-settat" ? "Casablanca-Settat" :
                    activeRegionId === "beni-mellal-khenifra" ? "Beni Mellal-Khenifra" :
                    activeRegionId === "marrakech-safi" ? "Marrakech-Safi" :
                    activeRegionId === "draa-tafilalet" ? "Draa-Tafilalet" :
                    activeRegionId === "souss-massa" ? "Souss-Massa" :
                    activeRegionId === "guelmim-oued-noun" ? "Guelmim-Oued Noun" :
                    activeRegionId === "laayoune-sakia-el-hamra" ? "Laayoune-Sakia El Hamra" :
                    activeRegionId === "dakhla-oued-ed-dahab" ? "Dakhla-Oued Ed-Dahab" :
                    activeRegion.name
                  ) : (
                    activeRegion.name
                  )}
                </h3>
                <p className="text-xs text-slate-500 font-bold uppercase tracking-wider mt-1 select-none">
                  {t.map_capital_label}{" "}
                  <span className="text-maroc-dark">
                    {lang === "ar" ? (
                      activeRegionId === "tanger-tetouan-al-hoceima" ? "طنجة" :
                      activeRegionId === "oriental" ? "وجدة" :
                      activeRegionId === "fes-meknes" ? "فاس" :
                      activeRegionId === "rabat-sale-kenitra" ? "الرباط" :
                      activeRegionId === "casablanca-settat" ? "الدار البيضاء" :
                      activeRegionId === "beni-mellal-khenifra" ? "بني ملال" :
                      activeRegionId === "marrakech-safi" ? "مراكش" :
                      activeRegionId === "draa-tafilalet" ? "الرشيدية" :
                      activeRegionId === "souss-massa" ? "أكادير" :
                      activeRegionId === "guelmim-oued-noun" ? "كلميم" :
                      activeRegionId === "laayoune-sakia-el-hamra" ? "العيون" :
                      activeRegionId === "dakhla-oued-ed-dahab" ? "الداخلة" :
                      activeRegion.capital
                    ) : (
                      activeRegion.capital
                    )}
                  </span>
                </p>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-slate-50 border-2 border-maroc-dark rounded-sm p-4 shadow-[3px_3px_0px_0px_#1A1A1A]">
                  <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">{t.stat_reports}</div>
                  <div className="flex items-baseline gap-1.5 mt-1">
                    <span className="text-3xl font-black text-maroc-dark font-display">
                      {activeCount}
                    </span>
                    <span className="text-xs text-slate-400 font-bold uppercase tracking-wider">{lang === "ar" ? "نشط" : "actives"}</span>
                  </div>
                </div>
                <div className="bg-slate-50 border-2 border-maroc-dark rounded-sm p-4 shadow-[3px_3px_0px_0px_#1A1A1A]">
                  <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">{t.stat_likes}</div>
                  <div className="flex items-baseline gap-1.5 mt-1">
                    <span className="text-3xl font-black text-maroc-dark font-display">
                      {activeLikes}
                    </span>
                    <span className="text-xs text-slate-400 font-bold uppercase tracking-wider">{lang === "ar" ? "إجمالي" : "total"}</span>
                  </div>
                </div>
              </div>

              {/* Quick Summary list of problems for this region */}
              <div className="space-y-3">
                <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
                  <AlertTriangle className="w-3.5 h-3.5 text-maroc-red" />
                  {t.map_reports_preview}
                </h4>
                <div className="max-h-[160px] overflow-y-auto pr-1 space-y-2 scrollbar-thin">
                  {problems.filter((p) => p.regionId === activeRegionId).length === 0 ? (
                    <p className="text-xs text-slate-400 font-bold uppercase tracking-wider py-4 text-center border-2 border-dashed border-slate-200 rounded-sm">
                      {t.map_no_reports_yet}
                    </p>
                  ) : (
                    problems
                      .filter((p) => p.regionId === activeRegionId)
                      .map((p) => (
                        <div
                          key={p.id}
                          className="text-xs text-slate-700 bg-white border-2 border-maroc-dark rounded-sm p-3 shadow-[2px_2px_0px_0px_#1A1A1A] transition-all duration-200"
                        >
                          <div className="flex justify-between items-center mb-1 text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                            <span>{t.swipe_citoyen_age.replace("{age}", String(p.age))}</span>
                            <span className="font-black text-maroc-red">❤️ {p.likes}</span>
                          </div>
                          <p className="line-clamp-2 leading-relaxed font-bold">{getProblemDescription(p.id, p.description, lang)}</p>
                        </div>
                      ))
                  )}
                </div>
              </div>

              {/* Connected CTA Buttons */}
              <div className="pt-2 flex flex-col sm:flex-row gap-3">
                <button
                  onClick={() => onSelectRegionForReport(activeRegionId!)}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 text-xs uppercase tracking-widest font-black rounded-sm bg-maroc-red hover:bg-[#A11D23] text-white border-2 border-maroc-dark shadow-[4px_4px_0px_0px_#1A1A1A] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] transition-all duration-150 cursor-pointer"
                >
                  <AlertTriangle className="w-4 h-4 text-white" />
                  {t.map_btn_report}
                </button>
                <button
                  onClick={() => onSelectRegionForFilter(activeRegionId!)}
                  className="inline-flex items-center justify-center gap-1.5 px-5 py-3 text-xs uppercase tracking-widest font-black rounded-sm bg-maroc-green hover:bg-[#004e28] text-white border-2 border-maroc-dark shadow-[4px_4px_0px_0px_#1A1A1A] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] transition-all duration-150 cursor-pointer"
                >
                  <Eye className="w-4 h-4 text-white" />
                  {t.map_btn_filter}
                  <ArrowRight className="w-3.5 h-3.5 text-white animate-pulse" />
                </button>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="empty-state"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center text-center py-12 px-4 space-y-4"
            >
              <div className="w-20 h-20 rounded-sm bg-slate-50 border-2 border-maroc-dark flex items-center justify-center text-slate-400 shadow-inner">
                <MapPin className="w-8 h-8 text-maroc-red animate-bounce" />
              </div>
              <div>
                <h4 className="text-sm font-black text-maroc-dark uppercase tracking-wider font-display">{t.map_explore_title}</h4>
                <p className="text-xs text-slate-500 max-w-sm mt-1 leading-relaxed">
                  {t.map_explore_desc}
                </p>
              </div>
              <div className="bg-slate-50 border-2 border-maroc-dark rounded-sm p-4 flex gap-3 text-left max-w-sm text-xs text-slate-700">
                <Sparkles className="w-5 h-5 text-maroc-green shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-slate-800 uppercase tracking-widest text-[9px] block mb-0.5">{t.map_mission_badge}</span> {t.map_mission_text}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
