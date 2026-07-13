import React, { useState, useEffect } from "react";
import { Problem } from "./types";
import HomeView from "./components/HomeView";
import ReportView from "./components/ReportView";
import SwipeView from "./components/SwipeView";
import LeaderboardView from "./components/LeaderboardView";
import { translations, Language } from "./translations";
import { motion, AnimatePresence } from "motion/react";
import { Map, AlertTriangle, Play, Flame, Heart, Menu, X, Sparkles, MessageSquareHeart, Globe } from "lucide-react";

export default function App() {
  const [activeTab, setActiveTab] = useState<string>("home");
  const [problems, setProblems] = useState<Problem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Cross-navigation routing states
  const [preselectedRegionId, setPreselectedRegionId] = useState<string | null>(null);
  const [initialFilteredRegionId, setInitialFilteredRegionId] = useState<string | null>(null);

  // Mobile navigation state
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Language state
  const [lang, setLang] = useState<Language>(() => {
    const saved = localStorage.getItem("app_lang");
    return (saved as Language) || "fr";
  });

  // Unique user interactions states
  const [likedProblemIds, setLikedProblemIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem("liked_problems");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [createdProblemIds, setCreatedProblemIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem("created_problems");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Fetch problems on mount
  const fetchProblems = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/problems");
      if (!res.ok) {
        throw new Error("Impossible de charger les signalements.");
      }
      const data = await res.json();
      setProblems(data);
      setError(null);
    } catch (err: any) {
      console.error(err);
      setError("Une erreur est survenue lors de la communication avec le serveur.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProblems();
  }, []);

  // Set Language
  const handleSetLang = (l: Language) => {
    setLang(l);
    localStorage.setItem("app_lang", l);
  };

  // Add a new problem
  const handleAddProblem = async (
    age: number,
    regionId: string,
    regionName: string,
    description: string
  ): Promise<boolean> => {
    try {
      const res = await fetch("/api/problems", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ age, regionId, regionName, description }),
      });

      if (!res.ok) {
        return false;
      }

      const newProblem = await res.json();

      // Track created report in localStorage to allow deletion
      const nextCreated = [...createdProblemIds, newProblem.id];
      setCreatedProblemIds(nextCreated);
      localStorage.setItem("created_problems", JSON.stringify(nextCreated));

      // Refresh local list
      await fetchProblems();
      return true;
    } catch (err) {
      console.error("Error adding problem:", err);
      return false;
    }
  };

  // Toggle Like Problem (Gray defaults, click becomes red, click again turns gray)
  const handleLikeProblem = async (id: string) => {
    try {
      const isCurrentlyLiked = likedProblemIds.includes(id);
      const action = isCurrentlyLiked ? "unlike" : "like";

      const res = await fetch(`/api/problems/${id}/toggle-like`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ action }),
      });

      if (res.ok) {
        const updatedProblem = await res.json();
        // Update local problems state immediately
        setProblems((prev) =>
          prev.map((p) => (p.id === id ? { ...p, likes: updatedProblem.likes } : p))
        );

        // Update local state for liked tracking
        const nextLiked = isCurrentlyLiked
          ? likedProblemIds.filter((item) => item !== id)
          : [...likedProblemIds, id];
        setLikedProblemIds(nextLiked);
        localStorage.setItem("liked_problems", JSON.stringify(nextLiked));
      }
    } catch (err) {
      console.error("Error toggling like:", err);
    }
  };

  // Delete Problem (Allow user to delete comment)
  const handleDeleteProblem = async (id: string): Promise<boolean> => {
    try {
      const res = await fetch(`/api/problems/${id}`, {
        method: "DELETE",
      });

      if (res.ok) {
        // Remove from local lists
        setProblems((prev) => prev.filter((p) => p.id !== id));
        const nextCreated = createdProblemIds.filter((item) => item !== id);
        setCreatedProblemIds(nextCreated);
        localStorage.setItem("created_problems", JSON.stringify(nextCreated));
        return true;
      }
      return false;
    } catch (err) {
      console.error("Error deleting problem:", err);
      return false;
    }
  };

  // Custom Navigation Triggers from map actions
  const handleSelectRegionForFilter = (regionId: string) => {
    setInitialFilteredRegionId(regionId);
    setActiveTab("leaderboard");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSelectRegionForReport = (regionId: string) => {
    setPreselectedRegionId(regionId);
    setActiveTab("report");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const t = translations[lang];

  return (
    <div
      dir={lang === "ar" ? "rtl" : "ltr"}
      className="min-h-screen bg-maroc-bg text-slate-900 font-sans selection:bg-rose-100 selection:text-maroc-red flex flex-col justify-between"
    >
      {/* Top Header & Navigation */}
      <header className="sticky top-0 z-50 bg-white border-b-4 border-maroc-red shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20 gap-4">
            {/* Logo */}
            <button
              onClick={() => {
                setActiveTab("home");
                setPreselectedRegionId(null);
                setInitialFilteredRegionId(null);
              }}
              className="flex items-center gap-3 sm:gap-4 group text-left cursor-pointer focus:outline-none"
            >
              <div className="w-10 h-10 bg-maroc-green flex items-center justify-center rounded-sm rotate-45 transition-transform duration-300 group-hover:scale-110 shrink-0">
                <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center -rotate-45">
                  <MessageSquareHeart className="w-4 h-4 text-maroc-red" />
                </div>
              </div>
              <div className={lang === "ar" ? "text-right" : "text-left"}>
                <span className="block font-display text-lg sm:text-2xl font-black tracking-tighter text-maroc-dark leading-none uppercase">
                  {lang === "ar" ? (
                    <>
                      هدف <span className="text-maroc-red">2030</span>
                    </>
                  ) : lang === "en" ? (
                    <>
                      OBJECTIVE <span className="text-maroc-red">2030</span>
                    </>
                  ) : (
                    <>
                      OBJECTIF <span className="text-maroc-red">2030</span>
                    </>
                  )}
                </span>
                <span className="block text-[9px] sm:text-[10px] font-bold text-slate-400 tracking-widest uppercase mt-1">
                  {t.brand_subtitle}
                </span>
              </div>
            </button>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-6 lg:gap-8 text-xs font-bold uppercase tracking-widest text-[#64748B]">
              {[
                { id: "home", label: t.home, icon: Map },
                { id: "report", label: t.report, icon: AlertTriangle },
                { id: "swipe", label: t.swipe, icon: Play },
                { id: "leaderboard", label: t.leaderboard, icon: Flame },
              ].map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => {
                      setActiveTab(tab.id);
                      if (tab.id !== "report") setPreselectedRegionId(null);
                      if (tab.id !== "leaderboard") setInitialFilteredRegionId(null);
                    }}
                    className={`pb-1 transition-all duration-200 cursor-pointer ${
                      isActive
                        ? "text-maroc-red border-b-2 border-maroc-red font-black"
                        : "text-slate-500 font-bold hover:text-maroc-dark hover:border-b-2 hover:border-slate-300"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </nav>

            {/* Actions & Language Selector */}
            <div className="flex items-center gap-2 sm:gap-3">
              {/* Language Switcher Pill */}
              <div className="flex items-center gap-1 bg-slate-100 border-2 border-maroc-dark p-1 rounded-sm text-[10px] font-black shrink-0">
                {(["fr", "en", "ar"] as Language[]).map((l) => (
                  <button
                    key={l}
                    onClick={() => handleSetLang(l)}
                    className={`px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-sm uppercase transition-all cursor-pointer ${
                      lang === l
                        ? "bg-maroc-red text-white shadow-sm"
                        : "text-slate-600 hover:text-maroc-dark"
                    }`}
                  >
                    {l === "ar" ? "عربي" : l}
                  </button>
                ))}
              </div>

              {/* Mobile menu trigger */}
              <div className="md:hidden">
                <button
                  onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                  className="w-9 h-9 rounded-md bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-700 transition-colors focus:outline-none"
                >
                  {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden border-t border-slate-100 bg-white overflow-hidden"
            >
              <div className="px-4 py-3 space-y-1.5">
                {[
                  { id: "home", label: t.home, icon: Map },
                  { id: "report", label: t.report_problem_btn, icon: AlertTriangle },
                  { id: "swipe", label: t.swipe, icon: Play },
                  { id: "leaderboard", label: t.leaderboard, icon: Flame },
                ].map((tab) => {
                  const Icon = tab.icon;
                  const isActive = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => {
                        setActiveTab(tab.id);
                        setIsMobileMenuOpen(false);
                        if (tab.id !== "report") setPreselectedRegionId(null);
                        if (tab.id !== "leaderboard") setInitialFilteredRegionId(null);
                      }}
                      className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-xs uppercase tracking-widest font-bold transition-all ${
                        isActive
                          ? "bg-maroc-red text-white shadow-md"
                          : "text-slate-600 hover:bg-slate-50"
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Main Container Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 flex-1 w-full">
        {loading && problems.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 space-y-4">
            <div className="w-12 h-12 border-4 border-maroc-red border-t-transparent rounded-full animate-spin"></div>
            <p className="text-xs uppercase tracking-widest font-bold text-slate-500 animate-pulse font-display">
              {t.loading_text}
            </p>
          </div>
        ) : error ? (
          <div className="bg-white border-2 border-slate-200 rounded-lg p-8 max-w-xl mx-auto text-center space-y-4 shadow-md">
            <div className="w-14 h-14 bg-rose-50 text-maroc-red border border-rose-100 rounded-full flex items-center justify-center mx-auto">
              <AlertTriangle className="w-7 h-7" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-800 font-display">{t.conn_lost_title}</h3>
              <p className="text-xs text-rose-600 mt-1">{error}</p>
            </div>
            <button
              onClick={fetchProblems}
              className="px-5 py-2.5 bg-maroc-red hover:bg-red-700 text-white text-xs font-bold rounded-md transition-all uppercase tracking-wider"
            >
              {t.conn_lost_retry}
            </button>
          </div>
        ) : (
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.2 }}
            >
              {activeTab === "home" && (
                <HomeView
                  lang={lang}
                  problems={problems}
                  onSelectRegionForFilter={handleSelectRegionForFilter}
                  onSelectRegionForReport={handleSelectRegionForReport}
                  onNavigateToReport={() => {
                    setActiveTab("report");
                    setPreselectedRegionId(null);
                  }}
                />
              )}

              {activeTab === "report" && (
                <ReportView
                  lang={lang}
                  onAddProblem={handleAddProblem}
                  preselectedRegionId={preselectedRegionId}
                  onNavigateToSwipe={() => {
                    setActiveTab("swipe");
                    setPreselectedRegionId(null);
                  }}
                  onClearPreselectedRegion={() => setPreselectedRegionId(null)}
                />
              )}

              {activeTab === "swipe" && (
                <SwipeView
                  lang={lang}
                  problems={problems}
                  likedProblemIds={likedProblemIds}
                  createdProblemIds={createdProblemIds}
                  onLikeProblem={handleLikeProblem}
                  onDeleteProblem={handleDeleteProblem}
                  onNavigateToReport={() => {
                    setActiveTab("report");
                    setPreselectedRegionId(null);
                  }}
                />
              )}

              {activeTab === "leaderboard" && (
                <LeaderboardView
                  lang={lang}
                  problems={problems}
                  likedProblemIds={likedProblemIds}
                  createdProblemIds={createdProblemIds}
                  onLikeProblem={handleLikeProblem}
                  onDeleteProblem={handleDeleteProblem}
                  onNavigateToReport={() => {
                    setActiveTab("report");
                    setPreselectedRegionId(null);
                  }}
                  initialFilteredRegionId={initialFilteredRegionId}
                />
              )}
            </motion.div>
          </AnimatePresence>
        )}
      </main>

      {/* Micro-Bar Geometric Footer */}
      <footer className="bg-white border-t border-slate-200 py-6 text-center text-[10px] font-bold text-slate-400 uppercase tracking-widest">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <span>{t.footer_update}</span>
          <div className="flex gap-6">
            <span>{t.footer_terms}</span>
            <span>{t.footer_privacy}</span>
            <span className="text-maroc-green">{t.footer_copyright}</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
