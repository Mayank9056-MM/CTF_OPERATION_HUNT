"use client";

import React, { useState, useEffect, useRef } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Lock, CheckCircle2, ChevronRight, AlertCircle } from "lucide-react";
import ChallengeCard from "./ChallengeCard";
import SectionStory from "./SectionStory";
import EndingCredits from "./EndingCredits";

// Keys stored in localStorage
const STORY_KEY = "op-hunt:viewed-stories"; // JSON array of section IDs e.g. ["A","B"]
const ENDING_KEY = "op-hunt:ending-seen";

export default function ChallengeList({ challenges }) {
  const [expandedSection, setExpandedSection] = useState("A");
  const [showStory, setShowStory] = useState(null); // 'A'|'B'|'C'|null
  const [showEnding, setShowEnding] = useState(false);
  const [viewedStories, setViewedStories] = useState([]);
  const [isHydrated, setIsHydrated] = useState(false);

  // Normalize challenges
  const normalized = (challenges || []).map((c) => ({
    ...c,
    subQuestions: Array.isArray(c.subQuestions) ? c.subQuestions : [],
    hasSubQuestions: Array.isArray(c.subQuestions) && c.subQuestions.length > 0,
    subQuestionsCount: Array.isArray(c.subQuestions) ? c.subQuestions.length : 0,
  }));

  const sectionA = normalized.filter((c) => c.section === "A");
  const sectionB = normalized.filter((c) => c.section === "B");
  const sectionC = normalized.filter((c) => c.section === "C");

  const sectionAComplete = sectionA.length > 0 && sectionA.every((c) => c.isSolved);
  const sectionBComplete = sectionB.length > 0 && sectionB.every((c) => c.isSolved);
  const sectionCComplete = sectionC.length > 0 && sectionC.every((c) => c.isSolved);

  const sectionBUnlocked = sectionAComplete;
  const sectionCUnlocked = sectionAComplete && sectionBComplete;

  // Hydrate from localStorage once
  useEffect(() => {
    const viewed = JSON.parse(localStorage.getItem(STORY_KEY) || "[]");
    setViewedStories(viewed);
    setIsHydrated(true);

    // Show Section A intro on very first visit (if not seen)
    if (!viewed.includes("A")) {
      setShowStory("A");
    }
  }, []);

  // Trigger B story when section A complete
  useEffect(() => {
    if (!isHydrated) return;
    if (showStory) return; // already showing a story
    if (sectionAComplete && !viewedStories.includes("B")) {
      setShowStory("B");
    }
  }, [sectionAComplete, isHydrated]); // eslint-disable-line

  // Trigger C story when section B complete
  useEffect(() => {
    if (!isHydrated) return;
    if (showStory) return;
    if (sectionBComplete && !viewedStories.includes("C")) {
      setShowStory("C");
    }
  }, [sectionBComplete, isHydrated]); // eslint-disable-line

  // Ending when all complete
  useEffect(() => {
    if (!isHydrated) return;
    const endingSeen = localStorage.getItem(ENDING_KEY) === "true";
    if (sectionCComplete && !showEnding && !endingSeen) {
      const t = setTimeout(() => {
        localStorage.setItem(ENDING_KEY, "true");
        setShowEnding(true);
      }, 2000);
      return () => clearTimeout(t);
    }
  }, [sectionCComplete, isHydrated]); // eslint-disable-line

  const handleStoryComplete = (section) => {
    const updated = [...viewedStories, section];
    setViewedStories(updated);
    localStorage.setItem(STORY_KEY, JSON.stringify(updated));
    setShowStory(null);
    // Auto-expand unlocked section
    if (section === "A") setExpandedSection("A");
    if (section === "B") setExpandedSection("B");
    if (section === "C") setExpandedSection("C");
  };

  const totalScore = [...sectionA, ...sectionB, ...sectionC]
    .filter((c) => c.isSolved)
    .reduce((sum, c) => sum + (c.points || 0), 0);

  const sections = [
    {
      id: "A",
      title: "PHASE I",
      subtitle: "The Attack",
      description: "Investigate the incident that started the hunt",
      challenges: sectionA,
      unlocked: true,
      completed: sectionAComplete,
      color: "green",
      icon: "🔍",
    },
    {
      id: "B",
      title: "PHASE II",
      subtitle: "The Hunt",
      description: "Track the target through mountains and communications",
      challenges: sectionB,
      unlocked: sectionBUnlocked,
      completed: sectionBComplete,
      color: "orange",
      icon: "🧩",
    },
    {
      id: "C",
      title: "FINAL MISSION",
      subtitle: "The Compound",
      description: "Verify the location and complete the operation",
      challenges: sectionC,
      unlocked: sectionCUnlocked,
      completed: sectionCComplete,
      color: "red",
      icon: "🎯",
      isSequential: true,
    },
  ];

  const getSectionProgress = (challenges) => {
    const solved = challenges.filter((c) => c.isSolved).length;
    const total = challenges.length;
    return { solved, total, percentage: total > 0 ? (solved / total) * 100 : 0 };
  };

  // Show story overlay
  if (showStory) {
    return <SectionStory section={showStory} onContinue={() => handleStoryComplete(showStory)} />;
  }

  if (showEnding) {
    return <EndingCredits userScore={totalScore} userRank={null} />;
  }

  const colorMap = {
    green: {
      border: "border-green-500/40",
      bg: "bg-gradient-to-br from-green-950/30 to-black/80",
      text: "text-green-400",
      sub: "text-green-500",
      desc: "text-green-600",
      bar: "bg-gradient-to-r from-green-600 to-green-400",
      badge: "border-green-500 text-green-400",
    },
    orange: {
      border: "border-orange-500/40",
      bg: "bg-gradient-to-br from-orange-950/30 to-black/80",
      text: "text-orange-400",
      sub: "text-orange-500",
      desc: "text-orange-600",
      bar: "bg-gradient-to-r from-orange-600 to-orange-400",
      badge: "border-orange-500 text-orange-400",
    },
    red: {
      border: "border-red-500/40",
      bg: "bg-gradient-to-br from-red-950/30 to-black/80",
      text: "text-red-400",
      sub: "text-red-500",
      desc: "text-red-600",
      bar: "bg-gradient-to-r from-red-600 to-red-400",
      badge: "border-red-500 text-red-400",
    },
  };

  return (
    <div className="space-y-6 sm:space-y-8">
      {sections.map((section) => {
        const progress = getSectionProgress(section.challenges);
        const c = section.unlocked ? colorMap[section.color] : null;

        return (
          <Card
            key={section.id}
            className={`border-2 ${
              section.unlocked ? `${c.border} ${c.bg}` : "border-gray-500/30 bg-gray-950/20"
            } backdrop-blur-sm overflow-hidden transition-all duration-300`}
          >
            {/* Header */}
            <div
              className={`p-4 sm:p-6 cursor-pointer hover:bg-white/5 transition-all ${!section.unlocked ? "opacity-60" : ""}`}
              onClick={() =>
                section.unlocked &&
                setExpandedSection(expandedSection === section.id ? null : section.id)
              }
            >
              <div className="flex items-start justify-between gap-3 sm:gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 sm:gap-3 mb-2">
                    <span className="text-2xl sm:text-3xl flex-shrink-0">{section.icon}</span>
                    <div className="min-w-0">
                      <h3 className={`text-xl sm:text-3xl font-bold ${section.unlocked ? c.text : "text-gray-500"}`}>
                        {section.title}
                      </h3>
                      <p className={`text-sm sm:text-lg font-semibold ${section.unlocked ? c.sub : "text-gray-600"}`}>
                        {section.subtitle}
                      </p>
                    </div>
                  </div>

                  <p className={`text-xs sm:text-sm ml-9 sm:ml-12 ${section.unlocked ? c.desc : "text-gray-600"}`}>
                    {section.description}
                  </p>

                  {section.unlocked && (
                    <div className="mt-3 sm:mt-4 ml-9 sm:ml-12">
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-xs text-green-600">Progress</span>
                        <span className={`text-xs font-bold ${c.text}`}>
                          {progress.solved}/{progress.total} ({Math.round(progress.percentage)}%)
                        </span>
                      </div>
                      <div className="h-1.5 sm:h-2 bg-slate-950 rounded-full overflow-hidden border border-green-500/30">
                        <div
                          className={`h-full transition-all duration-500 ${c.bar}`}
                          style={{ width: `${progress.percentage}%` }}
                        />
                      </div>
                    </div>
                  )}
                </div>

                {/* Right badges */}
                <div className="flex flex-col items-end gap-2 flex-shrink-0">
                  {!section.unlocked && (
                    <Badge variant="outline" className="border-gray-500 text-gray-400 px-2 sm:px-4 py-1 sm:py-2 text-xs">
                      <Lock className="w-3 h-3 mr-1 sm:mr-2" />
                      <span className="hidden sm:inline">LOCKED</span>
                    </Badge>
                  )}
                  {section.completed && (
                    <Badge variant="outline" className={`${c?.badge} px-2 sm:px-4 py-1 sm:py-2 text-xs`}>
                      <CheckCircle2 className="w-3 h-3 mr-1 sm:mr-2" />
                      <span className="hidden sm:inline">COMPLETE</span>
                    </Badge>
                  )}
                  {section.isSequential && section.unlocked && (
                    <Badge variant="outline" className="border-red-500 text-red-400 px-2 sm:px-4 py-1 sm:py-2 text-xs">
                      <AlertCircle className="w-3 h-3 mr-1 sm:mr-2" />
                      <span className="hidden sm:inline">SEQ</span>
                    </Badge>
                  )}
                  {section.unlocked && expandedSection !== section.id && (
                    <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6 text-green-400 mt-1 sm:mt-2" />
                  )}
                </div>
              </div>

              {/* Lock notice */}
              {!section.unlocked && (
                <div className="mt-3 sm:mt-4 p-3 sm:p-4 bg-gray-950/50 border border-gray-500/30 rounded-lg ml-9 sm:ml-12">
                  <div className="flex items-start gap-2 sm:gap-3">
                    <Lock className="w-4 h-4 text-gray-400 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-gray-400 text-xs sm:text-sm font-semibold mb-0.5">
                        {section.id === "B" ? "Complete PHASE I to unlock" : "Complete PHASE I and PHASE II to unlock"}
                      </p>
                      <p className="text-gray-600 text-xs">
                        {section.id === "B" ? "Solve all challenges in Phase I" : "Complete all previous phases"}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Sequential notice */}
              {section.isSequential && section.unlocked && (
                <div className="mt-3 sm:mt-4 p-3 sm:p-4 bg-red-950/20 border border-red-500/30 rounded-lg ml-9 sm:ml-12">
                  <div className="flex items-start gap-2 sm:gap-3">
                    <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-red-400 text-xs sm:text-sm font-semibold mb-0.5">Sequential Mission Mode</p>
                      <p className="text-red-600 text-xs">Challenges must be completed in order</p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Expanded challenges */}
            {section.unlocked && expandedSection === section.id && (
              <div className="border-t border-green-500/20">
                <div className="p-4 sm:p-6">
                  {section.challenges.length === 0 ? (
                    <div className="text-center py-12 text-gray-600">
                      <p className="text-base sm:text-lg mb-2">No challenges available</p>
                    </div>
                  ) : (
                    <div className="space-y-3 sm:space-y-4">
                      {section.challenges.map((challenge, idx) => (
                        <ChallengeCard
                          key={challenge._id}
                          challenge={challenge}
                          sectionColor={section.color}
                          showOrder={section.isSequential}
                          orderNumber={idx + 1}
                          isSequential={section.isSequential}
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
      <Card className="border-green-500/30 bg-black/60 backdrop-blur-sm p-4 sm:p-6">
        <h4 className="text-base sm:text-lg font-bold text-green-400 mb-3 sm:mb-4">📖 OPERATION HUNT</h4>
        <div className="space-y-2 sm:space-y-3 text-xs sm:text-sm text-green-300">
          <div className="flex items-start gap-2">
            <span className="text-green-500 mt-0.5 flex-shrink-0">1.</span>
            <p>Complete <strong className="text-green-400">PHASE I</strong> to unlock <strong className="text-orange-400">PHASE II</strong></p>
          </div>
          <div className="flex items-start gap-2">
            <span className="text-green-500 mt-0.5 flex-shrink-0">2.</span>
            <p>Complete both phases to unlock the <strong className="text-red-400">FINAL MISSION</strong></p>
          </div>
          <div className="flex items-start gap-2">
            <span className="text-green-500 mt-0.5 flex-shrink-0">3.</span>
            <p>Story briefings appear between sections — each shown only once</p>
          </div>
        </div>
      </Card>
    </div>
  );
}