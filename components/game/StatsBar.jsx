"use client";

import React, { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Trophy, CheckCircle2, TrendingUp, Clock } from "lucide-react";
import { useEventStatus } from "@/hooks/useEventStatus";

function formatTimeRemaining(endTime, nowMs) {
  if (!endTime || nowMs === null) return "—";
  const endMs = new Date(endTime).getTime();
  if (!Number.isFinite(endMs)) return "—";

  const remainingMs = endMs - nowMs;
  if (remainingMs <= 0) return "Ended";

  const totalSeconds = Math.floor(remainingMs / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  if (days > 0) return `${days}d ${hours}h`;
  if (hours > 0) return `${hours}h ${String(minutes).padStart(2, "0")}m`;
  return `${minutes}m ${String(seconds).padStart(2, "0")}s`;
}

export default function StatsBar({ stats, challengesCount }) {
  const solvedCount = stats?.solvedCount || 0;
  const totalChallenges = challengesCount || stats?.totalChallenges || 0;
  const score = stats?.score || 0;
  const rank = stats?.rank || "—";

  const { data: eventData } = useEventStatus();
  const endTime = eventData?.event?.endTime;
  const [nowMs, setNowMs] = useState(null);

  useEffect(() => {
    const interval = setInterval(() => setNowMs(Date.now()), 1000);
    return () => clearInterval(interval);
  }, []);

  const timeLeftLabel = formatTimeRemaining(endTime, nowMs);

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 mb-6">
      {[
        {
          label: "SOLVED",
          value: `${solvedCount}/${totalChallenges}`,
          icon: CheckCircle2,
          color: "green",
        },
        {
          label: "POINTS",
          value: score,
          icon: Trophy,
          color: "orange",
        },
        {
          label: "RANK",
          value: `#${rank}`,
          icon: TrendingUp,
          color: "green",
        },
        {
          label: "TIME LEFT",
          value: timeLeftLabel,
          icon: Clock,
          color: "orange",
        },
      ].map((stat, idx) => (
        <Card
          key={idx}
          className={`border-2 ${
            stat.color === "green"
              ? "border-green-500/40"
              : "border-orange-500/40"
          } bg-black/80 backdrop-blur-sm p-4`}
        >
          <div className="flex items-center justify-between gap-2 mb-2">
            <stat.icon
              className={`w-5 h-5 shrink-0 ${
                stat.color === "green" ? "text-green-400" : "text-orange-400"
              }`}
            />
            <span
              className={`text-xl sm:text-2xl font-bold tabular-nums ${
                stat.color === "green" ? "text-green-400" : "text-orange-400"
              }`}
            >
              {stat.value}
            </span>
          </div>
          <div
            className={`text-xs tracking-wider ${
              stat.color === "green" ? "text-green-600" : "text-orange-600"
            }`}
          >
            {stat.label}
          </div>
        </Card>
      ))}
    </div>
  );
}
