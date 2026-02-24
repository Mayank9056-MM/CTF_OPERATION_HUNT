"use client";

import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Home } from "lucide-react";
import { useRouter } from "next/navigation";

export default function EndingCredits({ userScore, userRank }) {
  const router = useRouter();
  const [stage, setStage] = useState(0);
  const [scanlinePosition, setScanlinePosition] = useState(0);

  // Scanline effect
  useEffect(() => {
    const interval = setInterval(() => {
      setScanlinePosition((prev) => (prev >= 100 ? 0 : prev + 1));
    }, 30);
    return () => clearInterval(interval);
  }, []);

  // Auto-progress stages
  useEffect(() => {
    const timer = setTimeout(() => {
      if (stage < 4) {
        setStage((prev) => prev + 1);
      }
    }, 2000);
    return () => clearTimeout(timer);
  }, [stage]);

  return (
    <div className="fixed inset-0 z-[100] bg-black flex items-center justify-center overflow-hidden">
      {/* Scanline effect */}
      <div
        className="fixed inset-0 pointer-events-none opacity-10"
        style={{
          background: `linear-gradient(to bottom, transparent ${scanlinePosition}%, rgba(34, 197, 94, 0.5) ${scanlinePosition}%, rgba(34, 197, 94, 0.5) ${scanlinePosition + 1}%, transparent ${scanlinePosition + 1}%)`,
        }}
      />

      {/* Grid background */}
      <div className="fixed inset-0 opacity-[0.05]">
        <div
          className="w-full h-full"
          style={{
            backgroundImage: `
              linear-gradient(rgba(34, 197, 94, 0.5) 1px, transparent 1px),
              linear-gradient(90deg, rgba(34, 197, 94, 0.5) 1px, transparent 1px)
            `,
            backgroundSize: "30px 30px",
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-4xl px-6 text-center">
        {/* Stage 0: Mission Complete */}
        {stage >= 0 && (
          <div
            className="mb-12"
            style={{
              animation: "fadeIn 1s ease-out",
            }}
          >
            <h1 className="text-6xl md:text-8xl font-bold text-green-400 mb-4">
              MISSION
            </h1>
            <h1 className="text-6xl md:text-8xl font-bold text-orange-400">
              COMPLETE
            </h1>
          </div>
        )}

        {/* Stage 1: Operation Summary */}
        {stage >= 1 && (
          <div
            className="mb-12 text-green-300 font-mono text-lg space-y-4"
            style={{
              animation: "fadeIn 1s ease-out",
            }}
          >
            <p>You followed fragments of history.</p>
            <p>Uncovered hidden data. Tracked communications.</p>
            <p>Decoded intelligence. Identified the final location.</p>
          </div>
        )}

        {/* Stage 2: User Stats */}
        {stage >= 2 && (
          <div
            className="mb-12 grid grid-cols-2 gap-6 max-w-md mx-auto"
            style={{
              animation: "fadeIn 1s ease-out",
            }}
          >
            <div className="bg-green-950/30 border border-green-500/40 rounded-lg p-6">
              <div className="text-4xl font-bold text-green-400 mb-2">
                {userScore || 0}
              </div>
              <div className="text-xs text-green-600">TOTAL POINTS</div>
            </div>
            <div className="bg-orange-950/30 border border-orange-500/40 rounded-lg p-6">
              <div className="text-4xl font-bold text-orange-400 mb-2">
                #{userRank || "—"}
              </div>
              <div className="text-xs text-orange-600">FINAL RANK</div>
            </div>
          </div>
        )}

        {/* Stage 3: Credits */}
        {stage >= 3 && (
          <div
            className="mb-12 space-y-8 text-green-300 font-mono"
            style={{
              animation: "fadeIn 1s ease-out",
            }}
          >
            <div className="border-t border-green-500/30 pt-8">
              <p className="text-xs text-green-600 mb-2">
                OPERATION DESIGNED BY
              </p>
              <p className="text-2xl font-bold text-green-400">
                Osama bin laden
              </p>
            </div>

            <div>
              <p className="text-xs text-green-600 mb-2">DEVELOPED BY</p>
              <p className="text-xl text-green-400">
                Obama president of the USA
              </p>
            </div>

            <div>
              <p className="text-xs text-green-600 mb-2">HOSTED BY</p>
              <p className="text-xl text-orange-400">
                H.V.P.M. College of Engineering
              </p>
              <p className="text-sm text-orange-600">Amravati, Maharashtra</p>
            </div>

            <div>
              <p className="text-xs text-green-600 mb-2">SPECIAL THANKS TO</p>
              <p className="text-sm text-green-500">All Participants</p>
              <p className="text-sm text-green-500">Faculty & Staff</p>
              <p className="text-sm text-green-500">Technical Support Team</p>
            </div>

            <div className="pt-6">
              <p className="text-green-600 text-sm italic">
                "Even the most careful person leaves a trace."
              </p>
            </div>
          </div>
        )}

        {/* Stage 4: Return Button */}
        {stage >= 4 && (
          <div
            style={{
              animation: "fadeIn 1s ease-out",
            }}
          >
            <Button
              onClick={() => router.push("/dashboard")}
              className="bg-green-600 hover:bg-green-700 text-white px-8 py-6 text-lg font-bold"
            >
              <Home className="w-5 h-5 mr-2" />
              RETURN TO DASHBOARD
            </Button>
          </div>
        )}
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
}
