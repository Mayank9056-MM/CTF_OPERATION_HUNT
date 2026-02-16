"use client";

import React, { useState } from "react";

export default function CTFChallengeRetro() {
  const [theme, setTheme] = useState<"green" | "orange">("green");
  const [terminalOutput, setTerminalOutput] = useState<string[]>([
    "=".repeat(60),
    "  OSINT CTF SYSTEM v2.4.1",
    "  Unauthorized access is prohibited",
    "=".repeat(60),
    "",
    "> Loading challenge database...",
    "> [####################################] 100%",
    "> Connection established",
    '> Type "help" for available commands',
    "",
  ]);

  const themeColors = {
    green: {
      primary: "text-green-400",
      secondary: "text-green-300",
      border: "border-green-500",
      bg: "bg-green-950",
      hover: "hover:bg-green-500/10",
      accent: "bg-green-500",
    },
    orange: {
      primary: "text-orange-400",
      secondary: "text-orange-300",
      border: "border-orange-500",
      bg: "bg-orange-950",
      hover: "hover:bg-orange-500/10",
      accent: "bg-orange-500",
    },
  };

  const colors = themeColors[theme];

  const challenges = [
    {
      id: "OSINT-001",
      name: "Digital Footprint",
      points: 100,
      category: "SOCIAL",
      status: "ACTIVE",
      solves: 234,
    },
    {
      id: "OSINT-002",
      name: "Metadata Hunt",
      points: 150,
      category: "FORENSIC",
      status: "ACTIVE",
      solves: 156,
    },
    {
      id: "OSINT-003",
      name: "Web Archives",
      points: 200,
      category: "WEB",
      status: "ACTIVE",
      solves: 89,
    },
    {
      id: "OSINT-004",
      name: "Geolocation Master",
      points: 300,
      category: "GEOINT",
      status: "LOCKED",
      solves: 23,
    },
  ];

  return (
    <div className={`min-h-screen bg-black ${colors.primary} font-mono`}>
      {/* CRT scanlines effect */}
      <div
        className="fixed inset-0 pointer-events-none z-50 opacity-10"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, rgba(0,0,0,0.15), rgba(0,0,0,0.15) 1px, transparent 1px, transparent 2px)",
        }}
      />

      <div className="max-w-7xl mx-auto p-6">
        {/* Header with theme toggle */}
        <div className={`${colors.border} border-2 ${colors.bg}/20 p-4 mb-6`}>
          <div className="flex items-center justify-between">
            <div>
              <div className="text-3xl font-bold mb-2">
                {">"} OSINT_CHALLENGE_SYSTEM {"<"}
              </div>
              <div className={`text-xs ${colors.secondary}`}>
                [SESSION: USER_7A3F] [TIME: 14:23:17 UTC] [STATUS:
                AUTHENTICATED]
              </div>
            </div>
            <button
              onClick={() => setTheme(theme === "green" ? "orange" : "green")}
              className={`${colors.border} border px-4 py-2 ${colors.hover} transition-all text-sm`}
            >
              [TOGGLE: {theme === "green" ? "ORANGE" : "GREEN"}]
            </button>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Left column - Challenge list */}
          <div className="lg:col-span-2 space-y-4">
            <div className={`${colors.border} border-2 ${colors.bg}/20 p-4`}>
              <div className="mb-4 text-sm">
                <span className={colors.secondary}>
                  {">"} ls -l /challenges
                </span>
              </div>

              <div className="space-y-2 text-xs">
                <div
                  className={`${colors.secondary} grid grid-cols-5 gap-4 pb-2 border-b ${colors.border}`}
                >
                  <span>ID</span>
                  <span>NAME</span>
                  <span>CATEGORY</span>
                  <span>POINTS</span>
                  <span>STATUS</span>
                </div>

                {challenges.map((challenge) => (
                  <div
                    key={challenge.id}
                    className={`grid grid-cols-5 gap-4 p-2 ${colors.hover} cursor-pointer ${colors.border} border border-transparent hover:border-current transition-all`}
                  >
                    <span className="font-bold">{challenge.id}</span>
                    <span>{challenge.name}</span>
                    <span>{challenge.category}</span>
                    <span>{challenge.points}</span>
                    <span
                      className={
                        challenge.status === "LOCKED"
                          ? "text-red-500"
                          : colors.secondary
                      }
                    >
                      [{challenge.status}]
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Challenge details */}
            <div className={`${colors.border} border-2 ${colors.bg}/20 p-4`}>
              <div className="mb-3">
                <span className={colors.secondary}>
                  {">"} cat /challenges/OSINT-001/description.txt
                </span>
              </div>

              <div className="space-y-4">
                <div>
                  <div className="text-sm mb-2">
                    ┌─ [CHALLENGE: Digital Footprint]
                  </div>
                  <div className={`text-sm ${colors.secondary} pl-4`}>
                    │<br />
                    ├─ DESCRIPTION:
                    <br />
                    │ A mysterious user left traces across the internet.
                    <br />
                    │ Find their hidden social media account and retrieve
                    <br />
                    │ the flag.
                    <br />
                    │<br />
                    ├─ POINTS: 100
                    <br />
                    ├─ CATEGORY: SOCIAL_MEDIA_OSINT
                    <br />
                    ├─ SOLVES: 234/502
                    <br />
                    │<br />
                    ├─ HINT:
                    <br />
                    │ Start with username &quot;ghost_hunter_2024&quot;
                    <br />
                    │<br />
                    └─ FILES:
                    <br />
                    └─ clue.txt [DOWNLOAD]
                  </div>
                </div>

                <div className={`${colors.border} border p-3 ${colors.bg}/30`}>
                  <div className="text-xs mb-2">{">"} submit_flag</div>
                  <div className="flex gap-2">
                    <span className={colors.secondary}>FLAG:</span>
                    <input
                      type="text"
                      placeholder="CTF{...}"
                      className={`flex-1 bg-black ${colors.border} border px-2 py-1 ${colors.primary} focus:outline-none placeholder-opacity-30`}
                      style={{
                        caretColor: theme === "green" ? "#4ade80" : "#fb923c",
                      }}
                    />
                  </div>
                  <button
                    className={`mt-3 ${colors.accent} text-black px-4 py-2 w-full font-bold hover:opacity-90 transition-opacity`}
                  >
                    [SUBMIT]
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right column - Stats and terminal */}
          <div className="space-y-4">
            {/* Stats */}
            <div className={`${colors.border} border-2 ${colors.bg}/20 p-4`}>
              <div className="text-sm mb-3">{">"} /stats/user</div>
              <div className="space-y-3 text-sm">
                <div className={`${colors.border} border-b pb-2`}>
                  <div className={colors.secondary}>RANK</div>
                  <div className="text-2xl font-bold">#42</div>
                </div>
                <div className={`${colors.border} border-b pb-2`}>
                  <div className={colors.secondary}>SCORE</div>
                  <div className="text-2xl font-bold">750 pts</div>
                </div>
                <div className={`${colors.border} border-b pb-2`}>
                  <div className={colors.secondary}>SOLVED</div>
                  <div className="text-2xl font-bold">3/4</div>
                </div>
                <div>
                  <div className={colors.secondary}>ACCURACY</div>
                  <div className="text-2xl font-bold">75%</div>
                </div>
              </div>
            </div>

            {/* Mini terminal */}
            <div className={`${colors.border} border-2 ${colors.bg}/20 p-4`}>
              <div className="text-sm mb-3 flex items-center justify-between">
                <span>{">"} /var/log/ctf.log</span>
                <span className={`${colors.secondary} text-xs`}>[LIVE]</span>
              </div>
              <div
                className={`bg-black ${colors.border} border p-3 h-64 overflow-y-auto text-xs space-y-1`}
              >
                {terminalOutput.map((line, idx) => (
                  <div key={idx} className={colors.secondary}>
                    {line}
                  </div>
                ))}
                <div className="flex items-center gap-1">
                  <span>{">"}</span>
                  <span className="animate-pulse">█</span>
                </div>
              </div>
            </div>

            {/* Leaderboard */}
            <div className={`${colors.border} border-2 ${colors.bg}/20 p-4`}>
              <div className="text-sm mb-3">{">"} /leaderboard/top5</div>
              <div className="space-y-2 text-xs">
                {[
                  { rank: 1, user: "h4ck3r_pr0", score: 1500 },
                  { rank: 2, user: "cyber_ninja", score: 1350 },
                  { rank: 3, user: "osint_master", score: 1200 },
                  { rank: 4, user: "data_hunter", score: 950 },
                  { rank: 5, user: "ghost_track", score: 850 },
                ].map((entry) => (
                  <div
                    key={entry.rank}
                    className={`flex items-center gap-3 ${colors.hover} p-2`}
                  >
                    <span className="font-bold w-6">#{entry.rank}</span>
                    <span className="flex-1">{entry.user}</span>
                    <span className={colors.secondary}>{entry.score}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div
          className={`${colors.border} border-2 ${colors.bg}/20 p-3 mt-6 text-xs ${colors.secondary} text-center`}
        >
          [CTF_SYSTEM] © 2024 | OSINT CHALLENGES | v2.4.1 | 502 ACTIVE USERS
        </div>
      </div>
    </div>
  );
}
