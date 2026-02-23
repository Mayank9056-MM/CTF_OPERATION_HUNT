"use client";

import React, { useState, useEffect } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Trophy, Target, Loader2 } from "lucide-react";
import ChallengeList from "@/components/game/ChallengeList";
import LeaderboardView from "@/components/game/LeaderboardView";
import StatsBar from "@/components/game/StatsBar";
import GameHeader from "@/components/game/GameHeader";
import { useChallenge } from "@/hooks/useChallenge";
import { useLeaderBoard } from "@/hooks/useLeaderBoard";
import { useStats } from "@/hooks/useStats";
import { useRouter } from "next/navigation";
import { useEventStatus } from "@/hooks/useEventStatus";
import { useCurrentUser } from "@/hooks/useCurentUser";
import { toast } from "sonner";
import MissionBriefing from "@/components/game/MissionBriefing";

export default function GamePage() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [scanlinePosition, setScanlinePosition] = useState(0);
  const [activeTab, setActiveTab] = useState("challenges");
  const [showBriefing, setShowBriefing] = useState(true);
  const [briefingComplete, setBriefingComplete] = useState(false);

  const router = useRouter();

  // Fetch data
  const { data: challenges, isLoading: loadingChallenges } = useChallenge();
  const { data: leaderboardData, isLoading: loadingLeaderboard } = useLeaderBoard();
  const { data: stats, isLoading: loadingStats } = useStats();
  const { data: eventData, isLoading: loadingEvent } = useEventStatus();
  const { user: userData } = useCurrentUser();

  // Check if user has seen briefing (use localStorage to persist)
  useEffect(() => {
    const hasSeenBriefing = localStorage.getItem('mission-briefing-seen');
    if (hasSeenBriefing === 'true') {
      setShowBriefing(false);
      setBriefingComplete(true);
    }
  }, []);

  useEffect(() => {
    if (!loadingEvent && eventData?.status !== "LIVE") {
      router.replace("/dashboard");
      toast.info("Event not live!");
    }
  }, [eventData, loadingEvent, router]);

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

  const handleBriefingComplete = () => {
    localStorage.setItem('mission-briefing-seen', 'true');
    setShowBriefing(false);
    setBriefingComplete(true);
  };

  // Get user's first name
  const firstName = userData?.fullName?.split(' ')[0] || userData?.username || 'Agent';

  // Show briefing if not seen yet
  if (showBriefing && !briefingComplete) {
    return <MissionBriefing onComplete={handleBriefingComplete} userFirstName={firstName} />;
  }

  if (loadingStats || loadingEvent || loadingLeaderboard || loadingChallenges) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-12 h-12 text-green-400 animate-spin mx-auto mb-4" />
          <p className="text-green-400 font-mono text-sm">Loading mission data...</p>
        </div>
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
          <GameHeader />

          {/* Stats Bar */}
          <StatsBar stats={stats} challengesCount={challenges?.length || 0} />

          {/* Main Content */}
          <Tabs
            value={activeTab}
            onValueChange={setActiveTab}
            className="w-full"
          >
            <TabsList className="grid w-full grid-cols-2 bg-black/60 border-2 border-green-500/30 mb-6">
              <TabsTrigger
                value="challenges"
                className="data-[state=active]:bg-green-500/20 data-[state=active]:text-green-400"
              >
                <Target className="w-4 h-4 mr-2" />
                CHALLENGES
              </TabsTrigger>
              <TabsTrigger
                value="leaderboard"
                className="data-[state=active]:bg-orange-500/20 data-[state=active]:text-orange-400"
              >
                <Trophy className="w-4 h-4 mr-2" />
                LEADERBOARD
              </TabsTrigger>
            </TabsList>

            <TabsContent value="challenges">
              <ChallengeList challenges={challenges || []} />
            </TabsContent>

            <TabsContent value="leaderboard">
              <LeaderboardView
                leaderboard={leaderboardData?.leaderboard || []}
              />
            </TabsContent>
          </Tabs>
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