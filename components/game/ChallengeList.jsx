"use client";

import React, { useState, useEffect, useRef } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Lock,
  CheckCircle2,
  ChevronRight,
  AlertCircle,
  ChevronDown,
} from "lucide-react";
import ChallengeCard from "./ChallengeCard";
import SectionStory from "./SectionStory";
import EndingCredits from "./EndingCredits";
import { useCurrentUser } from "@/hooks/useCurentUser";

// ── localStorage keys ──────────────────────────────────────────────────────
const LS_STORIES = "op-hunt:viewed-stories"; // JSON array e.g. ["A","B","C"]
const LS_ENDING = "op-hunt:ending-seen"; // "true" | absent

// ── helpers ────────────────────────────────────────────────────────────────
const loadViewed = () =>
  JSON.parse(
    typeof window !== "undefined"
      ? localStorage.getItem(LS_STORIES) || "[]"
      : "[]",
  );
const saveViewed = (arr) =>
  localStorage.setItem(LS_STORIES, JSON.stringify(arr));
const loadEnding = () =>
  typeof window !== "undefined" && localStorage.getItem(LS_ENDING) === "true";
const saveEnding = () =>
  typeof window !== "undefined" && localStorage.setItem(LS_ENDING, "true");

export default function ChallengeList({ challenges }) {
  const [expandedSection, setExpandedSection] = useState("A");
  const [showStory, setShowStory] = useState(null); // 'A' | 'B' | 'C' | null
  const [showEnding, setShowEnding] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  const pendingStoryRef = useRef(null); // prevents double-trigger across renders
  const { user: userData } = useCurrentUser();

  // ── Normalise challenges ─────────────────────────────────────────────────
  const norm = (challenges || []).map((c) => ({
    ...c,
    subQuestions: Array.isArray(c.subQuestions) ? c.subQuestions : [],
    hasSubQuestions: Array.isArray(c.subQuestions) && c.subQuestions.length > 0,
    subQuestionsCount: Array.isArray(c.subQuestions)
      ? c.subQuestions.length
      : 0,
  }));

  const sA = norm.filter((c) => c.section === "A");
  const sB = norm.filter((c) => c.section === "B");
  const sC = norm.filter((c) => c.section === "C");

  const doneA = sA.length > 0 && sA.every((c) => c.isSolved);
  const doneB = sB.length > 0 && sB.every((c) => c.isSolved);
  const doneC = sC.length > 0 && sC.every((c) => c.isSolved);

  // ── Hydrate from localStorage, then decide first story ──────────────────
  useEffect(() => {
    const viewed = loadViewed();
    setHydrated(true);

    // Section A intro is shown on very first visit
    if (!viewed.includes("A") && !showStory) {
      pendingStoryRef.current = "A";
      setShowStory("A");
    }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // ── Watch completions — trigger next unviewed story once ─────────────────
  useEffect(() => {
    if (!hydrated) return;
    if (showStory) return; // don't interrupt an active story

    const viewed = loadViewed();

    if (doneA && !viewed.includes("B") && pendingStoryRef.current !== "B") {
      pendingStoryRef.current = "B";
      setShowStory("B");
      return;
    }
    if (doneB && !viewed.includes("C") && pendingStoryRef.current !== "C") {
      pendingStoryRef.current = "C";
      setShowStory("C");
      return;
    }
  }, [doneA, doneB, hydrated]); // eslint-disable-line react-hooks/exhaustive-deps

  // ── Watch for final completion → ending credits ──────────────────────────
  useEffect(() => {
    if (!hydrated) return;
    if (!doneC) return;
    if (showEnding) return;
    if (loadEnding()) return; // already seen

    const t = setTimeout(() => {
      saveEnding();
      setShowEnding(true);
    }, 1800);
    return () => clearTimeout(t);
  }, [doneC, hydrated]); // eslint-disable-line react-hooks/exhaustive-deps

  // ── Called when player clicks "BEGIN INVESTIGATION" etc. ─────────────────
  const handleStoryComplete = (section) => {
    const viewed = loadViewed();
    if (!viewed.includes(section)) {
      const updated = [...viewed, section];
      saveViewed(updated);
    }
    pendingStoryRef.current = null;
    setShowStory(null);
    // auto-expand the newly unlocked (or current) section
    setExpandedSection(section);
  };

  // ── Score for ending credits ─────────────────────────────────────────────
  // const totalScore = [...sA, ...sB, ...sC]
  //   .filter((c) => c.isSolved)
  //   .reduce((sum, c) => sum + (c.points || 0), 0);

  const totalScore = userData?.score || 0;

  // ── Section definitions ──────────────────────────────────────────────────
  const sections = [
    {
      id: "A",
      title: "PHASE I",
      subtitle: "The Attack",
      description: "Investigate the incident that started the hunt",
      challenges: sA,
      unlocked: true,
      completed: doneA,
      color: "green",
      icon: "🔍",
    },
    {
      id: "B",
      title: "PHASE II",
      subtitle: "The Hunt",
      description: "Track the target through mountains and communications",
      challenges: sB,
      unlocked: doneA,
      completed: doneB,
      color: "orange",
      icon: "🧩",
    },
    {
      id: "C",
      title: "FINAL MISSION",
      subtitle: "The Compound",
      description: "Verify the location and complete the operation",
      challenges: sC,
      unlocked: doneA && doneB,
      completed: doneC,
      color: "red",
      icon: "🎯",
      isSequential: true,
    },
  ];

  const progress = (chs) => {
    const solved = chs.filter((c) => c.isSolved).length;
    return {
      solved,
      total: chs.length,
      pct: chs.length > 0 ? (solved / chs.length) * 100 : 0,
    };
  };

  // ── Colour token map ─────────────────────────────────────────────────────
  const C = {
    green: {
      border: "border-green-500/40",
      grad: "from-green-950/30",
      text: "text-green-400",
      sub: "text-green-500",
      desc: "text-green-600",
      bar: "from-green-600 to-green-400",
      badgeBorder: "border-green-500",
      badgeText: "text-green-400",
    },
    orange: {
      border: "border-orange-500/40",
      grad: "from-orange-950/30",
      text: "text-orange-400",
      sub: "text-orange-500",
      desc: "text-orange-600",
      bar: "from-orange-600 to-orange-400",
      badgeBorder: "border-orange-500",
      badgeText: "text-orange-400",
    },
    red: {
      border: "border-red-500/40",
      grad: "from-red-950/30",
      text: "text-red-400",
      sub: "text-red-500",
      desc: "text-red-600",
      bar: "from-red-600 to-red-400",
      badgeBorder: "border-red-500",
      badgeText: "text-red-400",
    },
  };

  // ── Overlays ─────────────────────────────────────────────────────────────
  if (showStory) {
    return (
      <SectionStory
        section={showStory}
        onContinue={() => handleStoryComplete(showStory)}
      />
    );
  }
  if (showEnding) {
    return <EndingCredits userScore={totalScore} userRank={null} />;
  }

  // main UI
  return (
    <div className="space-y-4 sm:space-y-6 md:space-y-8">
      {sections.map((sec) => {
        const p = progress(sec.challenges);
        const ct = sec.unlocked ? C[sec.color] : null;
        const isOpen = expandedSection === sec.id;

        return (
          <Card
            key={sec.id}
            className={`border-2 ${
              sec.unlocked
                ? `${ct.border} bg-gradient-to-br ${ct.grad} to-black/80`
                : "border-gray-500/30 bg-gray-950/20"
            } backdrop-blur-sm overflow-hidden transition-all duration-300`}
          >
            {/* ── Section header ── */}
            <div
              className={`p-4 sm:p-5 md:p-6 cursor-pointer hover:bg-white/[0.03] transition-all ${!sec.unlocked ? "opacity-60" : ""}`}
              onClick={() =>
                sec.unlocked && setExpandedSection(isOpen ? null : sec.id)
              }
            >
              <div className="flex items-start justify-between gap-3">
                {/* Left: icon + title + progress */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 sm:gap-3 mb-1.5 sm:mb-2">
                    <span
                      className="text-xl sm:text-2xl md:text-3xl flex-shrink-0"
                      aria-hidden
                    >
                      {sec.icon}
                    </span>
                    <div className="min-w-0">
                      <h3
                        className={`text-lg sm:text-2xl md:text-3xl font-bold leading-tight ${sec.unlocked ? ct.text : "text-gray-500"}`}
                      >
                        {sec.title}
                      </h3>
                      <p
                        className={`text-xs sm:text-sm md:text-lg font-semibold ${sec.unlocked ? ct.sub : "text-gray-600"}`}
                      >
                        {sec.subtitle}
                      </p>
                    </div>
                  </div>

                  <p
                    className={`text-xs sm:text-sm ml-8 sm:ml-10 md:ml-12 ${sec.unlocked ? ct.desc : "text-gray-600"}`}
                  >
                    {sec.description}
                  </p>

                  {sec.unlocked && (
                    <div className="mt-2.5 sm:mt-3 md:mt-4 ml-8 sm:ml-10 md:ml-12">
                      <div className="flex items-center justify-between mb-1 sm:mb-1.5">
                        <span className="text-xs text-green-600">Progress</span>
                        <span className={`text-xs font-bold ${ct.text}`}>
                          {p.solved}/{p.total}&nbsp;({Math.round(p.pct)}%)
                        </span>
                      </div>
                      <div className="h-1.5 sm:h-2 bg-slate-950 rounded-full overflow-hidden border border-green-500/25">
                        <div
                          className={`h-full bg-gradient-to-r ${ct.bar} transition-all duration-700`}
                          style={{ width: `${p.pct}%` }}
                        />
                      </div>
                    </div>
                  )}
                </div>

                {/* Right: badges + chevron */}
                <div className="flex flex-col items-end gap-1.5 sm:gap-2 flex-shrink-0">
                  {!sec.unlocked && (
                    <Badge
                      variant="outline"
                      className="border-gray-500 text-gray-400 px-2 sm:px-3 py-0.5 sm:py-1 text-xs"
                    >
                      <Lock className="w-3 h-3 mr-1" />
                      LOCKED
                    </Badge>
                  )}
                  {sec.completed && (
                    <Badge
                      variant="outline"
                      className={`${ct.badgeBorder} ${ct.badgeText} px-2 sm:px-3 py-0.5 sm:py-1 text-xs`}
                    >
                      <CheckCircle2 className="w-3 h-3 mr-1" />
                      <span className="hidden xs:inline">COMPLETE</span>
                    </Badge>
                  )}
                  {sec.isSequential && sec.unlocked && (
                    <Badge
                      variant="outline"
                      className="border-red-500 text-red-400 px-2 sm:px-3 py-0.5 sm:py-1 text-xs"
                    >
                      <AlertCircle className="w-3 h-3 mr-1" />
                      SEQ
                    </Badge>
                  )}
                  {sec.unlocked && (
                    <div
                      className={`transition-transform duration-300 ${isOpen ? "rotate-90" : ""}`}
                    >
                      <ChevronRight
                        className={`w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 mt-1 ${ct.text}`}
                      />
                    </div>
                  )}
                </div>
              </div>

              {/* Lock notice */}
              {!sec.unlocked && (
                <div className="mt-3 sm:mt-4 p-3 sm:p-4 bg-gray-950/50 border border-gray-500/30 rounded-lg ml-8 sm:ml-10 md:ml-12">
                  <div className="flex items-start gap-2 sm:gap-3">
                    <Lock className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gray-400 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-gray-400 text-xs sm:text-sm font-semibold mb-0.5">
                        {sec.id === "B"
                          ? "Complete PHASE I to unlock"
                          : "Complete PHASE I & PHASE II to unlock"}
                      </p>
                      <p className="text-gray-600 text-xs">
                        {sec.id === "B"
                          ? "Solve all Phase I challenges"
                          : "Complete all previous phases"}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Sequential notice */}
              {sec.isSequential && sec.unlocked && (
                <div className="mt-2.5 sm:mt-3 md:mt-4 p-2.5 sm:p-3 md:p-4 bg-red-950/20 border border-red-500/30 rounded-lg ml-8 sm:ml-10 md:ml-12">
                  <div className="flex items-start gap-2">
                    <AlertCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-red-400 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-red-400 text-xs sm:text-sm font-semibold mb-0.5">
                        Sequential Mission Mode
                      </p>
                      <p className="text-red-600 text-xs">
                        Challenges must be completed in order
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* ── Expanded challenge list ── */}
            {sec.unlocked && isOpen && (
              <div className="border-t border-green-500/15">
                <div className="p-3 sm:p-4 md:p-6">
                  {sec.challenges.length === 0 ? (
                    <div className="text-center py-10 sm:py-14 text-gray-600">
                      <p className="text-sm sm:text-base md:text-lg">
                        No challenges available yet
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-3 sm:space-y-4">
                      {sec.challenges.map((ch, idx) => (
                        <ChallengeCard
                          key={ch._id}
                          challenge={ch}
                          sectionColor={sec.color}
                          showOrder={sec.isSequential}
                          orderNumber={idx + 1}
                          isSequential={sec.isSequential}
                        />
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}
          </Card>
        );
      })}

      {/* How It Works */}
      <Card className="border-green-500/25 bg-black/60 backdrop-blur-sm p-4 sm:p-5 md:p-6">
        <h4 className="text-sm sm:text-base md:text-lg font-bold text-green-400 mb-3 sm:mb-4">
          📖 OPERATION HUNT
        </h4>
        <div className="space-y-2 sm:space-y-3 text-xs sm:text-sm text-green-300 font-mono">
          {[
            [
              "1.",
              <>
                <strong className="text-green-400">PHASE I</strong> unlocks
                immediately. Complete it to access{" "}
                <strong className="text-orange-400">PHASE II</strong>.
              </>,
            ],
            [
              "2.",
              <>
                <strong className="text-orange-400">PHASE II</strong> unlocks
                once Phase I is fully solved. Complete it to access the{" "}
                <strong className="text-red-400">FINAL MISSION</strong>.
              </>,
            ],
            [
              "3.",
              "Cinematic story briefings play between phases — each shown once only.",
            ],
            [
              "4.",
              "The Final Mission is sequential: challenges must be completed in order.",
            ],
          ].map(([num, text], i) => (
            <div key={i} className="flex items-start gap-2 sm:gap-3">
              <span className="text-green-600 flex-shrink-0 mt-0.5">{num}</span>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
