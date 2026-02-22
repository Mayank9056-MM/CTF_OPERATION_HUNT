"use client";

import React, { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import {
  Target,
  Zap,
  CheckCircle2,
  XCircle,
  Flag,
  Send,
  Loader2,
  AlertCircle,
  FileText,
  HelpCircle,
  Image as ImageIcon,
  FileType,
  ChevronDown,
  ChevronUp,
  Hash,
} from "lucide-react";
import { useSubmit } from "@/hooks/useSubmit";
import Image from "next/image";

export default function ChallengeModal({ challenge, isOpen, onClose }) {
  const [flagInput, setFlagInput] = useState("");
  const [subQuestionAnswers, setSubQuestionAnswers] = useState({});
  const [expandedSubQuestions, setExpandedSubQuestions] = useState(true);

  const subQuestions = challenge.subQuestions || [];
  const hasSubQuestions = subQuestions.length > 0 && challenge.hasSubQuestions;

  const submitMutation = useSubmit(() => {
    setFlagInput("");
    setSubQuestionAnswers({});
    setTimeout(() => {
      onClose();
    }, 2000);
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    if (hasSubQuestions) {
      const allAnswers = subQuestions
        .map((_, index) => subQuestionAnswers[index] || "")
        .join("|");
      if (allAnswers.replace(/\|/g, "").trim()) {
        submitMutation.mutate({
          challengeId: challenge._id,
          flag: allAnswers.trim(),
        });
      }
    } else {
      if (flagInput.trim()) {
        submitMutation.mutate({
          challengeId: challenge._id,
          flag: flagInput.trim(),
        });
      }
    }
  };

  const handleSubQuestionChange = (index, value) => {
    setSubQuestionAnswers((prev) => ({
      ...prev,
      [index]: value,
    }));
  };

  const allSubQuestionsAnswered =
    hasSubQuestions &&
    subQuestions.every((_, index) => subQuestionAnswers[index]?.trim());

  if (!isOpen) return null;

  const isSolved = challenge.isSolved || false;

  return (
    <div
      className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-6 overflow-y-auto"
      onClick={onClose}
    >
      <Card
        className="border-2 border-green-500/50 bg-slate-950 max-w-4xl w-full my-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6">
          {/* Header */}
          <div className="flex items-start justify-between mb-6">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded border-2 border-green-500 bg-green-950/50 flex items-center justify-center">
                  {challenge.type === "TASK" ? (
                    <FileText className="w-5 h-5 text-green-400" />
                  ) : (
                    <HelpCircle className="w-5 h-5 text-green-400" />
                  )}
                </div>
                <h2 className="text-3xl font-bold text-green-400">
                  {challenge.title}
                </h2>
              </div>

              <div className="flex items-center gap-2 flex-wrap">
                <Badge
                  variant="outline"
                  className="border-green-500/50 text-green-500"
                >
                  {challenge.type === "TASK" ? "Task" : "Question"}
                </Badge>
                <Badge
                  variant="outline"
                  className="border-orange-500/50 text-orange-400"
                >
                  Section {challenge.section}
                </Badge>
                <Badge
                  variant="outline"
                  className="border-orange-500/50 text-orange-400"
                >
                  {challenge.points} PTS
                </Badge>
                {hasSubQuestions && (
                  <Badge
                    variant="outline"
                    className="border-purple-500/50 text-purple-400"
                  >
                    <Hash className="w-3 h-3 mr-1" />
                    {subQuestions.length} Sub-Questions
                  </Badge>
                )}
              </div>
            </div>

            <Button
              variant="ghost"
              size="sm"
              onClick={onClose}
              className="text-green-400 hover:text-green-300 flex-shrink-0"
            >
              ✕
            </Button>
          </div>

          {/* Main Description */}
          <div className="mb-6">
            <h4 className="text-green-500 text-sm mb-2 flex items-center gap-2">
              <Target className="w-4 h-4" />
              {challenge.type === "TASK" ? "TASK DESCRIPTION" : "QUESTION"}
            </h4>
            <div className="text-green-300 leading-relaxed bg-green-950/20 p-4 rounded border border-green-500/30 whitespace-pre-wrap">
              {challenge.description}
            </div>
          </div>

          {/* Image */}
          {challenge.hasImage && challenge.imageUrl && (
            <div className="mb-6">
              <h4 className="text-blue-500 text-sm mb-2 flex items-center gap-2">
                <ImageIcon className="w-4 h-4" />
                IMAGE
              </h4>
              <div className="bg-black/40 border border-blue-500/30 rounded p-2">
                <div className="relative w-full h-100 rounded overflow-hidden">
                  <Image
                    src={challenge.imageUrl}
                    alt={challenge.title}
                    fill
                    className="object-contain"
                    priority
                  />
                </div>
              </div>
            </div>
          )}

          {/* PDF Viewer */}
          {challenge.hasPdf && challenge.pdfUrl && (
            <div className="mb-6">
              <h4 className="text-purple-500 text-sm mb-2 flex items-center gap-2">
                <FileType className="w-4 h-4" />
                DOCUMENT (VIEW ONLY)
              </h4>
              <div className="bg-black/40 border border-purple-500/30 rounded overflow-hidden">
                <iframe
                  src={`${challenge.pdfUrl}#toolbar=0&navpanes=0&scrollbar=0`}
                  className="w-full h-125"
                  title={challenge.title}
                  onContextMenu={(e) => e.preventDefault()}
                />
              </div>
              <p className="text-purple-600 text-xs mt-2 flex items-center gap-1">
                <AlertCircle className="w-3 h-3" />
                This document cannot be downloaded
              </p>
            </div>
          )}

          {/* Hint */}
          {challenge.hint && (
            <div className="mb-6">
              <h4 className="text-orange-500 text-sm mb-2 flex items-center gap-2">
                <Zap className="w-4 h-4" />
                HINT
              </h4>
              <p className="text-orange-300 text-sm bg-orange-950/20 p-4 rounded border border-orange-500/30">
                {challenge.hint}
              </p>
            </div>
          )}

          {/* ── Sub-Questions ── */}
          {hasSubQuestions && (
            <div className="mb-6">
              {/* Collapsible header */}
              <button
                type="button"
                className="w-full flex items-center justify-between mb-3 group"
                onClick={() => setExpandedSubQuestions((v) => !v)}
              >
                <h4 className="text-purple-400 text-sm flex items-center gap-2 font-semibold">
                  <HelpCircle className="w-4 h-4" />
                  SUB-QUESTIONS ({subQuestions.length}){/* Progress pill */}
                  <span className="ml-2 px-2 py-0.5 rounded-full bg-purple-950/60 border border-purple-500/40 text-purple-300 text-xs font-mono">
                    {
                      Object.values(subQuestionAnswers).filter((v) => v?.trim())
                        .length
                    }
                    /{subQuestions.length} answered
                  </span>
                </h4>
                {expandedSubQuestions ? (
                  <ChevronUp className="w-4 h-4 text-purple-400" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-purple-400" />
                )}
              </button>

              {expandedSubQuestions && (
                <div className="space-y-3 bg-purple-950/10 border border-purple-500/20 rounded-lg p-4">
                  {subQuestions.map((subQ, index) => {
                    const isAnswered = !!subQuestionAnswers[index]?.trim();

                    return (
                      <div
                        key={subQ._id || index}
                        className={`rounded-lg border p-4 transition-all duration-200 ${
                          isAnswered
                            ? "border-purple-500/50 bg-purple-950/20"
                            : "border-purple-500/20 bg-black/40"
                        }`}
                      >
                        {/* Question number + text */}
                        <div className="flex items-start gap-3 mb-3">
                          <span
                            className={`shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold border ${
                              isAnswered
                                ? "bg-purple-500 border-purple-400 text-black"
                                : "border-purple-500/50 text-purple-400"
                            }`}
                          >
                            {index + 1}
                          </span>
                          <div className="flex flex-col gap-1">
                            <p className="text-purple-300 font-semibold">
                              {subQ.question?.title ||
                                `Sub-question ${index + 1}`}
                            </p>

                            {subQ.question?.description && (
                              <p className="text-green-400 text-sm leading-snug">
                                {subQ.question.description}
                              </p>
                            )}
                          </div>
                        </div>

                        {/* Answer input (hidden when solved) */}
                        {!isSolved && (
                          <div className="ml-9">
                            <Input
                              placeholder={`Your answer for question ${index + 1}…`}
                              value={subQuestionAnswers[index] || ""}
                              onChange={(e) =>
                                handleSubQuestionChange(index, e.target.value)
                              }
                              disabled={submitMutation.isPending}
                              className="bg-slate-950 border-purple-500/40 text-purple-200 placeholder-purple-900 font-mono focus:border-purple-400 focus:ring-purple-400/20"
                            />
                          </div>
                        )}

                        {/* Solved state shows a checkmark */}
                        {isSolved && (
                          <div className="ml-9 flex items-center gap-2 text-green-400 text-sm">
                            <CheckCircle2 className="w-4 h-4" />
                            <span>Answered</span>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* Stats */}
          <div className="mb-6 p-4 bg-black/40 border border-green-500/20 rounded">
            <div className="grid grid-cols-2 gap-4 text-center">
              <div>
                <div className="text-green-600 text-xs mb-1">SOLVES</div>
                <div className="text-green-400 text-xl font-bold">
                  {challenge.solves || 0}
                </div>
              </div>
              <div>
                <div className="text-orange-600 text-xs mb-1">SECTION</div>
                <div className="text-orange-400 text-xl font-bold">
                  {challenge.section} • #{challenge.sectionOrder}
                </div>
              </div>
            </div>
          </div>

          {/* Flag / Answer Submission */}
          {isSolved ? (
            <Alert className="border-green-500/50 bg-green-950/30">
              <CheckCircle2 className="h-4 w-4 text-green-400" />
              <AlertDescription className="text-green-400">
                {challenge.type === "TASK" ? "Task" : "Question"} already
                solved! You earned {challenge.points} points.
              </AlertDescription>
            </Alert>
          ) : (
            <div>
              <h4 className="text-green-500 text-sm mb-2 flex items-center gap-2">
                <Flag className="w-4 h-4" />
                {hasSubQuestions
                  ? "SUBMIT ALL ANSWERS"
                  : challenge.type === "TASK"
                    ? "SUBMIT FLAG"
                    : "SUBMIT ANSWER"}
              </h4>

              <form onSubmit={handleSubmit} className="space-y-3">
                {/* Single-answer input (no sub-questions) */}
                {!hasSubQuestions && (
                  <div className="flex gap-2">
                    <Input
                      placeholder={
                        challenge.type === "TASK"
                          ? "CTF{...}"
                          : "Your answer..."
                      }
                      value={flagInput}
                      onChange={(e) => setFlagInput(e.target.value)}
                      disabled={submitMutation.isPending}
                      className="bg-slate-950 border-green-500/50 text-green-400 placeholder-green-900 font-mono"
                    />
                    <Button
                      type="submit"
                      disabled={submitMutation.isPending || !flagInput.trim()}
                      className="bg-green-500 hover:bg-green-600 text-black font-bold px-6"
                    >
                      {submitMutation.isPending ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : (
                        <Send className="w-4 h-4" />
                      )}
                    </Button>
                  </div>
                )}

                {/* Sub-questions submit button */}
                {hasSubQuestions && (
                  <Button
                    type="submit"
                    disabled={
                      submitMutation.isPending || !allSubQuestionsAnswered
                    }
                    className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-6 text-lg disabled:opacity-50"
                  >
                    {submitMutation.isPending ? (
                      <>
                        <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                        Submitting…
                      </>
                    ) : (
                      <>
                        <Send className="w-5 h-5 mr-2" />
                        Submit All {subQuestions.length} Answers
                      </>
                    )}
                  </Button>
                )}

                {/* Success */}
                {submitMutation.isSuccess && (
                  <Alert className="border-green-500/50 bg-green-950/30 animate-in fade-in slide-in-from-top-2">
                    <CheckCircle2 className="h-4 w-4 text-green-400" />
                    <AlertDescription className="text-green-400">
                      <strong>Correct!</strong> You earned{" "}
                      {submitMutation.data?.points} points! 🎉
                    </AlertDescription>
                  </Alert>
                )}

                {/* Error */}
                {submitMutation.isError && (
                  <Alert
                    variant="destructive"
                    className="border-red-500/50 bg-red-950/30"
                  >
                    <XCircle className="h-4 w-4" />
                    <AlertDescription className="text-red-400">
                      {submitMutation.error?.message ||
                        "Incorrect answer. Try again!"}
                    </AlertDescription>
                  </Alert>
                )}

                {/* Helper text */}
                {!submitMutation.isSuccess && !submitMutation.isError && (
                  <p className="text-green-600 text-xs flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" />
                    {hasSubQuestions
                      ? `Answer all ${subQuestions.length} sub-questions before submitting`
                      : challenge.type === "TASK"
                        ? "Flags are case-sensitive and follow CTF{...} format"
                        : "Answers are case-sensitive"}
                  </p>
                )}
              </form>
            </div>
          )}
        </div>
      </Card>
    </div>
  );
}
