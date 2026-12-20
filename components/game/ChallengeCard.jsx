"use client";

import React, { useState } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  CheckCircle2,
  Lock,
  FileText,
  HelpCircle,
  List,
  ChevronRight,
} from "lucide-react";
import ChallengeModal from "./ChallengeModal";

export default function ChallengeCard({
  challenge,
  sectionColor = "green",
  showOrder = false,
  orderNumber = 1,
  isSequential = false,
}) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const getTypeIcon = (type) => {
    return type === "TASK" ? (
      <FileText className="w-5 h-5" />
    ) : (
      <HelpCircle className="w-5 h-5" />
    );
  };

  const getTypeLabel = (type) => {
    return type === "TASK" ? "Task" : "Question";
  };

  const getColorClasses = (color) => {
    switch (color) {
      case "green":
        return {
          border: "border-green-500",
          bg: "bg-green-950/50",
          text: "text-green-400",
          hover: "hover:border-green-400",
        };
      case "orange":
        return {
          border: "border-orange-500",
          bg: "bg-orange-950/50",
          text: "text-orange-400",
          hover: "hover:border-orange-400",
        };
      case "red":
        return {
          border: "border-red-500",
          bg: "bg-red-950/50",
          text: "text-red-400",
          hover: "hover:border-red-400",
        };
      default:
        return {
          border: "border-green-500",
          bg: "bg-green-950/50",
          text: "text-green-400",
          hover: "hover:border-green-400",
        };
    }
  };

  const isSolved = challenge.isSolved || false;
  const isLocked = !challenge.isUnlocked;
  const colors = getColorClasses(sectionColor);

  const handleOpen = () => {
    if (!isLocked) setIsModalOpen(true);
  };

  return (
    <>
      <Card
        role={isLocked ? undefined : "button"}
        tabIndex={isLocked ? -1 : 0}
        aria-disabled={isLocked}
        onKeyDown={(e) => {
          if (!isLocked && (e.key === "Enter" || e.key === " ")) {
            e.preventDefault();
            handleOpen();
          }
        }}
        className={`border-2 ${
          isSolved
            ? "border-green-500/50 bg-green-950/20"
            : isLocked
              ? "border-gray-500/30 bg-gray-950/10"
              : `${colors.border}/40 bg-black/60`
        } backdrop-blur-sm relative overflow-hidden group transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-400 ${
          isLocked
            ? "cursor-not-allowed opacity-50"
            : `cursor-pointer ${colors.hover}`
        }`}
        onClick={handleOpen}
      >
        {/* Glow effect */}
        {!isLocked && !isSolved && (
          <div
            className={`absolute -inset-1 bg-gradient-to-br opacity-0 group-hover:opacity-20 blur-xl transition-opacity ${
              sectionColor === "green"
                ? "from-green-500 to-green-700"
                : sectionColor === "orange"
                  ? "from-orange-500 to-orange-700"
                  : "from-red-500 to-red-700"
            }`}
          />
        )}

        <div className="relative z-10 p-5">
          <div className="flex items-start gap-4">
            {/* Order Number (for sequential) */}
            {showOrder && (
              <div
                className={`w-12 h-12 rounded-full border-2 ${
                  isSolved
                    ? "border-green-500 bg-green-950/50"
                    : `${colors.border} ${colors.bg}`
                } flex items-center justify-center flex-shrink-0`}
              >
                <span
                  className={`text-xl font-bold ${
                    isSolved ? "text-green-400" : colors.text
                  }`}
                >
                  {orderNumber}
                </span>
              </div>
            )}

            {/* Type Icon */}
            <div
              className={`w-12 h-12 rounded border-2 ${
                isSolved
                  ? "border-green-500 bg-green-950/50"
                  : `${colors.border} ${colors.bg}`
              } flex items-center justify-center flex-shrink-0`}
            >
              <span className={isSolved ? "text-green-400" : colors.text}>
                {getTypeIcon(challenge.type)}
              </span>
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-4 mb-3">
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-green-400 mb-2">
                    {challenge.title}
                  </h3>
                  <div className="flex items-center gap-2 flex-wrap">
                    <Badge
                      variant="outline"
                      className={`text-xs ${
                        isSolved
                          ? "border-green-500 text-green-500"
                          : `${colors.border} ${colors.text}`
                      }`}
                    >
                      {getTypeLabel(challenge.type)}
                    </Badge>
                    {challenge.hasSubQuestions && (
                      <Badge
                        variant="outline"
                        className="text-xs border-purple-500 text-purple-400"
                      >
                        <List className="w-3 h-3 mr-1" />
                        {challenge.subQuestionsCount} Parts
                      </Badge>
                    )}
                  </div>
                </div>

                {/* Points */}
                <div className="text-right flex-shrink-0">
                  <div className="text-3xl font-bold text-orange-400">
                    {challenge.points}
                  </div>
                  <div className="text-xs text-orange-600">PTS</div>
                </div>
              </div>

              {/* Description */}
              <p className="text-green-300/80 text-sm mb-3 line-clamp-2">
                {challenge.description}
              </p>

              {/* Media Badges */}
              {(challenge.hasImage || challenge.hasPdf) && (
                <div className="flex items-center gap-2 mb-3">
                  {challenge.hasImage && (
                    <Badge
                      variant="outline"
                      className="text-xs border-blue-500/50 text-blue-400"
                    >
                      📷 Image
                    </Badge>
                  )}
                  {challenge.hasPdf && (
                    <Badge
                      variant="outline"
                      className="text-xs border-purple-500/50 text-purple-400"
                    >
                      📄 Document
                    </Badge>
                  )}
                </div>
              )}

              {/* Footer */}
              <div className="flex items-center justify-between pt-3 border-t border-green-500/20">
                <div className="flex items-center gap-4 text-xs">
                  <span className="text-green-600">
                    Section {challenge.section} • #{challenge.sectionOrder}
                  </span>
                  {challenge.solves > 0 && (
                    <span className="text-green-600">
                      {challenge.solves} solves
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  {isLocked && (
                    <div className="flex items-center gap-1 text-xs text-gray-500">
                      <Lock className="w-4 h-4" />
                      <span>Locked</span>
                    </div>
                  )}
                  {isSolved && (
                    <div className="flex items-center gap-1 text-xs text-green-400 font-semibold">
                      <CheckCircle2 className="w-4 h-4" />
                      <span>SOLVED</span>
                    </div>
                  )}
                  {!isLocked && !isSolved && (
                    <ChevronRight className="w-5 h-5 text-green-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Challenge Modal */}
      {isModalOpen && (
        <ChallengeModal
          challenge={challenge}
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
        />
      )}
    </>
  );
}
