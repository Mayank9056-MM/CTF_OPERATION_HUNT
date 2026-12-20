"use client";

import React from "react";
import { Card } from "@/components/ui/card";
import { Trophy, Users, Crown, Medal, Award, TrendingUp } from "lucide-react";

export default function LeaderboardView({ leaderboard = [] }) {
  const getRankIcon = (rank) => {
    switch (rank) {
      case 1:
        return <Crown className="w-5 h-5 text-yellow-400 shrink-0" />;
      case 2:
        return <Medal className="w-5 h-5 text-gray-300 shrink-0" />;
      case 3:
        return <Award className="w-5 h-5 text-orange-400 shrink-0" />;
      default:
        return <TrendingUp className="w-5 h-5 text-green-400 shrink-0" />;
    }
  };

  const getRankBgColor = (rank) => {
    switch (rank) {
      case 1:
        return "border-yellow-500/50 bg-yellow-950/20";
      case 2:
        return "border-gray-400/50 bg-gray-950/20";
      case 3:
        return "border-orange-500/50 bg-orange-950/20";
      default:
        return "border-green-500/30 bg-green-950/10";
    }
  };

  const getRankTextColor = (rank) => {
    switch (rank) {
      case 1:
        return "text-yellow-400";
      case 2:
        return "text-gray-300";
      case 3:
        return "text-orange-400";
      default:
        return "text-green-400";
    }
  };

  const getSolves = (entry) => entry.solves ?? entry.solved ?? 0;

  return (
    <div className="space-y-6">
      <Card className="border-green-500/30 bg-black/60 backdrop-blur-sm p-4 sm:p-6">
        <h3 className="text-xl sm:text-2xl font-bold text-orange-400 mb-6 flex items-center gap-2">
          <Trophy className="w-6 h-6" />
          TOP HUNTERS
        </h3>

        {leaderboard.length === 0 ? (
          <div className="text-center py-12 text-green-600">
            <p className="text-lg mb-2">No rankings yet</p>
            <p className="text-sm">Be the first to solve challenges!</p>
          </div>
        ) : (
          <div className="space-y-3">
            {leaderboard.map((entry) => (
              <div
                key={entry.username || entry.rank}
                className={`flex items-center justify-between gap-3 p-3 sm:p-4 rounded border-2 ${getRankBgColor(
                  entry.rank,
                )} hover:border-current transition-all`}
              >
                <div className="flex items-center gap-3 sm:gap-4 min-w-0">
                  <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                    {getRankIcon(entry.rank)}
                    <span
                      className={`text-lg sm:text-2xl font-bold w-8 sm:w-10 tabular-nums ${getRankTextColor(
                        entry.rank,
                      )}`}
                    >
                      #{entry.rank}
                    </span>
                  </div>
                  <div className="min-w-0">
                    <div className="text-green-400 font-bold truncate">
                      {entry.username}
                    </div>
                    {entry.team && (
                      <div className="text-green-600 text-xs flex items-center gap-1 truncate">
                        <Users className="w-3 h-3 shrink-0" />
                        <span className="truncate">{entry.team}</span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-4 sm:gap-6 shrink-0">
                  <div className="text-right">
                    <div className="text-orange-400 font-bold tabular-nums">
                      {entry.score}
                    </div>
                    <div className="text-orange-600 text-xs">points</div>
                  </div>
                  <div className="text-right">
                    <div className="text-green-400 font-bold tabular-nums">
                      {getSolves(entry)}
                    </div>
                    <div className="text-green-600 text-xs">solves</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>

      {leaderboard.length > 0 && (
        <Card className="border-orange-500/30 bg-black/60 backdrop-blur-sm p-4 sm:p-6">
          <h4 className="text-lg font-bold text-orange-400 mb-4">
            LEADERBOARD STATS
          </h4>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
            <div className="text-center p-3 bg-orange-950/20 rounded border border-orange-500/20">
              <div className="text-2xl font-bold text-orange-400 tabular-nums">
                {leaderboard.length}
              </div>
              <div className="text-xs text-orange-600 mt-1">Total Players</div>
            </div>
            <div className="text-center p-3 bg-green-950/20 rounded border border-green-500/20">
              <div className="text-2xl font-bold text-green-400 tabular-nums">
                {leaderboard[0]?.score || 0}
              </div>
              <div className="text-xs text-green-600 mt-1">Top Score</div>
            </div>
            <div className="text-center p-3 bg-orange-950/20 rounded border border-orange-500/20">
              <div className="text-2xl font-bold text-orange-400 tabular-nums">
                {Math.round(
                  leaderboard.reduce((sum, e) => sum + (e.score || 0), 0) /
                    leaderboard.length,
                )}
              </div>
              <div className="text-xs text-orange-600 mt-1">Avg Score</div>
            </div>
            <div className="text-center p-3 bg-green-950/20 rounded border border-green-500/20">
              <div className="text-2xl font-bold text-green-400 tabular-nums">
                {Math.max(...leaderboard.map(getSolves), 0)}
              </div>
              <div className="text-xs text-green-600 mt-1">Most Solves</div>
            </div>
          </div>
        </Card>
      )}
    </div>
  );
}
