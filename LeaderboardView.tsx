import React, { useState } from "react";
import { Problem, REGIONS } from "../types";
import { translations, Language, getProblemDescription } from "../translations";
import { Heart, Trophy, MapPin, Sparkles, Filter, AlertTriangle, ArrowRight, Trash2 } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface LeaderboardViewProps {
  problems: Problem[];
  likedProblemIds: string[];
  createdProblemIds: string[];
  onLikeProblem: (id: string) => Promise<void>;
  onDeleteProblem: (id: string) => Promise<boolean>;
  onNavigateToReport: () => void;
  initialFilteredRegionId: string | null;
  lang: Language;
}

export default function LeaderboardView({
  problems,
  likedProblemIds,
  createdProblemIds,
  onLikeProblem,
  onDeleteProblem,
  onNavigateToReport,
  initialFilteredRegionId,
  lang,
}: LeaderboardViewProps) {
  const [selectedRegionId, setSelectedRegionId] = useState<string>(
    initialFilteredRegionId || "all"
  );
  const [selectedAgeGroup, setSelectedAgeGroup] = useState<"all" | "minors" | "majors">("all");

  const t = translations[lang];

  // Sync state if prop changes (e.g., clicked from the map)
  React.useEffect(() => {
    if (initialFilteredRegionId) {
      setSelectedRegionId(initialFilteredRegionId);
    }
  }, [initialFilteredRegionId]);

  const handleRegionChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedRegionId(e.target.value);
  };

  const handleDelete = async (id: string) => {
    if (window.confirm(t.delete_confirm)) {
      await onDeleteProblem(id);
    }
  };

  // Filter and sort by likes (descending)
  const sortedAndFilteredProblems = problems
    .filter((p) => selectedRegionId === "all" || p.regionId === selectedRegionId)
    .filter((p) => {
      if (selectedAgeGroup === "all") return true;
      if (selectedAgeGroup === "minors") return p.age < 18;
      if (selectedAgeGroup === "majors") return p.age >= 18;
      return true;
    })
    .sort((a, b) => b.likes - a.likes);

  return (
    <div className="space-y-8 text-slate-800">
      {/* Page Title & Filter Control Banner */}
      <div className="bg-white border-2 border-maroc-dark rounded-sm p-6 shadow-[6px_6px_0px_0px_#1A1A1A] flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-1.5 text-center md:text-left">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-maroc-red text-white border-2 border-maroc-dark rounded-sm text-[10px] font-black uppercase tracking-widest mb-1.5">
            <Trophy className="w-3.5 h-3.5 text-white fill-white" />
            {t.lead_badge}
          </div>
          <h2 className="text-xl font-black text-maroc-dark uppercase tracking-wider font-display">
            {t.lead_title}
          </h2>
          <p className="text-xs text-slate-500 max-w-md">
            {t.lead_desc}
          </p>
        </div>

        {/* Filters Group */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full md:w-auto shrink-0">
          {/* Region Filter */}
          <div className="flex items-center gap-2 flex-1 md:flex-initial">
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-1 select-none shrink-0">
              <MapPin className="w-3.5 h-3.5 text-slate-400" />
              {lang === "ar" ? "الجهة:" : lang === "en" ? "Region:" : "Région:"}
            </span>
            <select
              value={selectedRegionId}
              onChange={handleRegionChange}
              className="w-full md:w-48 px-3 py-2 bg-white border-2 border-maroc-dark rounded-sm text-xs font-bold text-slate-800 outline-none transition-all cursor-pointer"
            >
              <option value="all">
                {lang === "ar" ? `جميع الجهات الاثني عشر (${problems.length})` : lang === "en" ? `All regions (${problems.length})` : `Toutes les régions (${problems.length})`}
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
          <div className="flex items-center gap-2 flex-1 md:flex-initial">
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-1 select-none shrink-0">
              <Filter className="w-3.5 h-3.5 text-slate-400" />
              {lang === "ar" ? "السن:" : lang === "en" ? "Age:" : "Âge:"}
            </span>
            <select
              value={selectedAgeGroup}
              onChange={(e) => setSelectedAgeGroup(e.target.value as "all" | "minors" | "majors")}
              className="w-full md:w-44 px-3 py-2 bg-white border-2 border-maroc-dark rounded-sm text-xs font-bold text-slate-800 outline-none transition-all cursor-pointer"
            >
              <option value="all">
                {lang === "ar" ? "جميع الأعمار" : lang === "en" ? "All ages" : "Tous les âges"}
              </option>
              <option value="minors">
                {lang === "ar" ? "القاصرين (< 18 سنة)" : lang === "en" ? "Minors (< 18)" : "Mineurs (-18 ans)"}
              </option>
              <option value="majors">
                {lang === "ar" ? "البالغين (≥ 18 سنة)" : lang === "en" ? "Adults (18+)" : "Majeurs (18+ ans)"}
              </option>
            </select>
          </div>
        </div>
      </div>

      {/* Leaderboard Grid / List */}
      <div className="space-y-4">
        <AnimatePresence mode="wait">
          {sortedAndFilteredProblems.length === 0 ? (
            <motion.div
              key="empty"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="bg-white border-4 border-maroc-dark rounded-md p-12 text-center space-y-4 shadow-[8px_8px_0px_0px_#C1272D]"
            >
              <div className="w-16 h-16 bg-slate-50 text-slate-400 border-2 border-maroc-dark rounded-sm flex items-center justify-center mx-auto">
                <AlertTriangle className="w-8 h-8" />
              </div>
              <div>
                <h4 className="text-sm font-black text-maroc-dark uppercase tracking-wider font-display">{t.lead_no_reports}</h4>
                <p className="text-xs text-slate-500 max-w-sm mx-auto mt-2 leading-relaxed">
                  {t.lead_no_reports_desc}
                </p>
              </div>
              <button
                onClick={onNavigateToReport}
                className="px-6 py-3 bg-maroc-green hover:bg-[#004e28] text-white border-2 border-maroc-dark font-black text-xs uppercase tracking-widest rounded-sm transition-all flex items-center gap-2 mx-auto cursor-pointer"
              >
                {t.report_problem_btn}
                <ArrowRight className={`w-4 h-4 text-white ${lang === "ar" ? "rotate-180" : ""}`} />
              </button>
            </motion.div>
          ) : (
            <div className="grid grid-cols-1 gap-4">
              {sortedAndFilteredProblems.map((p, index) => {
                // Determine podium position styling
                const isTop1 = index === 0 && selectedRegionId === "all";
                const isTop2 = index === 1 && selectedRegionId === "all";
                const isTop3 = index === 2 && selectedRegionId === "all";

                let podiumStyle = "bg-white border-2 border-maroc-dark shadow-[4px_4px_0px_0px_#1A1A1A] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0px_0px_#1A1A1A]";
                let podiumBadge = null;

                if (isTop1) {
                  podiumStyle = "bg-white border-4 border-maroc-red shadow-[8px_8px_0px_0px_#C1272D]";
                  podiumBadge = (
                    <span className="flex items-center gap-1 text-[9px] font-black text-white bg-maroc-green border-2 border-maroc-dark px-2 py-0.5 rounded-sm uppercase tracking-widest font-display">
                      🥇 {t.lead_champ_impact}
                    </span>
                  );
                } else if (isTop2) {
                  podiumStyle = "bg-white border-4 border-maroc-green shadow-[6px_6px_0px_0px_#006233]";
                  podiumBadge = (
                    <span className="flex items-center gap-1 text-[9px] font-black text-white bg-maroc-dark border-2 border-maroc-dark px-2 py-0.5 rounded-sm uppercase tracking-widest font-display">
                      🥈 {t.lead_vice_champ}
                    </span>
                  );
                } else if (isTop3) {
                  podiumStyle = "bg-white border-2 border-maroc-dark shadow-[6px_6px_0px_0px_#1A1A1A]";
                  podiumBadge = (
                    <span className="flex items-center gap-1 text-[9px] font-black text-maroc-dark bg-slate-100 border-2 border-maroc-dark px-2 py-0.5 rounded-sm uppercase tracking-widest font-display">
                      🥉 {t.lead_third}
                    </span>
                  );
                }

                const isLikedByMe = likedProblemIds.includes(p.id);

                return (
                  <motion.div
                    key={p.id}
                    layoutId={p.id}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25, delay: Math.min(index * 0.05, 0.4) }}
                    className={`rounded-sm p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-all duration-150 ${podiumStyle}`}
                  >
                    {/* Position Label + Main Content */}
                    <div className="flex items-start gap-4 flex-1">
                      {/* Placement number */}
                      <div className="flex-shrink-0 flex items-center justify-center w-8 h-8 rounded-sm bg-slate-100 border-2 border-maroc-dark font-black text-xs text-maroc-dark font-display select-none">
                        #{index + 1}
                      </div>

                      <div className="space-y-2.5 flex-1 text-left">
                        {/* Badges row */}
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 border-2 border-maroc-dark rounded-sm text-[9px] font-black uppercase tracking-wider text-maroc-dark bg-slate-50">
                            <MapPin className="w-2.5 h-2.5 text-maroc-green" />
                            {lang === "ar" ? (
                              p.regionId === "tanger-tetouan-al-hoceima" ? "طنجة-تطوان-الحسيمة" :
                              p.regionId === "oriental" ? "الشرق" :
                              p.regionId === "fes-meknes" ? "فاس-مكناس" :
                              p.regionId === "rabat-sale-kenitra" ? "الرباط-سلا-القنيطرة" :
                              p.regionId === "casablanca-settat" ? "الدار البيضاء-سطات" :
                              p.regionId === "beni-mellal-khenifra" ? "بني ملال-خنيفرة" :
                              p.regionId === "marrakech-safi" ? "مراكش-آسفي" :
                              p.regionId === "draa-tafilalet" ? "درعة-تافيلالت" :
                              p.regionId === "souss-massa" ? "سوس-ماسة" :
                              p.regionId === "guelmim-oued-noun" ? "كلميم-واد نون" :
                              p.regionId === "laayoune-sakia-el-hamra" ? "العيون-الساقية الحمراء" :
                              p.regionId === "dakhla-oued-ed-dahab" ? "الداخلة-وادي الذهب" :
                              p.regionName
                            ) : lang === "en" ? (
                              p.regionId === "tanger-tetouan-al-hoceima" ? "Tangier-Tetouan-Al Hoceima" :
                              p.regionId === "oriental" ? "The Oriental" :
                              p.regionId === "fes-meknes" ? "Fez-Meknes" :
                              p.regionId === "rabat-sale-kenitra" ? "Rabat-Sale-Kenitra" :
                              p.regionId === "casablanca-settat" ? "Casablanca-Settat" :
                              p.regionId === "beni-mellal-khenifra" ? "Beni Mallal-Khenifra" :
                              p.regionId === "marrakech-safi" ? "Marrakech-Safi" :
                              p.regionId === "draa-tafilalet" ? "Draa-Tafilalet" :
                              p.regionId === "souss-massa" ? "Souss-Massa" :
                              p.regionId === "guelmim-oued-noun" ? "Guelmim-Oued Noun" :
                              p.regionId === "laayoune-sakia-el-hamra" ? "Laayoune-Sakia El Hamra" :
                              p.regionId === "dakhla-oued-ed-dahab" ? "Dakhla-Oued Ed-Dahab" :
                              p.regionName
                            ) : (
                              p.regionName
                            )}
                          </span>
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 border border-slate-300 rounded-sm text-[9px] font-black uppercase tracking-wider text-slate-500 bg-slate-50">
                            {t.swipe_citoyen_age.replace("{age}", String(p.age))}
                          </span>
                          {podiumBadge}
                        </div>

                        {/* Statement text */}
                        <p className="text-xs sm:text-sm text-slate-800 font-bold font-sans leading-relaxed text-left" style={{ direction: lang === "ar" ? "rtl" : "ltr" }}>
                          {getProblemDescription(p.id, p.description, lang)}
                        </p>
                      </div>
                    </div>

                    {/* Action Panel: support button and delete option if authored by user */}
                    <div className="flex items-center justify-between sm:justify-end gap-3 border-t sm:border-t-0 border-slate-100 pt-3 sm:pt-0 shrink-0">
                      <div className="text-[10px] text-slate-400 font-bold sm:hidden flex items-center gap-1.5 uppercase tracking-wider">
                        <Sparkles className="w-3.5 h-3.5 text-maroc-green" />
                        {t.lead_support}
                      </div>

                      <div className="flex items-center gap-2">
                        {/* Delete option */}
                        {createdProblemIds.includes(p.id) && (
                          <button
                            onClick={() => handleDelete(p.id)}
                            className="p-2.5 rounded-sm bg-rose-50 hover:bg-rose-100 border-2 border-rose-300 text-maroc-red transition-all cursor-pointer"
                            title={t.action_delete}
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}

                        {/* Support Toggle Button (gray priori, red when active) */}
                        <button
                          onClick={() => onLikeProblem(p.id)}
                          className={`px-4 py-2.5 rounded-sm border-2 font-extrabold text-xs uppercase tracking-widest flex items-center gap-2 transition-all shadow-[2px_2px_0px_0px_#1A1A1A] active:translate-y-[1px] cursor-pointer ${
                            isLikedByMe
                              ? "bg-maroc-red text-white border-maroc-dark"
                              : "bg-slate-100 hover:bg-slate-200 border-maroc-dark text-slate-700"
                          }`}
                        >
                          <Heart className={`w-4 h-4 ${isLikedByMe ? "fill-white text-white" : "fill-none text-slate-500"}`} />
                          <span>{t.lead_support_action}</span>
                          <span className={`font-black px-1.5 py-0.5 rounded-sm ml-0.5 text-[10px] border ${
                            isLikedByMe ? "bg-white text-maroc-red border-maroc-red" : "bg-slate-200 text-slate-800 border-slate-300"
                          }`}>
                            {p.likes}
                          </span>
                        </button>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
