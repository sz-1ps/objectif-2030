import React from "react";
import MapMorocco from "./MapMorocco";
import { Problem } from "../types";
import { translations, Language } from "../translations";
import { motion } from "motion/react";
import { Target, Heart, Landmark, Sparkles, AlertCircle } from "lucide-react";

interface HomeViewProps {
  problems: Problem[];
  onSelectRegionForFilter: (regionId: string) => void;
  onSelectRegionForReport: (regionId: string) => void;
  onNavigateToReport: () => void;
  lang: Language;
}

export default function HomeView({
  problems,
  onSelectRegionForFilter,
  onSelectRegionForReport,
  onNavigateToReport,
  lang,
}: HomeViewProps) {
  const t = translations[lang];

  // Aggregate stats
  const totalReports = problems.length;
  const totalLikes = problems.reduce((sum, p) => sum + p.likes, 0);
  const averageAge = totalReports > 0 
    ? Math.round(problems.reduce((sum, p) => sum + p.age, 0) / totalReports) 
    : 0;
  const minorsCount = problems.filter((p) => p.age < 18).length;
  const majorsCount = problems.filter((p) => p.age >= 18).length;

  return (
    <div className="space-y-12">
      {/* Hero Header in Geometric Balance Theme */}
      <div className="relative overflow-hidden rounded-md bg-white border-4 border-maroc-dark p-8 lg:p-12 shadow-[8px_8px_0px_0px_#C1272D] text-slate-900">
        {/* Geometric accent bar on top */}
        <div className="absolute top-0 left-0 right-0 h-2 bg-maroc-green" />

        <div className="relative max-w-4xl space-y-6">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 bg-maroc-green text-white text-[10px] font-bold tracking-widest uppercase rounded-sm"
          >
            <Sparkles className="w-3.5 h-3.5" />
            {t.hero_tag}
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tighter uppercase font-display text-maroc-dark"
          >
            {lang === "ar" ? "هدف" : lang === "en" ? "OBJECTIVE" : "OBJECTIF"}{" "}
            <span className="text-maroc-red">2030</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-sm sm:text-base text-slate-600 leading-relaxed font-sans max-w-2xl"
          >
            {t.hero_desc}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-wrap gap-4 pt-2"
          >
            <button
              onClick={onNavigateToReport}
              className="px-6 py-3.5 bg-maroc-red hover:bg-[#A11D23] text-white font-extrabold text-xs uppercase tracking-widest rounded-sm border-2 border-maroc-dark shadow-[4px_4px_0px_0px_#1A1A1A] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] transition-all duration-150 flex items-center gap-2 cursor-pointer"
            >
              <AlertCircle className="w-4 h-4 text-white" />
              {t.hero_action}
            </button>
          </motion.div>
        </div>
      </div>

      {/* Mission / Concept Section (Geometric & Balanced) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div
          whileHover={{ y: -2 }}
          className="bg-white border-2 border-maroc-dark rounded-md p-6 shadow-[6px_6px_0px_0px_#006233] flex flex-col justify-between"
        >
          <div>
            <div className="w-10 h-10 rounded-sm bg-maroc-green text-white flex items-center justify-center border-2 border-maroc-dark mb-4">
              <Target className="w-5 h-5" />
            </div>
            <h3 className="text-sm font-black text-maroc-dark uppercase tracking-wider">{t.mission_title}</h3>
            <p className="text-xs text-slate-600 mt-2 leading-relaxed">
              {t.mission_desc}
            </p>
          </div>
        </motion.div>

        <motion.div
          whileHover={{ y: -2 }}
          className="bg-white border-2 border-maroc-dark rounded-md p-6 shadow-[6px_6px_0px_0px_#C1272D] flex flex-col justify-between"
        >
          <div>
            <div className="w-10 h-10 rounded-sm bg-maroc-red text-white flex items-center justify-center border-2 border-maroc-dark mb-4">
              <Heart className="w-5 h-5" />
            </div>
            <h3 className="text-sm font-black text-maroc-dark uppercase tracking-wider">{t.solidarity_title}</h3>
            <p className="text-xs text-slate-600 mt-2 leading-relaxed">
              {t.solidarity_desc}
            </p>
          </div>
        </motion.div>

        <motion.div
          whileHover={{ y: -2 }}
          className="bg-white border-2 border-maroc-dark rounded-md p-6 shadow-[6px_6px_0px_0px_#1A1A1A] flex flex-col justify-between"
        >
          <div>
            <div className="w-10 h-10 rounded-sm bg-maroc-dark text-white flex items-center justify-center border-2 border-maroc-dark mb-4">
              <Landmark className="w-5 h-5" />
            </div>
            <h3 className="text-sm font-black text-maroc-dark uppercase tracking-wider">{t.impact_title}</h3>
            <p className="text-xs text-slate-600 mt-2 leading-relaxed">
              {t.impact_desc}
            </p>
          </div>
        </motion.div>
      </div>

      {/* Global Live Statistics */}
      <div className="bg-white border-2 border-maroc-dark rounded-md p-6 shadow-[6px_6px_0px_0px_#E2E8F0]">
        <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-6">
          {t.stats_title}
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="border-l-4 border-maroc-green pl-4">
            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{t.stat_reports}</div>
            <div className="text-3xl font-black text-maroc-dark mt-1 font-display">
              {totalReports}
            </div>
          </div>
          <div className="border-l-4 border-maroc-red pl-4">
            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{t.stat_likes}</div>
            <div className="text-3xl font-black text-maroc-dark mt-1 font-display">
              ❤️ {totalLikes}
            </div>
          </div>
          <div className="border-l-4 border-maroc-dark pl-4">
            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{t.stat_avg_age}</div>
            <div className="text-3xl font-black text-maroc-dark mt-1 font-display">
              {averageAge} <span className="text-xs font-normal">{t.stat_years}</span>
            </div>
            {totalReports > 0 && (
              <div className="text-[10px] text-slate-500 font-bold mt-1.5 whitespace-nowrap" style={{ direction: lang === "ar" ? "rtl" : "ltr" }}>
                {lang === "ar" 
                  ? `قاصرون: ${minorsCount} | بالغون: ${majorsCount}` 
                  : lang === "en" 
                    ? `Minors: ${minorsCount} | Adults: ${majorsCount}` 
                    : `Mineurs: ${minorsCount} | Majeurs: ${majorsCount}`}
              </div>
            )}
          </div>
          <div className="border-l-4 border-maroc-green pl-4">
            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{t.stat_regions}</div>
            <div className="text-3xl font-black text-maroc-dark mt-1 font-display">
              12 / 12
            </div>
          </div>
        </div>
      </div>

      {/* The Interactive Map Component */}
      <div className="space-y-4">
        <div>
          <h2 className="text-xl font-black text-maroc-dark uppercase tracking-wider font-display">
            {t.map_section_title}
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            {t.map_section_desc}
          </p>
        </div>
        
        <div className="bg-white border-2 border-maroc-dark rounded-md p-6 shadow-[6px_6px_0px_0px_#1A1A1A]">
          <MapMorocco
            problems={problems}
            onSelectRegionForFilter={onSelectRegionForFilter}
            onSelectRegionForReport={onSelectRegionForReport}
            lang={lang}
          />
        </div>
      </div>
    </div>
  );
}
