"use client";

import React from "react";
import { Card } from "@/components/ui/card";
import { Trophy, CheckCircle2, TrendingUp, Clock } from "lucide-react";
import { useEventStatus } from "@/hooks/useEventStatus";

export default function StatsBar({ stats, challengesCount }) {
  const solvedCount = stats?.solvedCount || 0;
  const totalChallenges = challengesCount || stats?.totalChallenges || 0;
  const score = stats?.score || 0;
  const rank = stats?.rank || "—";

  const { data: eventData, isLoading: eventLoading } = useEventStatus();

  // Calculate time remaining (example - adjust based on your event)
  const eventEnd = new Date(eventData?.event?.endTime);
  const now = new Date();
  const timeLeft = eventEnd.getTime() - now.getTime();
  const hoursLeft = Math.floor(timeLeft / (1000 * 60 * 60));

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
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
          value: hoursLeft > 0 ? `${hoursLeft}h` : "Ended",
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
          <div className="flex items-center justify-between mb-2">
            <stat.icon
              className={`w-5 h-5 ${
                stat.color === "green" ? "text-green-400" : "text-orange-400"
              }`}
            />
            <span
              className={`text-2xl font-bold ${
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
