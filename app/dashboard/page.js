"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import {
  Trophy,
  Target,
  Clock,
  LogOut,
  User,
  Users,
  TrendingUp,
  Zap,
  CheckCircle2,
  PlayCircle,
  Crown,
  Medal,
  Award,
  ArrowRight,
  Loader2,
} from "lucide-react";
import { useDashboard } from "@/hooks/useDashboard";
import { useLeaderBoard } from "@/hooks/useLeaderBoard";
import { useLogout } from "@/hooks/useLogout";
import { useStats } from "@/hooks/useStats";
import { useEventStatus } from "@/hooks/useEventStatus";

export default function DashboardPage() {
  const router = useRouter();
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [scanlinePosition, setScanlinePosition] = useState(0);
  const [glitchText, setGlitchText] = useState("DASHBOARD");
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  // Fetch dashboard data
  const { data: dashboardData, isLoading } = useDashboard();

  const { data: statsData } = useStats();

  const { data: eventData, isLoading: loadingEvent } = useEventStatus();

  useEffect(() => {
    console.log("evnet data", eventData);
  }, [eventData]);

  // Fetch leaderboard preview
  const { data: leaderboardData } = useLeaderBoard();

  // Logout mutation
  const logoutMutation = useLogout();

  // Calculate time to event start/end
  useEffect(() => {
    if (!eventData?.event?.startTime || !eventData?.event?.endTime) return;

    const start = new Date(eventData?.event.startTime).getTime();
    const end = new Date(eventData?.event.endTime).getTime();

    const calculateTime = () => {
      const now = Date.now();

      let distance;

      if (now < start) {
        distance = start - now;
      } else if (now >= start && now < end) {
        distance = end - now;
      } else {
        distance = 0;
      }

      if (distance > 0) {
        setTimeLeft({
          days: Math.floor(distance / (1000 * 60 * 60 * 24)),
          hours: Math.floor(
            (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60),
          ),
          minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((distance % (1000 * 60)) / 1000),
        });
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
    };

    calculateTime();
    const interval = setInterval(calculateTime, 1000);
    return () => clearInterval(interval);
  }, [eventData]);

  // Glitch effect
  useEffect(() => {
    const interval = setInterval(() => {
      const chars = [
        "D",
        "A",
        "S",
        "H",
        "B",
        "O",
        "A",
        "R",
        "D",
        "@",
        "#",
        "$",
        "0",
      ];
      const glitch = Array(9)
        .fill(0)
        .map(() => chars[Math.floor(Math.random() * chars.length)])
        .join("");
      setGlitchText(glitch);
      setTimeout(() => setGlitchText("DASHBOARD"), 100);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  // Scanline animation
  useEffect(() => {
    const interval = setInterval(() => {
      setScanlinePosition((prev) => (prev >= 100 ? 0 : prev + 0.5));
    }, 20);
    return () => clearInterval(interval);
  }, []);

  // Mouse tracking
  const handleMouseMove = (e) => {
    setMousePos({
      x: (e.clientX / window.innerWidth - 0.5) * 20,
      y: (e.clientY / window.innerHeight - 0.5) * 20,
    });
  };

  const user = dashboardData?.user;
  const stats = statsData;
  const leaderboard = leaderboardData?.leaderboard || [];

  const isEventStarted = eventData?.status === "LIVE";
  const isEventEnded = eventData?.status === "ENDED";

  const getRankIcon = (rank) => {
    switch (rank) {
      case 1:
        return <Crown className="w-5 h-5 text-yellow-400" />;
      case 2:
        return <Medal className="w-5 h-5 text-gray-400" />;
      case 3:
        return <Award className="w-5 h-5 text-orange-400" />;
      default:
        return <TrendingUp className="w-5 h-5 text-green-400" />;
    }
  };

  if (isLoading || loadingEvent) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <Loader2 className="w-12 h-12 text-green-400 animate-spin" />
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <Loader2 className="w-12 h-12 text-green-400 animate-spin" />
      </div>
    );
  }

  return (
    <div
      className="min-h-screen bg-slate-950 text-green-400 font-mono overflow-hidden relative"
      onMouseMove={handleMouseMove}
    >
      {/* Background effects */}
      <div className="fixed inset-0 opacity-5 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-br from-green-500 via-transparent to-orange-500 animate-pulse" />
      </div>

      <div className="fixed inset-0 opacity-[0.03] pointer-events-none">
        <div
          className="w-full h-full"
          style={{
            backgroundImage: `
              linear-gradient(rgba(34, 197, 94, 0.4) 1px, transparent 1px),
              linear-gradient(90deg, rgba(34, 197, 94, 0.4) 1px, transparent 1px)
            `,
            backgroundSize: "40px 40px",
            animation: "gridScroll 20s linear infinite",
          }}
        />
      </div>

      <div
        className="fixed inset-0 pointer-events-none z-50 opacity-20"
        style={{
          background: `linear-gradient(to bottom, transparent ${scanlinePosition}%, rgba(34, 197, 94, 0.3) ${scanlinePosition}%, rgba(34, 197, 94, 0.3) ${scanlinePosition + 0.5}%, transparent ${scanlinePosition + 0.5}%)`,
        }}
      />

      <div
        className="fixed inset-0 pointer-events-none transition-all duration-300"
        style={{
          background: `radial-gradient(600px at ${50 + mousePos.x}% ${50 + mousePos.y}%, rgba(34, 197, 94, 0.15), transparent 80%)`,
        }}
      />

      {/* Content */}
      <div className="relative z-10 min-h-screen p-6">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
              {/* Title */}
              <div>
                <h1 className="text-5xl md:text-6xl font-bold relative inline-block mb-2">
                  <span className="relative z-10 text-green-400">
                    {glitchText}
                  </span>
                  <span className="absolute inset-0 text-orange-500 opacity-60 blur-md animate-pulse">
                    {glitchText}
                  </span>
                  <span
                    className="absolute inset-0 text-red-500 opacity-40"
                    style={{ transform: "translate(-2px, 2px)" }}
                  >
                    {glitchText}
                  </span>
                </h1>
                <p className="text-orange-400 tracking-wider">OSINT CTF 2025</p>
              </div>

              {/* Logout Button */}
              <Button
                onClick={() => logoutMutation.mutate()}
                disabled={logoutMutation.isPending}
                variant="outline"
                className="border-2 border-red-500/50 text-red-400 hover:bg-red-500/10 font-bold"
              >
                {logoutMutation.isPending ? (
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                ) : (
                  <LogOut className="w-4 h-4 mr-2" />
                )}
                LOGOUT
              </Button>
            </div>

            {/* User Info Bar */}
            <Card className="border-green-500/30 bg-black/60 backdrop-blur-sm p-4">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-green-500/20 border-2 border-green-500 flex items-center justify-center">
                    <User className="w-6 h-6 text-green-400" />
                  </div>
                  <div>
                    <div className="text-green-400 font-bold text-lg">
                      {user?.fullName}
                    </div>
                    <div className="text-green-600 text-sm">
                      @{user?.username}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  {user?.playerType === "team" && (
                    <Badge
                      variant="outline"
                      className="border-orange-500/50 text-orange-400"
                    >
                      <Users className="w-3 h-3 mr-1" />
                      {user?.teamName}
                    </Badge>
                  )}
                  <Badge
                    variant="outline"
                    className="border-green-500/50 text-green-400"
                  >
                    {user?.role === "admin" ? "👑 ADMIN" : "👤 PLAYER"}
                  </Badge>
                </div>
              </div>
            </Card>
          </div>

          {/* Event Timer */}
          <Card className="border-2 border-orange-500/40 bg-black/80 backdrop-blur-sm p-6 mb-8">
            <div className="text-center">
              <div className="flex items-center justify-center gap-2 mb-4">
                <Clock className="w-6 h-6 text-orange-400" />
                <h2 className="text-2xl font-bold text-orange-400">
                  {isEventEnded
                    ? "EVENT ENDED"
                    : isEventStarted
                      ? "EVENT STARTS REMAINING TIME"
                      : "EVENT STARTS IN"}
                </h2>
              </div>

              {!isEventEnded && (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl mx-auto">
                  {[
                    { label: "DAYS", value: timeLeft.days },
                    { label: "HOURS", value: timeLeft.hours },
                    { label: "MINS", value: timeLeft.minutes },
                    { label: "SECS", value: timeLeft.seconds },
                  ].map((item, idx) => (
                    <div
                      key={idx}
                      className="bg-slate-950 border-2 border-orange-500/40 rounded-lg p-4"
                    >
                      <div className="text-4xl md:text-5xl font-bold text-orange-400 mb-2 font-mono tabular-nums">
                        {String(item.value).padStart(2, "0")}
                      </div>
                      <div className="text-xs text-orange-600 tracking-wider">
                        {item.label}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {isEventEnded && (
                <Alert className="border-red-500/50 bg-red-950/30 max-w-2xl mx-auto">
                  <AlertDescription className="text-red-400 text-lg">
                    The event has concluded. Thank you for participating!
                  </AlertDescription>
                </Alert>
              )}
            </div>
          </Card>

          {/* Stats Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {[
              {
                label: "YOUR SCORE",
                value: stats?.score || 0,
                icon: Trophy,
                color: "green",
                description: "Total Points",
              },
              {
                label: "SOLVED",
                value: `${stats?.solvedCount || 0}/${stats?.totalChallenges || 0}`,
                icon: CheckCircle2,
                color: "green",
                description: "Challenges",
              },
              {
                label: "YOUR RANK",
                value: `#${stats?.rank || "—"}`,
                icon: TrendingUp,
                color: "orange",
                description: `of ${stats?.totalPlayers || 0} players`,
              },
              {
                label: "ACCURACY",
                value: `${stats?.accuracy || 0}%`,
                icon: Zap,
                color: "orange",
                description: "Success Rate",
              },
            ].map((stat, idx) => (
              <Card
                key={idx}
                className={`border-2 ${
                  stat.color === "green"
                    ? "border-green-500/40"
                    : "border-orange-500/40"
                } bg-black/80 backdrop-blur-sm p-6 relative overflow-hidden group hover:border-current transition-all`}
              >
                <div
                  className={`absolute -inset-1 bg-gradient-to-br ${
                    stat.color === "green"
                      ? "from-green-500 to-green-700"
                      : "from-orange-500 to-orange-700"
                  } opacity-0 group-hover:opacity-20 blur-xl transition-opacity`}
                />

                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-4">
                    <stat.icon
                      className={`w-6 h-6 ${
                        stat.color === "green"
                          ? "text-green-400"
                          : "text-orange-400"
                      }`}
                    />
                    <div
                      className={`text-xs tracking-wider ${
                        stat.color === "green"
                          ? "text-green-600"
                          : "text-orange-600"
                      }`}
                    >
                      {stat.label}
                    </div>
                  </div>
                  <div
                    className={`text-4xl font-bold mb-2 ${
                      stat.color === "green"
                        ? "text-green-400"
                        : "text-orange-400"
                    }`}
                  >
                    {stat.value}
                  </div>
                  <div
                    className={`text-xs ${
                      stat.color === "green"
                        ? "text-green-600"
                        : "text-orange-600"
                    }`}
                  >
                    {stat.description}
                  </div>
                </div>
              </Card>
            ))}
          </div>

          <div className="grid lg:grid-cols-2 gap-6 mb-8">
            {/* Quick Actions */}
            <Card className="border-2 border-green-500/40 bg-black/80 backdrop-blur-sm p-6">
              <h3 className="text-2xl font-bold text-green-400 mb-6 flex items-center gap-2">
                <Target className="w-6 h-6" />
                QUICK ACTIONS
              </h3>

              <div className="space-y-4">
                <Button
                  onClick={() => router.push("/game")}
                  disabled={!isEventStarted || isEventEnded}
                  className="w-full bg-green-500 hover:bg-green-600 text-black font-bold py-6 text-lg"
                >
                  <PlayCircle className="w-5 h-5 mr-2" />
                  {isEventEnded
                    ? "EVENT ENDED"
                    : isEventStarted
                      ? "GO TO CHALLENGES"
                      : "WAITING FOR EVENT START"}
                </Button>

                <Button
                  onClick={() => router.push("/game?tab=leaderboard")}
                  variant="outline"
                  className="w-full border-2 border-orange-500 text-orange-400 hover:bg-orange-500/10 font-bold py-6 text-lg"
                >
                  <Trophy className="w-5 h-5 mr-2" />
                  VIEW FULL LEADERBOARD
                </Button>

                <Button
                  onClick={() => router.push("/rules")}
                  variant="outline"
                  className="w-full border-2 border-green-500 text-green-400 hover:bg-green-500/10 font-bold py-4"
                >
                  READ THE RULES
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </Card>

            {/* Leaderboard Preview */}
            <Card className="border-2 border-orange-500/40 bg-black/80 backdrop-blur-sm p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-bold text-orange-400 flex items-center gap-2">
                  <Trophy className="w-6 h-6" />
                  TOP PLAYERS
                </h3>
                <Button
                  onClick={() => router.push("/game?tab=leaderboard")}
                  variant="ghost"
                  size="sm"
                  className="text-orange-400 hover:text-orange-300"
                >
                  View All
                  <ArrowRight className="w-4 h-4 ml-1" />
                </Button>
              </div>

              <div className="space-y-3">
                {leaderboard.length === 0 ? (
                  <div className="text-center py-8 text-green-600">
                    No rankings yet. Be the first to solve challenges!
                  </div>
                ) : (
                  leaderboard.map((player, idx) => (
                    <div
                      key={idx}
                      className={`flex items-center justify-between p-3 rounded border-2 ${
                        player.username === user?.username
                          ? "border-green-500/50 bg-green-950/20"
                          : player.rank === 1
                            ? "border-yellow-500/50 bg-yellow-950/10"
                            : player.rank === 2
                              ? "border-gray-400/50 bg-gray-950/10"
                              : player.rank === 3
                                ? "border-orange-500/50 bg-orange-950/10"
                                : "border-green-500/30 bg-green-950/5"
                      } transition-all hover:border-current`}
                    >
                      <div className="flex items-center gap-3">
                        <div className="flex items-center gap-2">
                          {getRankIcon(player.rank)}
                          <span
                            className={`text-lg font-bold w-6 ${
                              player.rank === 1
                                ? "text-yellow-400"
                                : player.rank === 2
                                  ? "text-gray-400"
                                  : player.rank === 3
                                    ? "text-orange-400"
                                    : "text-green-400"
                            }`}
                          >
                            #{player.rank}
                          </span>
                        </div>
                        <div>
                          <div
                            className={`font-bold ${
                              player.username === user?.username
                                ? "text-green-400"
                                : "text-green-300"
                            }`}
                          >
                            {player.username}
                            {player.username === user?.username && (
                              <span className="text-green-600 text-xs ml-2">
                                (You)
                              </span>
                            )}
                          </div>
                          {player.team && (
                            <div className="text-green-600 text-xs flex items-center gap-1">
                              <Users className="w-3 h-3" />
                              {player.team}
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="text-right">
                        <div className="text-orange-400 font-bold">
                          {player.score}
                        </div>
                        <div className="text-orange-600 text-xs">
                          {player.solves} solves
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </Card>
          </div>

          {/* Recent Activity / Progress */}
          <Card className="border-green-500/30 bg-black/60 backdrop-blur-sm p-6">
            <h3 className="text-xl font-bold text-green-400 mb-4">
              YOUR PROGRESS
            </h3>

            <div className="space-y-4">
              {/* Progress bar */}
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-green-400">Challenges Completed</span>
                  <span className="text-green-400 font-bold">
                    {stats?.solvedCount || 0} / {stats?.totalChallenges || 0}
                  </span>
                </div>
                <div className="h-3 bg-slate-950 rounded-full overflow-hidden border border-green-500/30">
                  <div
                    className="h-full bg-gradient-to-r from-green-500 to-orange-500 transition-all duration-500"
                    style={{
                      width: `${((stats?.solvedCount || 0) / (stats?.totalChallenges || 1)) * 100}%`,
                    }}
                  />
                </div>
              </div>

              {/* Stats grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
                {[
                  { label: "Total Attempts", value: stats?.totalAttempts || 0 },
                  { label: "Correct Flags", value: stats?.correctFlags || 0 },
                  { label: "Wrong Flags", value: stats?.wrongFlags || 0 },
                  {
                    label: "Last Active",
                    value: stats?.lastActive || "Just now",
                  },
                ].map((item, idx) => (
                  <div
                    key={idx}
                    className="text-center p-3 bg-green-950/10 rounded border border-green-500/20"
                  >
                    <div className="text-2xl font-bold text-green-400">
                      {item.value}
                    </div>
                    <div className="text-xs text-green-600 mt-1">
                      {item.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Card>

          {/* Footer */}
          <div className="mt-8 text-center text-xs text-green-700 space-y-2">
            <p>H.V.P.M. College of Engineering • OSINT CTF 2025</p>
            <p>Questions? Contact us at ctf@hvpm.edu.in</p>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes gridScroll {
          0% {
            transform: translateY(0);
          }
          100% {
            transform: translateY(40px);
          }
        }
      `}</style>
    </div>
  );
}
