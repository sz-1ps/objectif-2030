import React, { useState } from "react";
import { Problem, REGIONS } from "../types";
import { translations, Language, getProblemDescription } from "../translations";
import { motion, AnimatePresence } from "motion/react";
import { Heart, ChevronRight, RefreshCw, AlertCircle, MapPin, Sparkles, User, Calendar, Trash2 } from "lucide-react";

interface SwipeViewProps {
  problems: Problem[];
  likedProblemIds: string[];
  createdProblemIds: string[];
  onLikeProblem: (id: string) => Promise<void>;
  onDeleteProblem: (id: string) => Promise<boolean>;
  onNavigateToReport: () => void;
  lang: Language;
}

export default function SwipeView({
  problems,
  likedProblemIds,
  createdProblemIds,
  onLikeProblem,
  onDeleteProblem,
  onNavigateToReport,
  lang,
}: SwipeViewProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedRegionId, setSelectedRegionId] = useState<string>("all");
  const [selectedAgeGroup, setSelectedAgeGroup] = useState<"all" | "minors" | "majors">("all");
  const [showHeartBurst, setShowHeartBurst] = useState(false);
  const [likedCardId, setLikedCardId] = useState<string | null>(null);

  const t = translations[lang];

  // Filter problems if a specific region or age group is chosen
  const filteredProblems = problems
    .filter((p) => selectedRegionId === "all" || p.regionId === selectedRegionId)
    .filter((p) => {
      if (selectedAgeGroup === "all") return true;
      if (selectedAgeGroup === "minors") return p.age < 18;
      if (selectedAgeGroup === "majors") return p.age >= 18;
      return true;
    });

  const activeProblem = filteredProblems[currentIndex];

  const handleNext = () => {
    if (currentIndex < filteredProblems.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      setCurrentIndex(filteredProblems.length); // Completed state
    }
  };

  const handleToggleLike = async () => {
    if (!activeProblem) return;
    const isCurrentlyLiked = likedProblemIds.includes(activeProblem.id);

    if (!isCurrentlyLiked) {
      // Show heart burst animation only when liking
      setShowHeartBurst(true);
      setLikedCardId(activeProblem.id);
      setTimeout(() => {
        setShowHeartBurst(false);
      }, 600);
    }

    await onLikeProblem(activeProblem.id);
  };

  const handleDelete = async () => {
    if (!activeProblem) return;
    if (window.confirm(t.delete_confirm)) {
      const ok = await onDeleteProblem(activeProblem.id);
      if (ok) {
        // Since it's removed, keep index valid or clamp it
        if (currentIndex >= filteredProblems.length - 1) {
          setCurrentIndex(Math.max(0, filteredProblems.length - 2));
        }
      }
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
  };

  const handleRegionChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedRegionId(e.target.value);
    setCurrentIndex(0); // Reset index
  };

  // Human date helper
  const formatDate = (isoStr: string) => {
    try {
      const d = new Date(isoStr);
      const locales = lang === "ar" ? "ar-MA" : lang === "en" ? "en-US" : "fr-FR";
      return d.toLocaleDateString(locales, { day: "numeric", month: "short" });
    } catch {
      return "Récemment";
    }
  };

  return (
    <div className="max-w-xl mx-auto space-y-6 text-slate-800">
      {/* Mini Region & Age Selectors for the Swipe View */}
      <div className="bg-white border-2 border-maroc-dark p-4 rounded-sm shadow-[4px_4px_0px_0px_#1A1A1A] flex flex-col md:flex-row justify-between items-stretch md:items-center gap-4">
        {/* Region Filter */}
        <div className="flex items-center gap-2 flex-1">
          <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-1.5 shrink-0">
            <MapPin className="w-3.5 h-3.5 text-maroc-green" />
            {lang === "ar" ? "الجهة:" : lang === "en" ? "Region:" : "Région:"}
          </span>
          <select
            value={selectedRegionId}
            onChange={handleRegionChange}
            className="w-full px-3 py-1.5 bg-white border-2 border-maroc-dark rounded-sm text-xs font-bold text-slate-800 outline-none cursor-pointer"
          >
            <option value="all">
              {lang === "ar" ? `جميع الجهات (${problems.length})` : lang === "en" ? `All regions (${problems.length})` : `Toutes les régions (${problems.length})`}
            </option>
            {Object.entries(REGIONS).map(([id, reg]) => {
              const count = problems.filter((p) => p.regionId === id).length;
              let localizedName = reg.name;
              if (lang === "ar") {
                if (id === "tanger-tetouan-al-hoceima") localizedName = "طنجة-تطوان-الحسيمة";
                else if (id === "oriental") localizedName = "الشرق";
                else if (id === "fes-meknes") localizedName = "فاس-مكناس";
                else if (id === "rabat-sale-kenitra") localizedName = "الرباط-سلا-القنيطرة";
                else if (id === "casablanca-settat") localizedName = "الدار البيضاء-سطات";
                else if (id === "beni-mellal-khenifra") localizedName = "بني ملال-خنيفرة";
                else if (id === "marrakech-safi") localizedName = "مراكش-آسفي";
                else if (id === "draa-tafilalet") localizedName = "درعة-تافيلالت";
                else if (id === "souss-massa") localizedName = "سوس-ماسة";
                else if (id === "guelmim-oued-noun") localizedName = "كلميم-واد نون";
                else if (id === "laayoune-sakia-el-hamra") localizedName = "العيون-الساقية الحمراء";
                else if (id === "dakhla-oued-ed-dahab") localizedName = "الداخلة-وادي الذهب";
              } else if (lang === "en") {
                if (id === "tanger-tetouan-al-hoceima") localizedName = "Tangier-Tetouan-Al Hoceima";
                else if (id === "oriental") localizedName = "The Oriental";
                else if (id === "fes-meknes") localizedName = "Fez-Meknes";
                else if (id === "rabat-sale-kenitra") localizedName = "Rabat-Sale-Kenitra";
                else if (id === "casablanca-settat") localizedName = "Casablanca-Settat";
                else if (id === "beni-mellal-khenifra") localizedName = "Beni Mellal-Khenifra";
                else if (id === "marrakech-safi") localizedName = "Marrakech-Safi";
                else if (id === "draa-tafilalet") localizedName = "Draa-Tafilalet";
                else if (id === "souss-massa") localizedName = "Souss-Massa";
                else if (id === "guelmim-oued-noun") localizedName = "Guelmim-Oued Noun";
                else if (id === "laayoune-sakia-el-hamra") localizedName = "Laayoune-Sakia El Hamra";
                else if (id === "dakhla-oued-ed-dahab") localizedName = "Dakhla-Oued Ed-Dahab";
              }
              return (
                <option key={id} value={id}>
                  {localizedName} ({count})
                </option>
              );
            })}
          </select>
        </div>

        {/* Age Filter */}
        <div className="flex items-center gap-2 flex-1">
          <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-1.5 shrink-0">
            <Calendar className="w-3.5 h-3.5 text-maroc-red" />
            {lang === "ar" ? "السن:" : lang === "en" ? "Age:" : "Âge:"}
          </span>
          <select
            value={selectedAgeGroup}
            onChange={(e) => {
              setSelectedAgeGroup(e.target.value as "all" | "minors" | "majors");
              setCurrentIndex(0); // Reset swipe deck to start
            }}
            className="w-full px-3 py-1.5 bg-white border-2 border-maroc-dark rounded-sm text-xs font-bold text-slate-800 outline-none cursor-pointer"
          >
            <option value="all">
              {lang === "ar" ? "جميع الأعمار" : lang === "en" ? "All ages" : "Tous les âges"}
            </option>
            <option value="minors">
              {lang === "ar" ? "القاصرين (< 18)" : lang === "en" ? "Minors (< 18)" : "Mineurs (-18 ans)"}
            </option>
            <option value="majors">
              {lang === "ar" ? "البالغين (≥ 18)" : lang === "en" ? "Adults (18+)" : "Majeurs (18+ ans)"}
            </option>
          </select>
        </div>
      </div>

      {/* Main Swipe Stage */}
      <div className="relative h-[360px] flex items-center justify-center">
        <AnimatePresence mode="wait">
          {filteredProblems.length === 0 ? (
            <motion.div
              key="no-problems"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="bg-white rounded-md p-8 border-4 border-maroc-dark shadow-[8px_8px_0px_0px_#C1272D] text-center space-y-4 w-full"
            >
              <div className="w-14 h-14 bg-slate-50 text-slate-400 border-2 border-maroc-dark rounded-sm flex items-center justify-center mx-auto">
                <AlertCircle className="w-7 h-7" />
              </div>
              <div>
                <h3 className="text-sm font-black text-maroc-dark uppercase tracking-wider font-display">{t.swipe_no_active_title}</h3>
                <p className="text-xs text-slate-500 mt-2">
                  {t.swipe_no_active_desc}
                </p>
              </div>
              <button
                onClick={onNavigateToReport}
                className="px-5 py-2.5 bg-maroc-green hover:bg-[#004e28] text-white border-2 border-maroc-dark text-xs font-black uppercase tracking-widest rounded-sm transition-all"
              >
                {t.report_problem_btn}
              </button>
            </motion.div>
          ) : currentIndex >= filteredProblems.length ? (
            <motion.div
              key="deck-end"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="bg-white rounded-md p-8 border-4 border-maroc-dark shadow-[8px_8px_0px_0px_#006233] text-center space-y-4 w-full"
            >
              <div className="w-14 h-14 bg-emerald-50 text-maroc-green border-2 border-maroc-dark rounded-sm flex items-center justify-center mx-auto">
                <RefreshCw className="w-7 h-7" />
              </div>
              <div>
                <h3 className="text-sm font-black text-maroc-dark uppercase tracking-wider font-display">{t.swipe_end_title}</h3>
                <p className="text-xs text-slate-500 mt-2">
                  {t.swipe_end_desc}
                </p>
              </div>
              <div className="flex justify-center gap-3 pt-2">
                <button
                  onClick={handleRestart}
                  className="px-5 py-2.5 bg-maroc-dark hover:bg-slate-800 text-white border-2 border-maroc-dark text-xs font-black uppercase tracking-widest rounded-sm transition-all flex items-center gap-1.5 cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  {t.swipe_btn_restart}
                </button>
                <button
                  onClick={onNavigateToReport}
                  className="px-5 py-2.5 bg-maroc-red hover:bg-[#A11D23] text-white border-2 border-maroc-dark text-xs font-black uppercase tracking-widest rounded-sm transition-all cursor-pointer"
                >
                  {t.report_problem_btn}
                </button>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key={activeProblem.id}
              initial={{ opacity: 0, x: 80, rotate: 3 }}
              animate={{ opacity: 1, x: 0, rotate: 0 }}
              exit={{ opacity: 0, x: -80, rotate: -3 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              onDoubleClick={handleToggleLike}
              className="absolute w-full bg-maroc-dark text-white rounded-md p-6 sm:p-8 shadow-[8px_8px_0px_0px_#006233] border-4 border-maroc-red cursor-pointer select-none h-full flex flex-col justify-between overflow-hidden"
            >
              {/* Heart burst animation element */}
              {showHeartBurst && likedCardId === activeProblem.id && (
                <div className="absolute inset-0 flex items-center justify-center bg-black/45 backdrop-blur-[1px] pointer-events-none z-10">
                  <div className="heart-pop text-maroc-red drop-shadow-lg">
                    <Heart className="w-24 h-24 fill-current text-maroc-red animate-ping" />
                  </div>
                </div>
              )}

              {/* Header Info */}
              <div className="flex justify-between items-start gap-4">
                <div className="space-y-1">
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-sm text-[10px] font-bold bg-maroc-green text-white border border-maroc-dark tracking-wider uppercase">
                    <MapPin className="w-3 h-3 text-white" />
                    {lang === "ar" ? (
                      activeProblem.regionId === "tanger-tetouan-al-hoceima" ? "طنجة-تطوان-الحسيمة" :
                      activeProblem.regionId === "oriental" ? "الشرق" :
                      activeProblem.regionId === "fes-meknes" ? "فاس-مكناس" :
                      activeProblem.regionId === "rabat-sale-kenitra" ? "الرباط-سلا-القنيطرة" :
                      activeProblem.regionId === "casablanca-settat" ? "الدار البيضاء-سطات" :
                      activeProblem.regionId === "beni-mellal-khenifra" ? "بني ملال-خنيفرة" :
                      activeProblem.regionId === "marrakech-safi" ? "مراكش-آسفي" :
                      activeProblem.regionId === "draa-tafilalet" ? "درعة-تافيلالت" :
                      activeProblem.regionId === "souss-massa" ? "سوس-ماسة" :
                      activeProblem.regionId === "guelmim-oued-noun" ? "كلميم-واد نون" :
                      activeProblem.regionId === "laayoune-sakia-el-hamra" ? "العيون-الساقية الحمراء" :
                      activeProblem.regionId === "dakhla-oued-ed-dahab" ? "الداخلة-وادي الذهب" :
                      activeProblem.regionName
                    ) : lang === "en" ? (
                      activeProblem.regionId === "tanger-tetouan-al-hoceima" ? "Tangier-Tetouan-Al Hoceima" :
                      activeProblem.regionId === "oriental" ? "The Oriental" :
                      activeProblem.regionId === "fes-meknes" ? "Fez-Meknes" :
                      activeProblem.regionId === "rabat-sale-kenitra" ? "Rabat-Sale-Kenitra" :
                      activeProblem.regionId === "casablanca-settat" ? "Casablanca-Settat" :
                      activeProblem.regionId === "beni-mellal-khenifra" ? "Beni Mellal-Khenifra" :
                      activeProblem.regionId === "marrakech-safi" ? "Marrakech-Safi" :
                      activeProblem.regionId === "draa-tafilalet" ? "Draa-Tafilalet" :
                      activeProblem.regionId === "souss-massa" ? "Souss-Massa" :
                      activeProblem.regionId === "guelmim-oued-noun" ? "Guelmim-Oued Noun" :
                      activeProblem.regionId === "laayoune-sakia-el-hamra" ? "Laayoune-Sakia El Hamra" :
                      activeProblem.regionId === "dakhla-oued-ed-dahab" ? "Dakhla-Oued Ed-Dahab" :
                      activeProblem.regionName
                    ) : (
                      activeProblem.regionName
                    )}
                  </span>
                  <div className="flex flex-wrap items-center gap-2 text-[10px] text-slate-300 mt-1 uppercase tracking-wider font-bold">
                    <span className="flex items-center gap-1">
                      <User className="w-3.5 h-3.5 text-maroc-red" />
                      {t.swipe_citoyen_age.replace("{age}", String(activeProblem.age))}
                    </span>
                    <span className="text-slate-500">•</span>
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-slate-400" />
                      {formatDate(activeProblem.createdAt)}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  {/* Delete option if user authored it in this session */}
                  {createdProblemIds.includes(activeProblem.id) && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDelete();
                      }}
                      className="p-1.5 rounded-sm bg-rose-950/50 hover:bg-rose-900 border border-rose-700 text-rose-200 transition-colors cursor-pointer"
                      title={t.action_delete}
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}

                  {/* Toggle heart button - priori gray, turns red on click, gray again on click */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleToggleLike();
                    }}
                    className={`px-3 py-1.5 rounded-sm flex items-center gap-1.5 border-2 transition-all cursor-pointer ${
                      likedProblemIds.includes(activeProblem.id)
                        ? "bg-maroc-red text-white border-white scale-110 shadow-md"
                        : "bg-slate-800 text-slate-400 border-slate-600 hover:text-slate-200"
                    }`}
                  >
                    <Heart
                      className={`w-3.5 h-3.5 transition-colors ${
                        likedProblemIds.includes(activeProblem.id)
                          ? "fill-white text-white"
                          : "fill-none text-slate-400"
                      }`}
                    />
                    <span className="text-xs font-black font-display">{activeProblem.likes}</span>
                  </button>
                </div>
              </div>

              {/* Problem Description (Sticker Text) */}
              <div className="py-6 flex-1 flex items-center justify-center">
                <blockquote className="text-sm sm:text-base font-bold leading-relaxed tracking-tight text-center text-slate-100 max-w-md relative font-sans">
                  <span className="absolute -top-4 -left-3 text-maroc-red text-3xl font-serif">“</span>
                  {getProblemDescription(activeProblem.id, activeProblem.description, lang)}
                  <span className="absolute -bottom-6 -right-3 text-maroc-red text-3xl font-serif">”</span>
                </blockquote>
              </div>

              {/* Action hints and progress indicator */}
              <div className="flex justify-between items-center text-slate-400 text-[10px] font-bold border-t border-white/10 pt-4 gap-4">
                <span className="flex items-center gap-1.5 text-maroc-red animate-pulse shrink-0">
                  <Sparkles className="w-3.5 h-3.5 text-maroc-green" />
                  {t.swipe_double_click_hint}
                </span>
                <span className="font-mono text-right whitespace-nowrap">
                  {t.swipe_card_count
                    .replace("{index}", String(currentIndex + 1))
                    .replace("{total}", String(filteredProblems.length))}
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Primary Pass / Action buttons */}
      {filteredProblems.length > 0 && currentIndex < filteredProblems.length && (
        <div className="flex justify-center items-center gap-4">
          <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
            {t.swipe_btn_read_next}
          </div>
          <button
            onClick={handleNext}
            className="px-6 py-3 bg-maroc-green hover:bg-[#004e28] text-white border-2 border-maroc-dark rounded-sm font-black text-xs uppercase tracking-widest shadow-[4px_4px_0px_0px_#1A1A1A] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] transition-all flex items-center gap-1.5 cursor-pointer"
          >
            {t.swipe_btn_next}
            <ChevronRight className={`w-4 h-4 text-white ${lang === "ar" ? "rotate-180" : ""}`} />
          </button>
        </div>
      )}
    </div>
  );
}
