"use client";

import React, { Suspense, useState, useEffect, useSyncExternalStore } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Trophy, Target, Loader2 } from "lucide-react";
import ChallengeList from "@/components/game/ChallengeList";
import LeaderboardView from "@/components/game/LeaderboardView";
import StatsBar from "@/components/game/StatsBar";
import GameHeader from "@/components/game/GameHeader";
import MissionBriefing from "@/components/game/MissionBriefing";
import { useChallenge } from "@/hooks/useChallenge";
import { useLeaderBoard } from "@/hooks/useLeaderBoard";
import { useStats } from "@/hooks/useStats";
import { useEventStatus } from "@/hooks/useEventStatus";
import { useCurrentUser } from "@/hooks/useCurentUser";
import { toast } from "sonner";

const subscribeNoop = () => () => {};
const getClientHydrated = () => true;
const getServerHydrated = () => false;

function GamePageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const tabParam = searchParams.get("tab");
  const isHydrated = useSyncExternalStore(
    subscribeNoop,
    getClientHydrated,
    getServerHydrated,
  );

  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [selectedTab, setSelectedTab] = useState(null);
  const [briefingDismissed, setBriefingDismissed] = useState(false);

  const activeTab =
    selectedTab ??
    (tabParam === "leaderboard" || tabParam === "challenges"
      ? tabParam
      : "challenges");

  const hasSeenBriefing =
    briefingDismissed ||
    (isHydrated && localStorage.getItem("mission-briefing-seen") === "true");

  const { data: eventData, isLoading: loadingEvent } = useEventStatus();
  const isLive = eventData?.status === "LIVE";

  const { data: challenges, isLoading: loadingChallenges } = useChallenge({
    enabled: isLive,
  });
  const { data: leaderboardData, isLoading: loadingLeaderboard } =
    useLeaderBoard({ enabled: isLive });
  const { data: stats, isLoading: loadingStats } = useStats({
    enabled: isLive,
  });
  const { user: userData } = useCurrentUser();

  useEffect(() => {
    if (!loadingEvent && eventData?.status !== "LIVE") {
      toast.info("Event not live!");
      router.replace("/dashboard");
    }
  }, [eventData, loadingEvent, router]);

  const handleMouseMove = (e) => {
    setMousePos({
      x: (e.clientX / window.innerWidth - 0.5) * 20,
      y: (e.clientY / window.innerHeight - 0.5) * 20,
    });
  };

  const handleBriefingComplete = () => {
    localStorage.setItem("mission-briefing-seen", "true");
    setBriefingDismissed(true);
  };

  const handleBriefingBack = () => {
    router.push("/dashboard");
  };

  const firstName =
    userData?.fullName?.split(" ")[0] || userData?.username || "Agent";

  if (!hasSeenBriefing) {
    return (
      <MissionBriefing
        onComplete={handleBriefingComplete}
        onBack={handleBriefingBack}
        userFirstName={firstName}
      />
    );
  }

  if (loadingEvent || loadingStats || loadingLeaderboard || loadingChallenges) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-12 h-12 text-green-400 animate-spin mx-auto mb-4" />
          <p className="text-green-400 font-mono text-sm">
            Loading mission data...
          </p>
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
        className="fixed inset-0 pointer-events-none transition-all duration-300"
        style={{
          background: `radial-gradient(600px at ${50 + mousePos.x}% ${50 + mousePos.y}%, rgba(34, 197, 94, 0.15), transparent 80%)`,
        }}
      />

      {/* Content */}
      <div className="relative z-10 min-h-screen p-4 sm:p-6">
        <div className="max-w-7xl mx-auto">
          <GameHeader />

          <StatsBar stats={stats} challengesCount={challenges?.length || 0} />

          <Tabs
            value={activeTab}
            onValueChange={setSelectedTab}
            className="w-full"
          >
            <TabsList className="grid w-full grid-cols-2 bg-black/60 border-2 border-green-500/30 mb-4 sm:mb-6">
              <TabsTrigger
                value="challenges"
                className="data-[state=active]:bg-green-500/20 data-[state=active]:text-green-400 text-xs sm:text-sm"
              >
                <Target className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
                CHALLENGES
              </TabsTrigger>
              <TabsTrigger
                value="leaderboard"
                className="data-[state=active]:bg-orange-500/20 data-[state=active]:text-orange-400 text-xs sm:text-sm"
              >
                <Trophy className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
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

export default function GamePage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-slate-950 flex items-center justify-center">
          <Loader2 className="w-12 h-12 text-green-400 animate-spin" />
        </div>
      }
    >
      <GamePageContent />
    </Suspense>
  );
}
