"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Card } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import {
  Calendar,
  Clock,
  Users,
  Trophy,
  Zap,
  Target,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import { useCurrentUser } from "@/hooks/useCurentUser";

export default function WaitingPage() {
  const router = useRouter();
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  const [glitchText, setGlitchText] = useState("STAND BY");
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [scanlinePosition, setScanlinePosition] = useState(0);

  const { user: userData, isLoading } = useCurrentUser();

  useEffect(() => {
    if (!isLoading && !userData) {
      router.push("/login");
    }
  }, [userData, isLoading, router]);

  // Event date: February 26, 2025, 9:00 AM
  const eventDate = new Date("2026-02-26T09:00:00+05:30");

  // Calculate time remaining
  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date().getTime();
      const distance = eventDate.getTime() - now;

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
        // Event has started - redirect to challenges
        router.push("/");
      }
    };

    calculateTimeLeft();
    const interval = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(interval);
  }, [router]);

  // Glitch effect
  useEffect(() => {
    const glitchInterval = setInterval(() => {
      const glitchChars = [
        "S",
        "T",
        "A",
        "N",
        "D",
        "5",
        "7",
        "@",
        "N",
        "D",
        "#",
        "B",
        "Y",
      ];
      const randomGlitch = Array(8)
        .fill(0)
        .map(() => glitchChars[Math.floor(Math.random() * glitchChars.length)])
        .join("");
      setGlitchText(randomGlitch);
      setTimeout(() => setGlitchText("STAND BY"), 100);
    }, 4000);

    return () => clearInterval(glitchInterval);
  }, []);

  // Scanline animation
  useEffect(() => {
    const scanInterval = setInterval(() => {
      setScanlinePosition((prev) => (prev >= 100 ? 0 : prev + 0.5));
    }, 20);

    return () => clearInterval(scanInterval);
  }, []);

  // Mouse tracking
  const handleMouseMove = (e) => {
    setMousePos({
      x: (e.clientX / window.innerWidth - 0.5) * 20,
      y: (e.clientY / window.innerHeight - 0.5) * 20,
    });
  };

  // Random glitch on numbers
  const [numberGlitch, setNumberGlitch] = useState({
    days: false,
    hours: false,
    minutes: false,
    seconds: false,
  });

  useEffect(() => {
    const glitchNumbers = setInterval(() => {
      const keys = ["days", "hours", "minutes", "seconds"];
      const randomKey = keys[Math.floor(Math.random() * keys.length)];
      setNumberGlitch({
        days: false,
        hours: false,
        minutes: false,
        seconds: false,
        [randomKey]: true,
      });
      setTimeout(() => {
        setNumberGlitch({
          days: false,
          hours: false,
          minutes: false,
          seconds: false,
        });
      }, 100);
    }, 2500);

    return () => clearInterval(glitchNumbers);
  }, []);

  const totalHoursRemaining = timeLeft.days * 24 + timeLeft.hours;
  const firstName =
    userData?.fullName?.split(" ")[0] || userData?.username || "Agent";

  return (
    <div
      className="min-h-screen bg-slate-950 text-green-400 font-mono overflow-hidden relative"
      onMouseMove={handleMouseMove}
    >
      {/* Background effects */}
      <div className="fixed inset-0 opacity-5 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-br from-green-500 via-transparent to-orange-500 animate-pulse" />
      </div>

      {/* Animated grid */}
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

      {/* Scanline effect */}
      <div
        className="fixed inset-0 pointer-events-none z-50 opacity-20"
        style={{
          background: `linear-gradient(to bottom, transparent ${scanlinePosition}%, rgba(34, 197, 94, 0.3) ${scanlinePosition}%, rgba(34, 197, 94, 0.3) ${scanlinePosition + 0.5}%, transparent ${scanlinePosition + 0.5}%)`,
        }}
      />

      {/* Mouse gradient */}
      <div
        className="fixed inset-0 pointer-events-none transition-all duration-300 ease-out"
        style={{
          background: `radial-gradient(600px at ${50 + mousePos.x}% ${50 + mousePos.y}%, rgba(34, 197, 94, 0.2), transparent 80%)`,
        }}
      />

      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center p-6 py-12">
        {/* Header */}
        <div className="text-center mb-12 space-y-8 w-full max-w-4xl">
          {/* Status badge */}
          <div className="inline-flex items-center gap-2 px-6 py-3 bg-green-950/50 border-2 border-green-500/50 rounded-full backdrop-blur-sm">
            <CheckCircle2 className="w-5 h-5 text-green-400 animate-pulse" />
            <span className="text-green-400 font-bold tracking-wider">
              REGISTERED • VERIFIED
            </span>
          </div>

          {/* Main glitch title */}
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold relative inline-block">
            <span className="relative z-10 text-green-400">{glitchText}</span>
            <span className="absolute inset-0 text-orange-500 opacity-60 blur-md animate-pulse">
              {glitchText}
            </span>
            <span
              className="absolute inset-0 text-red-500 opacity-40"
              style={{
                transform: "translate(-2px, 2px)",
                animation: "glitchSkew 0.5s infinite",
              }}
            >
              {glitchText}
            </span>
          </h1>

          {/* Subtitle */}
          <div className="space-y-3 mt-6">
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-green-400 via-orange-400 to-green-400 animate-gradient">
              OSINT CTF 2025
            </h2>
            <p className="text-orange-400 tracking-[0.3em] text-sm md:text-base">
              THE OSAMA BIN LADEN HUNT
            </p>
          </div>
        </div>

        {/* Welcome Message */}
        <div className="w-full max-w-3xl mb-8">
          <Alert className="border-green-500/50 bg-green-950/30 backdrop-blur-sm">
            <Sparkles className="h-5 w-5 text-green-400" />
            <AlertDescription className="text-green-300 text-lg ml-2">
              <span className="font-bold text-green-400 text-xl">
                Welcome, {firstName}!
              </span>
              <br />
              <span className="text-base">
                You're all set for the challenge. The hunt begins in{" "}
                <span className="text-orange-400 font-bold">
                  {totalHoursRemaining} hours
                </span>
                .
                <br />
                Prepare your OSINT skills and get ready to track down one of
                history's most elusive targets.
              </span>
            </AlertDescription>
          </Alert>
        </div>

        {/* Main Waiting Card */}
        <div className="w-full max-w-4xl mb-8">
          <Card className="border-2 border-green-500/40 bg-black/80 backdrop-blur-sm p-8 md:p-12 relative overflow-hidden">
            {/* Glow effect */}
            <div className="absolute -inset-1 bg-gradient-to-br from-green-500 to-orange-500 opacity-20 blur-2xl" />

            <div className="relative z-10 text-center space-y-8">
              {/* Icon */}
              <div className="flex justify-center">
                <div className="w-24 h-24 rounded-full border-4 border-green-500 bg-green-950/50 flex items-center justify-center relative">
                  <Clock className="w-12 h-12 text-green-400 animate-pulse" />
                  <div className="absolute -inset-1 border-2 border-green-500 rounded-full animate-ping opacity-20" />
                </div>
              </div>

              {/* Message */}
              <div className="space-y-4">
                <h3 className="text-3xl md:text-4xl font-bold text-green-400">
                  You're In! Now Wait...
                </h3>
                <p className="text-green-300 text-lg max-w-2xl mx-auto leading-relaxed">
                  Sit tight,{" "}
                  <span className="text-orange-400 font-bold">{firstName}</span>
                  . The OSINT challenge goes live on{" "}
                  <span className="text-green-400 font-bold">
                    February 26, 2025 at 9:00 AM IST
                  </span>
                  .
                </p>
                <p className="text-green-600 text-sm">
                  We'll notify you when the platform opens. Meanwhile, brush up
                  on your reconnaissance skills!
                </p>
              </div>

              {/* Countdown Timer */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
                {[
                  { label: "DAYS", value: timeLeft.days, key: "days" },
                  { label: "HOURS", value: timeLeft.hours, key: "hours" },
                  { label: "MINS", value: timeLeft.minutes, key: "minutes" },
                  { label: "SECS", value: timeLeft.seconds, key: "seconds" },
                ].map((item, idx) => (
                  <div
                    key={idx}
                    className="bg-slate-950 border-2 border-green-500/40 rounded-lg p-4 relative group hover:border-green-500 transition-all"
                  >
                    <div
                      className={`text-4xl md:text-5xl font-bold mb-2 font-mono tabular-nums ${
                        numberGlitch[item.key]
                          ? "text-red-500 blur-sm"
                          : "text-green-400"
                      } transition-all`}
                    >
                      {String(item.value).padStart(2, "0")}
                    </div>
                    <div className="text-xs text-green-600 tracking-wider">
                      {item.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Card>
        </div>

        {/* Your Details Card */}
        <div className="w-full max-w-4xl mb-8">
          <Card className="border-orange-500/30 bg-black/60 backdrop-blur-sm p-6">
            <h4 className="text-xl font-bold text-orange-400 mb-4 flex items-center gap-2">
              <Users className="w-5 h-5" />
              Your Registration Details
            </h4>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-green-600 text-sm">Full Name:</span>
                  <span className="text-green-400 font-bold">
                    {userData?.fullName}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-green-600 text-sm">Username:</span>
                  <span className="text-green-400 font-mono">
                    {userData?.username}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-green-600 text-sm">Email:</span>
                  <span className="text-green-400 text-sm">
                    {userData?.email}
                  </span>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-orange-600 text-sm">Player Type:</span>
                  <span className="text-orange-400 font-bold capitalize">
                    {userData?.playerType === "team"
                      ? "👥 Team"
                      : "👤 Individual"}
                  </span>
                </div>
                {userData?.teamName && (
                  <div className="flex justify-between items-center">
                    <span className="text-orange-600 text-sm">Team Name:</span>
                    <span className="text-orange-400 font-bold">
                      {userData.teamName}
                    </span>
                  </div>
                )}
                <div className="flex justify-between items-center">
                  <span className="text-orange-600 text-sm">Status:</span>
                  <span className="text-green-400 font-bold flex items-center gap-1">
                    <CheckCircle2 className="w-4 h-4" /> Active
                  </span>
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* Event Info */}
        <div className="w-full max-w-4xl mb-8">
          <Card className="border-green-500/30 bg-black/60 backdrop-blur-sm p-8">
            <h4 className="text-2xl font-bold text-green-400 mb-6 text-center">
              What to Expect
            </h4>

            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center space-y-2">
                <Target className="w-8 h-8 text-green-400 mx-auto" />
                <div className="text-green-500 text-sm">CHALLENGES</div>
                <div className="text-green-400 text-2xl font-bold">25+</div>
                <div className="text-green-600 text-xs">OSINT Tasks</div>
              </div>

              <div className="text-center space-y-2">
                <Clock className="w-8 h-8 text-orange-400 mx-auto" />
                <div className="text-orange-500 text-sm">DURATION</div>
                <div className="text-orange-400 text-2xl font-bold">
                  48 Hours
                </div>
                <div className="text-orange-600 text-xs">
                  Non-Stop Competition
                </div>
              </div>

              <div className="text-center space-y-2">
                <Trophy className="w-8 h-8 text-green-400 mx-auto" />
                <div className="text-green-500 text-sm">PRIZES</div>
                <div className="text-green-400 text-2xl font-bold">TBA</div>
                <div className="text-green-600 text-xs">Plus Certificates</div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-green-500/20 text-center">
              <p className="text-green-300 text-sm">
                <Zap className="w-4 h-4 inline mr-1 text-orange-400" />
                Platform opens automatically when the event starts. You'll be
                notified!
              </p>
            </div>
          </Card>
        </div>

        {/* Terminal Status */}
        <Card className="w-full max-w-2xl border-green-500/30 bg-black/80 backdrop-blur-sm mb-8">
          <div className="bg-green-950/30 px-4 py-2 border-b border-green-500/30 flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
            <span className="ml-4 text-xs text-green-400">
              system@osint-ctf
            </span>
          </div>
          <div className="p-4 font-mono text-sm space-y-1">
            <div className="text-green-500">
              &gt; User authentication... [OK]
            </div>
            <div className="text-green-400">
              &gt; Registration verified... [OK]
            </div>
            <div className="text-green-400">
              &gt; User: {userData?.username} [{userData?.playerType}]
            </div>
            <div className="text-orange-400">&gt; Status: WAITING</div>
            <div className="text-green-500">
              &gt; Event start: Feb 26, 2025 09:00 IST
            </div>
            <div className="text-green-400">
              &gt; Time remaining: {timeLeft.days}d {timeLeft.hours}h{" "}
              {timeLeft.minutes}m {timeLeft.seconds}s
            </div>
            <div className="flex items-center gap-2">
              <span className="text-green-400">&gt;</span>
              <span className="animate-pulse">█</span>
            </div>
          </div>
        </Card>

        {/* Footer */}
        <div className="text-center text-xs text-green-700 space-y-2">
          <p className="flex items-center justify-center gap-1">
            <CheckCircle2 className="w-3 h-3" /> You're all set. No further
            action needed.
          </p>
          <p>Questions? Contact us at ctf@hvpm.edu.in</p>
          <p className="text-green-800">
            H.V.P.M. College of Engineering • OSINT CTF 2025
          </p>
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

        @keyframes glitchSkew {
          0% {
            transform: translate(-2px, 2px) skew(0deg);
          }
          10% {
            transform: translate(-2px, 2px) skew(-2deg);
          }
          20% {
            transform: translate(-2px, 2px) skew(2deg);
          }
          30% {
            transform: translate(-2px, 2px) skew(0deg);
          }
          100% {
            transform: translate(-2px, 2px) skew(0deg);
          }
        }

        @keyframes gradient {
          0% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
          100% {
            background-position: 0% 50%;
          }
        }

        .animate-gradient {
          background-size: 200% auto;
          animation: gradient 3s linear infinite;
        }
      `}</style>
    </div>
  );
}