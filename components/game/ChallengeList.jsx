"use client";

import React, { useState, useEffect, useRef } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Lock, CheckCircle2, ChevronRight, AlertCircle } from "lucide-react";
import ChallengeCard from "./ChallengeCard";
import SectionStory from "./SectionStory";
import EndingCredits from "./EndingCredits";

export default function ChallengeList({ challenges }) {
  const [expandedSection, setExpandedSection] = useState("A");
  const [showStory, setShowStory] = useState(null); // 'A', 'B', 'C', or null
  const [showEnding, setShowEnding] = useState(false);
  const [viewedStories, setViewedStories] = useState([]);
  const [isHydrated, setIsHydrated] = useState(false);
  const hasTriggeredRef = useRef(false);

  // Normalize challenges
  const normalized = (challenges || []).map((c) => ({
    ...c,
    subQuestions: Array.isArray(c.subQuestions) ? c.subQuestions : [],
    hasSubQuestions: Array.isArray(c.subQuestions) && c.subQuestions.length > 0,
    subQuestionsCount: Array.isArray(c.subQuestions)
      ? c.subQuestions.length
      : 0,
  }));

  const sectionA = normalized.filter((c) => c.section === "A");
  const sectionB = normalized.filter((c) => c.section === "B");
  const sectionC = normalized.filter((c) => c.section === "C");

  const sectionAComplete =
    sectionA.length > 0 && sectionA.every((c) => c.isSolved);
  const sectionBComplete =
    sectionB.length > 0 && sectionB.every((c) => c.isSolved);
  const sectionCComplete =
    sectionC.length > 0 && sectionC.every((c) => c.isSolved);

  const sectionBUnlocked = sectionAComplete;
  const sectionCUnlocked = sectionAComplete && sectionBComplete;

  // Check for story triggers from localStorage
  useEffect(() => {
    const viewed = JSON.parse(localStorage.getItem("viewed-stories") || "[]");
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setViewedStories(viewed);
    setIsHydrated(true);

    // Show Section A story on first load if not seen
    if (!viewed.includes("A")) {
      setShowStory("A");
    }
  }, []);

  // Watch for section completion to trigger next story
  useEffect(() => {
    if (!isHydrated) return; // Wait for hydration to check localStorage

    if (hasTriggeredRef.current) return;

    if (sectionAComplete && !viewedStories.includes("B") && !showStory) {
      setShowStory("B");
    }
  }, [sectionAComplete, viewedStories, showStory, isHydrated]);

  useEffect(() => {
    if (sectionBComplete && !viewedStories.includes("C") && !showStory) {
      setShowStory("C");
    }
  }, [sectionBComplete, viewedStories, showStory]);

  // Watch for final completion
  useEffect(() => {
    if (sectionCComplete && !showEnding) {
      const timer = setTimeout(() => {
        setShowEnding(true);
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [sectionCComplete, showEnding]);

  const handleStoryComplete = (section) => {
    const updated = [...viewedStories, section];
    setViewedStories(updated);
    localStorage.setItem("viewed-stories", JSON.stringify(updated));
    setShowStory(null);

    // Auto-expand the section that was just unlocked
    setExpandedSection(section);
  };

  // Calculate user stats for ending
  const totalScore = sectionA
    .concat(sectionB, sectionC)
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
    return {
      solved,
      total,
      percentage: total > 0 ? (solved / total) * 100 : 0,
    };
  };

  // Show story if triggered
  if (showStory) {
    return (
      <SectionStory
        section={showStory}
        onContinue={() => handleStoryComplete(showStory)}
      />
    );
  }

  // Show ending credits if all complete
  if (showEnding) {
    return <EndingCredits userScore={totalScore} userRank={null} />;
  }

  return (
    <div className="space-y-8">
      {sections.map((section) => {
        const progress = getSectionProgress(section.challenges);

        return (
          <Card
            key={section.id}
            className={`border-2 ${
              section.unlocked
                ? section.color === "green"
                  ? "border-green-500/40 bg-gradient-to-br from-green-950/30 to-black/80"
                  : section.color === "orange"
                    ? "border-orange-500/40 bg-gradient-to-br from-orange-950/30 to-black/80"
                    : "border-red-500/40 bg-gradient-to-br from-red-950/30 to-black/80"
                : "border-gray-500/30 bg-gray-950/20"
            } backdrop-blur-sm overflow-hidden transition-all duration-300`}
          >
            {/* Section Header */}
            <div
              className={`p-6 cursor-pointer hover:bg-white/5 transition-all ${
                !section.unlocked ? "opacity-60" : ""
              }`}
              onClick={() =>
                section.unlocked &&
                setExpandedSection(
                  expandedSection === section.id ? null : section.id,
                )
              }
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-3xl">{section.icon}</span>
                    <div>
                      <h3
                        className={`text-3xl font-bold ${
                          section.unlocked
                            ? section.color === "green"
                              ? "text-green-400"
                              : section.color === "orange"
                                ? "text-orange-400"
                                : "text-red-400"
                            : "text-gray-500"
                        }`}
                      >
                        {section.title}
                      </h3>
                      <p
                        className={`text-lg font-semibold ${
                          section.unlocked
                            ? section.color === "green"
                              ? "text-green-500"
                              : section.color === "orange"
                                ? "text-orange-500"
                                : "text-red-500"
                            : "text-gray-600"
                        }`}
                      >
                        {section.subtitle}
                      </p>
                    </div>
                  </div>

                  <p
                    className={`text-sm ml-12 ${section.unlocked ? "text-green-600" : "text-gray-600"}`}
                  >
                    {section.description}
                  </p>

                  {section.unlocked && (
                    <div className="mt-4 ml-12">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs text-green-600">Progress</span>
                        <span
                          className={`text-xs font-bold ${
                            section.color === "green"
                              ? "text-green-400"
                              : section.color === "orange"
                                ? "text-orange-400"
                                : "text-red-400"
                          }`}
                        >
                          {progress.solved}/{progress.total} (
                          {Math.round(progress.percentage)}%)
                        </span>
                      </div>
                      <div className="h-2 bg-slate-950 rounded-full overflow-hidden border border-green-500/30">
                        <div
                          className={`h-full transition-all duration-500 ${
                            section.color === "green"
                              ? "bg-gradient-to-r from-green-600 to-green-400"
                              : section.color === "orange"
                                ? "bg-gradient-to-r from-orange-600 to-orange-400"
                                : "bg-gradient-to-r from-red-600 to-red-400"
                          }`}
                          style={{ width: `${progress.percentage}%` }}
                        />
                      </div>
                    </div>
                  )}
                </div>

                <div className="flex flex-col items-end gap-2">
                  {!section.unlocked && (
                    <Badge
                      variant="outline"
                      className="border-gray-500 text-gray-400 px-4 py-2"
                    >
                      <Lock className="w-4 h-4 mr-2" />
                      LOCKED
                    </Badge>
                  )}
                  {section.completed && (
                    <Badge
                      variant="outline"
                      className="border-green-500 text-green-400 px-4 py-2"
                    >
                      <CheckCircle2 className="w-4 h-4 mr-2" />
                      COMPLETED
                    </Badge>
                  )}
                  {section.isSequential && section.unlocked && (
                    <Badge
                      variant="outline"
                      className="border-red-500 text-red-400 px-4 py-2"
                    >
                      <AlertCircle className="w-4 h-4 mr-2" />
                      SEQUENTIAL
                    </Badge>
                  )}
                  {section.unlocked && expandedSection !== section.id && (
                    <ChevronRight className="w-6 h-6 text-green-400 mt-2" />
                  )}
                </div>
              </div>

              {!section.unlocked && (
                <div className="mt-4 p-4 bg-gray-950/50 border border-gray-500/30 rounded-lg ml-12">
                  <div className="flex items-start gap-3">
                    <Lock className="w-5 h-5 text-gray-400 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-gray-400 text-sm font-semibold mb-1">
                        {section.id === "B"
                          ? "Complete PHASE I to unlock"
                          : "Complete PHASE I and PHASE II to unlock"}
                      </p>
                      <p className="text-gray-600 text-xs">
                        {section.id === "B"
                          ? "Solve all challenges in Phase I"
                          : "Complete all previous phases"}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {section.isSequential && section.unlocked && (
                <div className="mt-4 p-4 bg-red-950/20 border border-red-500/30 rounded-lg ml-12">
                  <div className="flex items-start gap-3">
                    <AlertCircle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-red-400 text-sm font-semibold mb-1">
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

            {section.unlocked && expandedSection === section.id && (
              <div className="border-t border-green-500/20">
                <div className="p-6">
                  {section.challenges.length === 0 ? (
                    <div className="text-center py-16 text-gray-600">
                      <p className="text-lg mb-2">No challenges available</p>
                    </div>
                  ) : (
                    <div className="space-y-4">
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
      <Card className="border-green-500/30 bg-black/60 backdrop-blur-sm p-6">
        <h4 className="text-lg font-bold text-green-400 mb-4">
          📖 OPERATION HUNT
        </h4>
        <div className="space-y-3 text-sm text-green-300">
          <div className="flex items-start gap-2">
            <span className="text-green-500 mt-0.5">1.</span>
            <p>
              Complete <strong className="text-green-400">PHASE I</strong> to
              unlock <strong className="text-orange-400">PHASE II</strong>
            </p>
          </div>
          <div className="flex items-start gap-2">
            <span className="text-green-500 mt-0.5">2.</span>
            <p>
              Complete both phases to unlock the{" "}
              <strong className="text-red-400">FINAL MISSION</strong>
            </p>
          </div>
          <div className="flex items-start gap-2">
            <span className="text-green-500 mt-0.5">3.</span>
            <p>Story briefings appear between sections</p>
          </div>
        </div>
      </Card>
    </div>
  );
}
