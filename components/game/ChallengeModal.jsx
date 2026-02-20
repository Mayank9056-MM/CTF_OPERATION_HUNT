"use client";

import React, { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import {
  Target,
  Zap,
  Download,
  CheckCircle2,
  XCircle,
  Flag,
  Send,
  Loader2,
  AlertCircle,
} from "lucide-react";

// Submit flag API
const submitFlag = async ({ challengeId, flag }) => {
  const token = localStorage.getItem("token");
  const res = await fetch("/api/submit", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ challengeId, flag }),
  });

  const data = await res.json();

  if (!res.ok || !data.success) {
    throw new Error(data.message || "Submission failed");
  }

  return data;
};

export default function ChallengeModal({ challenge, isOpen, onClose }) {
  const queryClient = useQueryClient();
  const [flagInput, setFlagInput] = useState("");

  const submitMutation = useMutation({
    mutationFn: submitFlag,
    onSuccess: (data) => {
      // Invalidate queries to refresh data
      queryClient.invalidateQueries(["challenges"]);
      queryClient.invalidateQueries(["user-stats"]);
      queryClient.invalidateQueries(["leaderboard"]);

      setFlagInput("");

      // Close modal after 2 seconds
      setTimeout(() => {
        onClose();
      }, 2000);
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (flagInput.trim()) {
      submitMutation.mutate({
        challengeId: challenge._id,
        flag: flagInput.trim(),
      });
    }
  };

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case "easy":
        return "text-green-400 border-green-500";
      case "medium":
        return "text-yellow-400 border-yellow-500";
      case "hard":
        return "text-red-400 border-red-500";
      default:
        return "text-green-400 border-green-500";
    }
  };

  if (!isOpen) return null;

  const isSolved = challenge.isSolved || false;

  return (
    <div
      className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-6"
      onClick={onClose}
    >
      <Card
        className="border-2 border-green-500/50 bg-slate-950 max-w-2xl w-full max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6">
          {/* Header */}
          <div className="flex items-start justify-between mb-6">
            <div>
              <h2 className="text-3xl font-bold text-green-400 mb-2">
                {challenge.title}
              </h2>
              <div className="flex items-center gap-2 flex-wrap">
                <Badge
                  variant="outline"
                  className="border-green-500/50 text-green-500"
                >
                  {challenge.category}
                </Badge>
                <Badge
                  variant="outline"
                  className={getDifficultyColor(challenge.difficulty)}
                >
                  {challenge.difficulty?.toUpperCase()}
                </Badge>
                <Badge
                  variant="outline"
                  className="border-orange-500/50 text-orange-400"
                >
                  {challenge.points} PTS
                </Badge>
              </div>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={onClose}
              className="text-green-400 hover:text-green-300"
            >
              ✕
            </Button>
          </div>

          {/* Description */}
          <div className="mb-6">
            <h4 className="text-green-500 text-sm mb-2 flex items-center gap-2">
              <Target className="w-4 h-4" />
              CHALLENGE DESCRIPTION
            </h4>
            <p className="text-green-300 leading-relaxed bg-green-950/20 p-4 rounded border border-green-500/30">
              {challenge.description}
            </p>
          </div>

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

          {/* Files */}
          {challenge.files && challenge.files.length > 0 && (
            <div className="mb-6">
              <h4 className="text-green-500 text-sm mb-2 flex items-center gap-2">
                <Download className="w-4 h-4" />
                FILES
              </h4>
              <div className="space-y-2">
                {challenge.files.map((file, idx) => (
                  <a
                    key={idx}
                    href={file.url}
                    download
                    className="flex items-center justify-between p-3 bg-green-950/20 border border-green-500/30 rounded hover:border-green-500 transition-all group"
                  >
                    <span className="text-green-400 text-sm">{file.name}</span>
                    <Download className="w-4 h-4 text-green-600 group-hover:text-green-400" />
                  </a>
                ))}
              </div>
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
                <div className="text-orange-600 text-xs mb-1">SUCCESS RATE</div>
                <div className="text-orange-400 text-xl font-bold">
                  {Math.round(((challenge.solves || 0) / 500) * 100)}%
                </div>
              </div>
            </div>
          </div>

          {/* Flag Submission */}
          {isSolved ? (
            <Alert className="border-green-500/50 bg-green-950/30">
              <CheckCircle2 className="h-4 w-4 text-green-400" />
              <AlertDescription className="text-green-400">
                Challenge already solved! You earned {challenge.points} points.
              </AlertDescription>
            </Alert>
          ) : (
            <div>
              <h4 className="text-green-500 text-sm mb-2 flex items-center gap-2">
                <Flag className="w-4 h-4" />
                SUBMIT FLAG
              </h4>
              <form onSubmit={handleSubmit} className="space-y-3">
                <div className="flex gap-2">
                  <Input
                    placeholder="CTF{...}"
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

                {/* Success Message */}
                {submitMutation.isSuccess && (
                  <Alert className="border-green-500/50 bg-green-950/30 animate-in fade-in slide-in-from-top-2">
                    <CheckCircle2 className="h-4 w-4 text-green-400" />
                    <AlertDescription className="text-green-400">
                      <strong>Correct flag!</strong> You earned{" "}
                      {submitMutation.data.points} points! 🎉
                    </AlertDescription>
                  </Alert>
                )}

                {/* Error Message */}
                {submitMutation.isError && (
                  <Alert
                    variant="destructive"
                    className="border-red-500/50 bg-red-950/30"
                  >
                    <XCircle className="h-4 w-4" />
                    <AlertDescription className="text-red-400">
                      {submitMutation.error?.message ||
                        "Invalid flag. Try again!"}
                    </AlertDescription>
                  </Alert>
                )}

                {/* Helper Text */}
                {!submitMutation.isSuccess && !submitMutation.isError && (
                  <p className="text-green-600 text-xs flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" />
                    Flags are case-sensitive. Make sure to include the CTF{"{"}
                    ...{"}"} format.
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
