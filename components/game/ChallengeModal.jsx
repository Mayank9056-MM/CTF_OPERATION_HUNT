"use client";

import React, { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import Linkify from "linkify-react";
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
  Download,
  Eye,
  X,
  Lightbulb,
  Lock,
  Unlock,
} from "lucide-react";
import { useSubmit } from "@/hooks/useSubmit";
import { useHint } from "@/hooks/useHint";

export default function ChallengeModal({ challenge, isOpen, onClose }) {
  const [flagInput, setFlagInput] = useState("");
  const [subQuestionAnswers, setSubQuestionAnswers] = useState({});
  const [expandedSubQuestions, setExpandedSubQuestions] = useState(true);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [imageModalOpen, setImageModalOpen] = useState(false);
  const [expandedHints, setExpandedHints] = useState(false);
  const [revealedHints, setRevealedHints] = useState(() =>
    Array.isArray(challenge.hintsUsed) ? challenge.hintsUsed : [],
  );
  const [hintTexts, setHintTexts] = useState(() => {
    const initial = {};
    (challenge.hints || []).forEach((h, idx) => {
      const hintIndex = h.index ?? idx;
      if (h.isUsed && h.text) {
        initial[hintIndex] = h.text;
      }
    });
    return initial;
  });

  // Sync persisted hint state when challenge refetches
  React.useEffect(() => {
    if (Array.isArray(challenge.hintsUsed)) {
      setRevealedHints((prev) =>
        Array.from(new Set([...prev, ...challenge.hintsUsed])),
      );
    }
    if (Array.isArray(challenge.hints)) {
      setHintTexts((prev) => {
        const next = { ...prev };
        challenge.hints.forEach((h, idx) => {
          const hintIndex = h.index ?? idx;
          if (h.isUsed && h.text) {
            next[hintIndex] = h.text;
          }
        });
        return next;
      });
    }
  }, [challenge.hintsUsed, challenge.hints]);

  // Close modal on Escape & lock background scroll
  React.useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        if (imageModalOpen) setImageModalOpen(false);
        else onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, imageModalOpen, onClose]);

  const subQuestions = challenge.subQuestions || [];
  const hasSubQuestions = subQuestions.length > 0 && challenge.hasSubQuestions;
  const hints = challenge.hints || [];
  const hasHints = hints.length > 0;

  const submitMutation = useSubmit(() => {
    setFlagInput("");
    setSubQuestionAnswers({});
    setTimeout(() => {
      onClose();
    }, 2000);
  });

  const hintMutation = useHint();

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

  const handleHintRequest = (hintIndex) => {
    if (revealedHints.includes(hintIndex)) return;

    hintMutation.mutate(
      {
        challengeId: challenge._id,
        hintIndex: hintIndex,
      },
      {
        onSuccess: (data) => {
          if (data.success) {
            setRevealedHints((prev) =>
              prev.includes(hintIndex) ? prev : [...prev, hintIndex],
            );
            if (data.hint) {
              setHintTexts((prev) => ({ ...prev, [hintIndex]: data.hint }));
            }
          }
        },
      },
    );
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
  const images = challenge.imageUrl || [];
  const files = challenge.files || [];

  return (
    <>
      <div
        className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4 md:p-6 overflow-y-auto"
        onClick={onClose}
      >
        <Card
          className="border-2 border-green-500/50 bg-slate-950 w-full max-w-4xl my-8 max-h-[90vh] overflow-y-auto"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="p-4 md:p-6">
            {/* Header */}
            <div className="flex items-start justify-between gap-4 mb-6">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 md:gap-3 mb-2 flex-wrap">
                  <div className="w-8 h-8 md:w-10 md:h-10 rounded border-2 border-green-500 bg-green-950/50 flex items-center justify-center flex-shrink-0">
                    {challenge.type === "TASK" ? (
                      <FileText className="w-4 h-4 md:w-5 md:h-5 text-green-400" />
                    ) : (
                      <HelpCircle className="w-4 h-4 md:w-5 md:h-5 text-green-400" />
                    )}
                  </div>
                  <h2 className="text-xl md:text-3xl font-bold text-green-400 break-words">
                    {challenge.title}
                  </h2>
                </div>

                <div className="flex items-center gap-2 flex-wrap">
                  <Badge
                    variant="outline"
                    className="border-green-500/50 text-green-500 text-xs"
                  >
                    {challenge.type === "TASK" ? "Task" : "Question"}
                  </Badge>
                  <Badge
                    variant="outline"
                    className="border-orange-500/50 text-orange-400 text-xs"
                  >
                    Section {challenge.section}
                  </Badge>
                  <Badge
                    variant="outline"
                    className="border-orange-500/50 text-orange-400 text-xs"
                  >
                    {challenge.points} PTS
                  </Badge>
                  {hasSubQuestions && (
                    <Badge
                      variant="outline"
                      className="border-purple-500/50 text-purple-400 text-xs"
                    >
                      <Hash className="w-3 h-3 mr-1" />
                      {subQuestions.length} Parts
                    </Badge>
                  )}
                  {hasHints && (
                    <Badge
                      variant="outline"
                      className="border-yellow-500/50 text-yellow-400 text-xs"
                    >
                      <Lightbulb className="w-3 h-3 mr-1" />
                      {hints.length} Hints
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
                <X className="w-4 h-4" />
              </Button>
            </div>

            {/* Main Description */}
            <div className="mb-6">
              <h4 className="text-green-500 text-sm mb-2 flex items-center gap-2">
                <Target className="w-4 h-4" />
                {challenge.type === "TASK" ? "TASK DESCRIPTION" : "QUESTION"}
              </h4>
              <div className="text-green-300 text-sm md:text-base leading-relaxed bg-green-950/20 p-4 rounded border border-green-500/30 whitespace-pre-wrap break-words">
                <Linkify
                  options={{
                    target: "_blank",
                    rel: "noopener noreferrer",
                    className:
                      "text-orange-400 underline hover:text-orange-300 transition-colors",
                  }}
                >
                  {challenge.description}
                </Linkify>
              </div>
            </div>

            {/* Images - Downloadable */}
            {challenge.hasImage && images.length > 0 && (
              <div className="mb-6">
                <h4 className="text-blue-500 text-sm mb-2 flex items-center gap-2">
                  <ImageIcon className="w-4 h-4" />
                  IMAGES ({images.length})
                </h4>
                <div className="bg-black/40 border border-blue-500/30 rounded p-3 md:p-4">
                  <div className="space-y-4">
                    {images.map((url, index) => (
                      <div
                        key={index}
                        className="bg-black/60 border border-blue-500/20 rounded-lg p-3 md:p-4"
                      >
                        <div
                          className="relative w-full mb-3 cursor-pointer group"
                          onClick={() => {
                            setSelectedImageIndex(index);
                            setImageModalOpen(true);
                          }}
                        >
                          <img
                            src={url}
                            alt={`${challenge.title} - Image ${index + 1}`}
                            className="w-full max-h-48 md:max-h-64 object-contain rounded"
                          />
                          <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                            <Eye className="w-8 h-8 text-white" />
                          </div>
                        </div>
                        <a
                          href={url}
                          download={`challenge-${challenge._id}-image-${index + 1}.jpg`}
                          className="flex items-center justify-center gap-2 w-full px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded font-semibold text-sm transition-colors"
                        >
                          <Download className="w-4 h-4" />
                          Download Image {index + 1}
                        </a>
                      </div>
                    ))}
                  </div>
                  <p className="text-blue-400 text-xs mt-3 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" />
                    Images may contain metadata. Use tools to extract EXIF data.
                  </p>
                </div>
              </div>
            )}

            {/* PDF - Non-downloadable */}
            {challenge.hasPdf && challenge.pdfUrl && (
              <div className="mb-6">
                <h4 className="text-purple-500 text-sm mb-2 flex items-center gap-2">
                  <FileType className="w-4 h-4" />
                  DOCUMENT (VIEW ONLY)
                </h4>
                <div className="bg-black/40 border border-purple-500/30 rounded overflow-hidden">
                  <iframe
                    src={`${challenge.pdfUrl}#toolbar=0&navpanes=0&scrollbar=0`}
                    className="w-full h-64 md:h-96 lg:h-[500px]"
                    title={challenge.title}
                    onContextMenu={(e) => e.preventDefault()}
                  />
                </div>
                <p className="text-purple-600 text-xs mt-2 flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" />
                  This document cannot be downloaded - view only
                </p>
              </div>
            )}

            {/* Additional Files */}
            {files.length > 0 && (
              <div className="mb-6">
                <h4 className="text-green-500 text-sm mb-2 flex items-center gap-2">
                  <Download className="w-4 h-4" />
                  DOWNLOADABLE FILES ({files.length})
                </h4>
                <div className="bg-black/40 border border-green-500/30 rounded p-3 md:p-4">
                  <div className="space-y-2">
                    {files.map((file, index) => (
                      <a
                        key={index}
                        href={file.url}
                        download={file.name}
                        className="flex items-center justify-between p-3 bg-green-950/20 border border-green-500/30 rounded hover:border-green-500 transition-all group"
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <FileText className="w-4 h-4 text-green-400 flex-shrink-0" />
                          <span className="text-green-400 text-sm truncate">
                            {file.name}
                          </span>
                        </div>
                        <Download className="w-4 h-4 text-green-600 group-hover:text-green-400 flex-shrink-0" />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Hints System */}
            {hasHints && !isSolved && (
              <div className="mb-6">
                <button
                  type="button"
                  className="w-full flex items-center justify-between mb-3 group"
                  onClick={() => setExpandedHints((v) => !v)}
                >
                  <h4 className="text-yellow-400 text-sm flex items-center gap-2 font-semibold flex-wrap">
                    <Lightbulb className="w-4 h-4 flex-shrink-0" />
                    <span>HINTS AVAILABLE ({hints.length})</span>
                    <span className="px-2 py-0.5 rounded-full bg-yellow-950/60 border border-yellow-500/40 text-yellow-300 text-xs font-mono">
                      {revealedHints.length}/{hints.length} used
                    </span>
                  </h4>
                  {expandedHints ? (
                    <ChevronUp className="w-4 h-4 text-yellow-400 flex-shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-yellow-400 flex-shrink-0" />
                  )}
                </button>

                {expandedHints && (
                  <div className="space-y-3 bg-yellow-950/10 border border-yellow-500/20 rounded-lg p-3 md:p-4">
                    <div className="flex items-start gap-2 p-2 bg-yellow-950/20 border border-yellow-500/30 rounded">
                      <AlertCircle className="w-4 h-4 text-yellow-400 flex-shrink-0 mt-0.5" />
                      <p className="text-yellow-300 text-xs leading-relaxed">
                        Each hint deducts points from your score. Use wisely!
                      </p>
                    </div>

                    {hints.map((hint, index) => {
                      const isRevealed = revealedHints.includes(index);
                      const isLoading =
                        hintMutation.isPending &&
                        hintMutation.variables?.hintIndex === index;

                      return (
                        <div
                          key={index}
                          className={`rounded-lg border p-3 md:p-4 transition-all duration-200 ${
                            isRevealed
                              ? "border-yellow-500/50 bg-yellow-950/20"
                              : "border-yellow-500/20 bg-black/40"
                          }`}
                        >
                          <div className="flex items-start justify-between gap-3 mb-3">
                            <div className="flex items-center gap-2">
                              <span
                                className={`shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold border ${
                                  isRevealed
                                    ? "bg-yellow-500 border-yellow-400 text-black"
                                    : "border-yellow-500/50 text-yellow-400"
                                }`}
                              >
                                {index + 1}
                              </span>
                              <span className="text-yellow-300 font-semibold text-sm">
                                Hint {index + 1}
                              </span>
                            </div>
                            <Badge
                              variant="outline"
                              className="border-red-500/50 text-red-400 text-xs flex-shrink-0"
                            >
                              -{hint.penalty} PTS
                            </Badge>
                          </div>

                          {isRevealed ? (
                            <div className="bg-yellow-950/30 border border-yellow-500/30 rounded p-3">
                              <p className="text-yellow-200 text-sm leading-relaxed">
                                {hintTexts[index] ?? hint.text ?? "Loading hint..."}
                              </p>
                            </div>
                          ) : (
                            <Button
                              onClick={() => handleHintRequest(index)}
                              disabled={isLoading || hintMutation.isPending}
                              className="w-full bg-yellow-600 hover:bg-yellow-700 text-black font-semibold text-sm py-2 transition-colors disabled:opacity-50"
                            >
                              {isLoading ? (
                                <>
                                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                                  Revealing...
                                </>
                              ) : (
                                <>
                                  <Unlock className="w-4 h-4 mr-2" />
                                  Reveal Hint (costs {hint.penalty} points)
                                </>
                              )}
                            </Button>
                          )}
                        </div>
                      );
                    })}

                    {hintMutation.isError && (
                      <Alert
                        variant="destructive"
                        className="border-red-500/50 bg-red-950/30"
                      >
                        <XCircle className="h-4 w-4" />
                        <AlertDescription className="text-red-400 text-sm">
                          {hintMutation.error?.message ||
                            "Failed to reveal hint"}
                        </AlertDescription>
                      </Alert>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* Sub-Questions */}
            {hasSubQuestions && (
              <div className="mb-6">
                <button
                  type="button"
                  className="w-full flex items-center justify-between mb-3 group"
                  onClick={() => setExpandedSubQuestions((v) => !v)}
                >
                  <h4 className="text-purple-400 text-sm flex items-center gap-2 font-semibold flex-wrap">
                    <HelpCircle className="w-4 h-4 flex-shrink-0" />
                    <span>SUB-QUESTIONS ({subQuestions.length})</span>
                    <span className="px-2 py-0.5 rounded-full bg-purple-950/60 border border-purple-500/40 text-purple-300 text-xs font-mono">
                      {
                        Object.values(subQuestionAnswers).filter((v) =>
                          v?.trim(),
                        ).length
                      }
                      /{subQuestions.length}
                    </span>
                  </h4>
                  {expandedSubQuestions ? (
                    <ChevronUp className="w-4 h-4 text-purple-400 flex-shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-purple-400 flex-shrink-0" />
                  )}
                </button>

                {expandedSubQuestions && (
                  <div className="space-y-3 bg-purple-950/10 border border-purple-500/20 rounded-lg p-3 md:p-4">
                    {subQuestions.map((subQ, index) => {
                      const isAnswered = !!subQuestionAnswers[index]?.trim();

                      return (
                        <div
                          key={subQ._id || index}
                          className={`rounded-lg border p-3 md:p-4 transition-all duration-200 ${
                            isAnswered
                              ? "border-purple-500/50 bg-purple-950/20"
                              : "border-purple-500/20 bg-black/40"
                          }`}
                        >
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
                            <div className="flex flex-col gap-1 min-w-0">
                              <p className="text-purple-300 font-semibold text-sm md:text-base break-words">
                                {subQ.question?.title ||
                                  `Sub-question ${index + 1}`}
                              </p>
                              {subQ.question?.description && (
                                <p className="text-green-400 text-xs md:text-sm leading-snug break-words">
                                  {subQ.question.description}
                                </p>
                              )}
                            </div>
                          </div>

                          {!isSolved && (
                            <div className="md:ml-9">
                              <Input
                                placeholder={`Answer ${index + 1}...`}
                                value={subQuestionAnswers[index] || ""}
                                onChange={(e) =>
                                  handleSubQuestionChange(index, e.target.value)
                                }
                                disabled={submitMutation.isPending}
                                className="bg-slate-950 border-purple-500/40 text-purple-200 placeholder-purple-900 font-mono focus:border-purple-400 focus:ring-purple-400/20 text-sm"
                              />
                            </div>
                          )}

                          {isSolved && (
                            <div className="md:ml-9 flex items-center gap-2 text-green-400 text-sm">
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
            <div className="mb-6 p-3 md:p-4 bg-black/40 border border-green-500/20 rounded">
              <div className="grid grid-cols-2 gap-4 text-center">
                <div>
                  <div className="text-green-600 text-xs mb-1">SOLVES</div>
                  <div className="text-green-400 text-lg md:text-xl font-bold">
                    {challenge.solves || 0}
                  </div>
                </div>
                <div>
                  <div className="text-orange-600 text-xs mb-1">SECTION</div>
                  <div className="text-orange-400 text-lg md:text-xl font-bold">
                    {challenge.section} • #{challenge.sectionOrder}
                  </div>
                </div>
              </div>
            </div>

            {/* Submission */}
            {isSolved ? (
              <Alert className="border-green-500/50 bg-green-950/30">
                <CheckCircle2 className="h-4 w-4 text-green-400" />
                <AlertDescription className="text-green-400 text-sm">
                  {challenge.type === "TASK" ? "Task" : "Question"} solved! You
                  earned {challenge.pointsAwarded ?? challenge.points} points.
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
                  {!hasSubQuestions && (
                    <div className="flex gap-2">
                      <Input
                        placeholder={"CTF{...lowercase, no spaces} format"}
                        value={flagInput}
                        onChange={(e) => setFlagInput(e.target.value)}
                        disabled={submitMutation.isPending}
                        className="bg-slate-950 border-green-500/50 text-green-400 placeholder-green-900 font-mono text-sm"
                      />
                      <Button
                        type="submit"
                        disabled={submitMutation.isPending || !flagInput.trim()}
                        className="bg-green-500 hover:bg-green-600 text-black font-bold px-4 md:px-6 flex-shrink-0"
                      >
                        {submitMutation.isPending ? (
                          <Loader2 className="w-4 h-4 animate-spin" />
                        ) : (
                          <Send className="w-4 h-4" />
                        )}
                      </Button>
                    </div>
                  )}

                  {hasSubQuestions && (
                    <Button
                      type="submit"
                      disabled={
                        submitMutation.isPending || !allSubQuestionsAnswered
                      }
                      className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-4 md:py-6 text-base md:text-lg disabled:opacity-50"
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

                  {submitMutation.isSuccess && (
                    <Alert className="border-green-500/50 bg-green-950/30">
                      <CheckCircle2 className="h-4 w-4 text-green-400" />
                      <AlertDescription className="text-green-400 text-sm">
                        <strong>Correct!</strong> +{submitMutation.data?.points}{" "}
                        points! 🎉
                      </AlertDescription>
                    </Alert>
                  )}

                  {submitMutation.isError && (
                    <Alert
                      variant="destructive"
                      className="border-red-500/50 bg-red-950/30"
                    >
                      <XCircle className="h-4 w-4" />
                      <AlertDescription className="text-red-400 text-sm">
                        {submitMutation.error?.message ||
                          "Incorrect. Try again!"}
                      </AlertDescription>
                    </Alert>
                  )}

                  {!submitMutation.isSuccess && !submitMutation.isError && (
                    <p className="text-green-600 text-xs flex items-start gap-1">
                      <AlertCircle className="w-3 h-3 mt-0.5 flex-shrink-0" />
                      <span>
                        {hasSubQuestions
                          ? `Answer all ${subQuestions.length} parts`
                          : challenge.type === "TASK"
                            ? "Case-sensitive, CTF{...} format"
                            : "Case-sensitive"}
                      </span>
                    </p>
                  )}
                </form>
              </div>
            )}
          </div>
        </Card>
      </div>

      {/* Full-Screen Image Modal */}
      {imageModalOpen && (
        <div
          className="fixed inset-0 bg-black/95 z-[60] flex items-center justify-center p-4"
          onClick={() => setImageModalOpen(false)}
        >
          <div className="relative w-full h-full flex items-center justify-center">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setImageModalOpen(false)}
              className="absolute top-4 right-4 text-white hover:text-green-400 z-10"
            >
              <X className="w-6 h-6" />
            </Button>
            <img
              src={images[selectedImageIndex]}
              alt={`${challenge.title} - Full size`}
              className="max-w-full max-h-full object-contain"
              onClick={(e) => e.stopPropagation()}
            />
          </div>
        </div>
      )}
    </>
  );
}
