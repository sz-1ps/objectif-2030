import React, { useState } from "react";
import { REGIONS } from "../types";
import { translations, Language } from "../translations";
import { AlertCircle, CheckCircle, ArrowRight, User, MapPin, FileText, Sparkles } from "lucide-react";
import { motion } from "motion/react";

interface ReportViewProps {
  onAddProblem: (age: number, regionId: string, regionName: string, description: string) => Promise<boolean>;
  preselectedRegionId: string | null;
  onNavigateToSwipe: () => void;
  onClearPreselectedRegion: () => void;
  lang: Language;
}

export default function ReportView({
  onAddProblem,
  preselectedRegionId,
  onNavigateToSwipe,
  onClearPreselectedRegion,
  lang,
}: ReportViewProps) {
  const [age, setAge] = useState<string>("");
  const [regionId, setRegionId] = useState<string>(preselectedRegionId || "");
  const [description, setDescription] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const t = translations[lang];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    // Validate inputs
    const ageNum = parseInt(age, 10);
    if (isNaN(ageNum) || ageNum < 6 || ageNum > 115) {
      setError(t.report_error_valid_age);
      return;
    }

    if (!regionId) {
      setError(t.report_error_select_region);
      return;
    }

    if (description.trim().length < 15) {
      setError(t.report_error_desc_len);
      return;
    }

    setIsSubmitting(true);
    const selectedRegion = REGIONS[regionId];
    if (!selectedRegion) {
      setError(t.report_error_invalid_region);
      setIsSubmitting(false);
      return;
    }

    const successResponse = await onAddProblem(
      ageNum,
      regionId,
      selectedRegion.name,
      description
    );

    setIsSubmitting(true);
    if (successResponse) {
      setSuccess(true);
      setAge("");
      setRegionId("");
      setDescription("");
      onClearPreselectedRegion();
    } else {
      setError(t.report_error_submit_fail);
    }
    setIsSubmitting(false);
  };

  return (
    <div className="max-w-2xl mx-auto">
      {success ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white rounded-md p-8 border-4 border-maroc-dark shadow-[8px_8px_0px_0px_#006233] text-center space-y-6"
        >
          <div className="w-16 h-16 bg-emerald-50 text-maroc-green border-2 border-maroc-dark rounded-sm flex items-center justify-center mx-auto">
            <CheckCircle className="w-8 h-8" />
          </div>
          <div className="space-y-2">
            <h3 className="text-xl font-black text-maroc-dark uppercase tracking-wider font-display">
              {t.report_success_title}
            </h3>
            <p className="text-xs text-slate-500 leading-relaxed max-w-md mx-auto">
              {t.report_success_desc}
            </p>
          </div>

          <div className="bg-slate-50 rounded-sm p-4 border-2 border-maroc-dark flex items-center gap-3 text-left text-xs text-slate-700">
            <Sparkles className="w-5 h-5 text-maroc-green shrink-0" />
            <span>{t.report_success_tip}</span>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 pt-2">
            <button
              onClick={() => setSuccess(false)}
              className="flex-1 px-5 py-3.5 border-2 border-maroc-dark hover:bg-slate-50 font-bold text-xs uppercase tracking-widest text-slate-700 rounded-sm transition-all cursor-pointer"
            >
              {t.report_success_btn_again}
            </button>
            <button
              onClick={onNavigateToSwipe}
              className="flex-1 px-5 py-3.5 bg-maroc-red hover:bg-[#A11D23] font-bold text-xs uppercase tracking-widest text-white rounded-sm border-2 border-maroc-dark shadow-[4px_4px_0px_0px_#1A1A1A] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              {t.report_success_btn_swipe}
              <ArrowRight className={`w-4 h-4 text-white ${lang === "ar" ? "rotate-180" : ""}`} />
            </button>
          </div>
        </motion.div>
      ) : (
        <div className="bg-white rounded-md p-6 sm:p-8 border-4 border-maroc-dark shadow-[8px_8px_0px_0px_#C1272D] space-y-6">
          <div className="space-y-1.5">
            <h2 className="text-xl font-black text-maroc-dark uppercase tracking-wider font-display">
              {t.report_new_title}
            </h2>
            <p className="text-xs text-slate-500">
              {t.report_new_desc}
            </p>
          </div>

          {error && (
            <div className="bg-rose-50 border-2 border-maroc-dark rounded-sm p-4 flex gap-3 text-xs text-rose-800">
              <AlertCircle className="w-5 h-5 text-maroc-red shrink-0 mt-0.5" />
              <p className="font-bold">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Age Field */}
            <div className="space-y-1.5">
              <label htmlFor="age" className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-maroc-red" />
                {t.report_label_age}
              </label>
              <div className="relative">
                <input
                  type="number"
                  id="age"
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  placeholder={t.report_placeholder_age}
                  className="w-full px-4 py-3 bg-white border-2 border-maroc-dark focus:border-maroc-red focus:ring-0 rounded-sm text-slate-800 placeholder-slate-400 transition-all font-semibold outline-none"
                  disabled={isSubmitting}
                />
              </div>
            </div>

            {/* Region Select Field */}
            <div className="space-y-1.5">
              <label htmlFor="region" className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-maroc-green" />
                {t.report_label_region}
              </label>
              <select
                id="region"
                value={regionId}
                onChange={(e) => setRegionId(e.target.value)}
                className="w-full px-4 py-3 bg-white border-2 border-maroc-dark focus:border-maroc-green focus:ring-0 rounded-sm text-slate-800 transition-all font-semibold outline-none cursor-pointer"
                disabled={isSubmitting}
              >
                <option value="">{t.report_placeholder_region}</option>
                {Object.entries(REGIONS).map(([id, reg]) => {
                  let localizedName = reg.name;
                  let localizedCapital = reg.capital;
                  if (lang === "ar") {
                    if (id === "tanger-tetouan-al-hoceima") { localizedName = "طنجة-تطوان-الحسيمة"; localizedCapital = "طنجة"; }
                    else if (id === "oriental") { localizedName = "الشرق"; localizedCapital = "وجدة"; }
                    else if (id === "fes-meknes") { localizedName = "فاس-مكناس"; localizedCapital = "فاس"; }
                    else if (id === "rabat-sale-kenitra") { localizedName = "الرباط-سلا-القنيطرة"; localizedCapital = "الرباط"; }
                    else if (id === "casablanca-settat") { localizedName = "الدار البيضاء-سطات"; localizedCapital = "الدار البيضاء"; }
                    else if (id === "beni-mellal-khenifra") { localizedName = "بني ملال-خنيفرة"; localizedCapital = "بني ملال"; }
                    else if (id === "marrakech-safi") { localizedName = "مراكش-آسفي"; localizedCapital = "مراكش"; }
                    else if (id === "draa-tafilalet") { localizedName = "درعة-تافيلالت"; localizedCapital = "الرشيدية"; }
                    else if (id === "souss-massa") { localizedName = "سوس-ماسة"; localizedCapital = "أكادير"; }
                    else if (id === "guelmim-oued-noun") { localizedName = "كلميم-واد نون"; localizedCapital = "كلميم"; }
                    else if (id === "laayoune-sakia-el-hamra") { localizedName = "العيون-الساقية الحمراء"; localizedCapital = "العيون"; }
                    else if (id === "dakhla-oued-ed-dahab") { localizedName = "الداخلة-وادي الذهب"; localizedCapital = "الداخلة"; }
                  } else if (lang === "en") {
                    if (id === "tanger-tetouan-al-hoceima") { localizedName = "Tangier-Tetouan-Al Hoceima"; }
                    else if (id === "oriental") { localizedName = "The Oriental"; }
                    else if (id === "fes-meknes") { localizedName = "Fez-Meknes"; }
                    else if (id === "rabat-sale-kenitra") { localizedName = "Rabat-Sale-Kenitra"; }
                    else if (id === "casablanca-settat") { localizedName = "Casablanca-Settat"; }
                    else if (id === "beni-mellal-khenifra") { localizedName = "Beni Mellal-Khenifra"; }
                    else if (id === "marrakech-safi") { localizedName = "Marrakech-Safi"; }
                    else if (id === "draa-tafilalet") { localizedName = "Draa-Tafilalet"; }
                    else if (id === "souss-massa") { localizedName = "Souss-Massa"; }
                    else if (id === "guelmim-oued-noun") { localizedName = "Guelmim-Oued Noun"; }
                    else if (id === "laayoune-sakia-el-hamra") { localizedName = "Laayoune-Sakia El Hamra"; }
                    else if (id === "dakhla-oued-ed-dahab") { localizedName = "Dakhla-Oued Ed-Dahab"; }
                  }
                  return (
                    <option key={id} value={id}>
                      {localizedName} ({localizedCapital})
                    </option>
                  );
                })}
              </select>
            </div>

            {/* Problem Description Field */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-center">
                <label htmlFor="description" className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
                  <FileText className="w-3.5 h-3.5 text-maroc-dark" />
                  {t.report_label_desc}
                </label>
                <span className="text-[10px] text-slate-400 font-bold">{t.report_min_chars}</span>
              </div>
              <textarea
                id="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder={t.report_placeholder_desc}
                rows={5}
                className="w-full px-4 py-3 bg-white border-2 border-maroc-dark focus:border-maroc-red focus:ring-0 rounded-sm text-slate-800 placeholder-slate-400 transition-all font-sans leading-relaxed outline-none text-left"
                style={{ direction: lang === "ar" ? "rtl" : "ltr" }}
                disabled={isSubmitting}
              />
            </div>

            {/* Tips Block */}
            <div className="bg-slate-50 border-2 border-maroc-dark rounded-sm p-4 text-xs text-slate-500 space-y-1">
              <span className="font-bold text-slate-700 uppercase tracking-wider text-[10px]">{t.report_tips_title}</span>
              <p>{t.report_tips_text}</p>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-4 px-6 bg-maroc-green hover:bg-[#004e28] text-white border-2 border-maroc-dark font-black text-xs uppercase tracking-widest rounded-sm transition-all shadow-[4px_4px_0px_0px_#1A1A1A] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer"
            >
              {isSubmitting ? t.report_btn_submitting : t.report_btn_submit}
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
