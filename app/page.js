"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Clock,
  Target,
  Users,
  Trophy,
  BookOpen,
  LogIn,
  UserPlus,
  Zap,
  Shield,
  Search,
  Globe,
  MapPin,
  Calendar,
  ArrowRight,
  Loader2,
} from "lucide-react";
import { useEventStatus } from "@/hooks/useEventStatus";

export default function LandingPage() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [scanlinePosition, setScanlinePosition] = useState(0);
  const [glitchText, setGlitchText] = useState("OSINT CTF");
  const [mounted, setMounted] = useState(false);

  const { data: eventData, isLoading: eventLoading } = useEventStatus();

  // Event date: February 26, 2026, 9:00 AM IST
  const eventDate = new Date(eventData?.event?.startTime);

  // Calculate time remaining
  useEffect(() => {
    setMounted(true);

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
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
    };

    calculateTimeLeft();
    const interval = setInterval(calculateTimeLeft, 1000);
    return () => clearInterval(interval);
  }, []);

  // Glitch effect
  useEffect(() => {
    const glitchInterval = setInterval(() => {
      const glitchChars = [
        "O",
        "S",
        "I",
        "N",
        "T",
        "@",
        "#",
        "$",
        "0",
        "5",
        "1",
        "N",
        "7",
      ];
      const randomGlitch = Array(8)
        .fill(0)
        .map(() => glitchChars[Math.floor(Math.random() * glitchChars.length)])
        .join("");
      setGlitchText(randomGlitch);
      setTimeout(() => setGlitchText("OSINT CTF"), 100);
    }, 3000);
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
    }, 2000);
    return () => clearInterval(glitchNumbers);
  }, []);

  if (!mounted) return null;

  const isEventStarted = new Date().getTime() >= eventDate.getTime();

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
      <div className="relative z-10 min-h-screen">
        {/* Hero Section */}
        <section className="min-h-screen flex flex-col items-center justify-center px-6 py-12">
          <div className="max-w-6xl w-full text-center space-y-12">
            {/* Status Badge */}
            <div className="inline-flex items-center gap-2 px-6 py-3 bg-green-950/50 border-2 border-green-500/50 rounded-full backdrop-blur-sm">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              <span className="text-green-400 font-bold tracking-wider text-sm">
                {isEventStarted ? "EVENT LIVE NOW" : "REGISTRATION OPEN"}
              </span>
            </div>

            {/* Main Title */}
            <div className="space-y-6">
              <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold relative inline-block">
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
              <h2 className="text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-green-400 via-orange-400 to-green-400 animate-gradient">
                2025
              </h2>
              <p className="text-orange-400 text-xl md:text-2xl tracking-[0.3em]">
                THE OSAMA BIN LADEN HUNT
              </p>
            </div>

            {/* Event Countdown */}
            {!isEventStarted && (
              <div className="max-w-4xl mx-auto">
                <div className="text-orange-400 text-lg mb-4 flex items-center justify-center gap-2">
                  <Clock className="w-5 h-5 animate-pulse" />
                  EVENT STARTS IN
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {[
                    { label: "DAYS", value: timeLeft.days, key: "days" },
                    { label: "HOURS", value: timeLeft.hours, key: "hours" },
                    { label: "MINS", value: timeLeft.minutes, key: "minutes" },
                    { label: "SECS", value: timeLeft.seconds, key: "seconds" },
                  ].map((item, idx) => (
                    <Card
                      key={idx}
                      className="border-2 border-green-500/40 bg-black/80 backdrop-blur-sm p-6 relative overflow-hidden group hover:border-green-500 transition-all"
                    >
                      <div className="absolute -inset-1 bg-gradient-to-br from-green-500 to-orange-500 opacity-0 group-hover:opacity-20 blur-xl transition-opacity" />
                      <div className="relative z-10">
                        <div
                          className={`text-5xl md:text-6xl font-bold mb-2 font-mono tabular-nums ${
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
                    </Card>
                  ))}
                </div>
              </div>
            )}

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8">
              <Link href="/register">
                <Button className="px-12 py-8 text-xl bg-gradient-to-r from-green-500 to-green-600 hover:from-green-400 hover:to-green-500 text-black font-bold shadow-lg shadow-green-500/50 hover:shadow-green-500/70 transition-all transform hover:scale-105">
                  <UserPlus className="w-6 h-6 mr-3" />
                  REGISTER NOW
                </Button>
              </Link>
              <Link href="/login">
                <Button
                  variant="outline"
                  className="px-12 py-8 text-xl border-2 border-orange-500 text-orange-400 hover:bg-orange-500/10 font-bold transition-all transform hover:scale-105"
                >
                  <LogIn className="w-6 h-6 mr-3" />
                  LOGIN
                </Button>
              </Link>
            </div>

            <div className="pt-4">
              <Link href="/rules">
                <Button
                  variant="ghost"
                  className="text-green-400 hover:text-green-300 hover:bg-green-500/10"
                >
                  <BookOpen className="w-4 h-4 mr-2" />
                  READ THE RULES
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section className="px-6 py-20 bg-black/40">
          <div className="max-w-6xl mx-auto">
            <h3 className="text-4xl md:text-5xl font-bold text-center text-green-400 mb-12">
              WHAT IS THIS?
            </h3>

            <div className="grid md:grid-cols-2 gap-8 mb-12">
              <Card className="border-green-500/30 bg-black/60 backdrop-blur-sm p-8">
                <h4 className="text-2xl font-bold text-green-400 mb-4 flex items-center gap-2">
                  <Target className="w-6 h-6" />
                  OSINT Challenge
                </h4>
                <p className="text-green-300 leading-relaxed mb-4">
                  Open Source Intelligence (OSINT) is the practice of collecting
                  and analyzing publicly available information. In this CTF,
                  you'll use these skills to track down clues, solve puzzles,
                  and complete challenges.
                </p>
                <p className="text-green-600 text-sm">
                  No hacking required - just clever research and analytical
                  thinking!
                </p>
              </Card>

              <Card className="border-orange-500/30 bg-black/60 backdrop-blur-sm p-8">
                <h4 className="text-2xl font-bold text-orange-400 mb-4 flex items-center gap-2">
                  <Trophy className="w-6 h-6" />
                  The Mission
                </h4>
                <p className="text-orange-300 leading-relaxed mb-4">
                  Track down one of history's most elusive targets using OSINT
                  techniques. Analyze social media, metadata, web archives, and
                  geographic data to solve 25+ challenges and climb the
                  leaderboard.
                </p>
                <p className="text-orange-600 text-sm">
                  Compete individually or as a team. Prizes and certificates
                  await!
                </p>
              </Card>
            </div>
          </div>
        </section>

        {/* Challenge Categories */}
        <section className="px-6 py-20">
          <div className="max-w-6xl mx-auto">
            <h3 className="text-4xl md:text-5xl font-bold text-center text-green-400 mb-12">
              CHALLENGE CATEGORIES
            </h3>

            <div className="grid md:grid-cols-4 gap-6">
              {[
                {
                  icon: Users,
                  title: "Social Media",
                  description: "Track digital footprints across platforms",
                  color: "green",
                },
                {
                  icon: Search,
                  title: "Forensics",
                  description: "Analyze metadata and hidden information",
                  color: "orange",
                },
                {
                  icon: Globe,
                  title: "Web Archives",
                  description: "Discover deleted or historical data",
                  color: "green",
                },
                {
                  icon: MapPin,
                  title: "GeoINT",
                  description: "Pinpoint locations from visual clues",
                  color: "orange",
                },
              ].map((category, idx) => (
                <Card
                  key={idx}
                  className={`border-2 ${
                    category.color === "green"
                      ? "border-green-500/40 bg-green-950/20"
                      : "border-orange-500/40 bg-orange-950/20"
                  } backdrop-blur-sm p-6 text-center hover:border-current transition-all group`}
                >
                  <category.icon
                    className={`w-12 h-12 ${
                      category.color === "green"
                        ? "text-green-400"
                        : "text-orange-400"
                    } mx-auto mb-4 group-hover:scale-110 transition-transform`}
                  />
                  <h4
                    className={`text-lg font-bold mb-2 ${
                      category.color === "green"
                        ? "text-green-400"
                        : "text-orange-400"
                    }`}
                  >
                    {category.title}
                  </h4>
                  <p className="text-green-300/80 text-sm">
                    {category.description}
                  </p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Event Details */}
        <section className="px-6 py-20 bg-black/40">
          <div className="max-w-6xl mx-auto">
            <h3 className="text-4xl md:text-5xl font-bold text-center text-green-400 mb-12">
              EVENT DETAILS
            </h3>

            <div className="grid md:grid-cols-3 gap-6">
              <Card className="border-green-500/30 bg-black/60 backdrop-blur-sm p-8 text-center">
                <Calendar className="w-12 h-12 text-green-400 mx-auto mb-4" />
                <h4 className="text-green-400 text-sm mb-2">WHEN</h4>
                <p className="text-2xl font-bold text-green-400 mb-1">
                  Feb 26, 2026
                </p>
                <p className="text-green-600 text-sm">9:00 AM IST</p>
              </Card>

              <Card className="border-orange-500/30 bg-black/60 backdrop-blur-sm p-8 text-center">
                <Clock className="w-12 h-12 text-orange-400 mx-auto mb-4" />
                <h4 className="text-orange-400 text-sm mb-2">DURATION</h4>
                <p className="text-2xl font-bold text-orange-400 mb-1">
                  48 Hours
                </p>
                <p className="text-orange-600 text-sm">Non-stop competition</p>
              </Card>

              <Card className="border-green-500/30 bg-black/60 backdrop-blur-sm p-8 text-center">
                <Target className="w-12 h-12 text-green-400 mx-auto mb-4" />
                <h4 className="text-green-400 text-sm mb-2">CHALLENGES</h4>
                <p className="text-2xl font-bold text-green-400 mb-1">25+</p>
                <p className="text-green-600 text-sm">OSINT tasks</p>
              </Card>
            </div>

            <Card className="border-orange-500/30 bg-black/60 backdrop-blur-sm p-8 mt-8">
              <h4 className="text-2xl font-bold text-orange-400 mb-4 text-center">
                🏛️ Organized By
              </h4>
              <p className="text-center text-xl text-green-400 font-bold">
                H.V.P.M. COLLEGE OF ENGINEERING
              </p>
              <p className="text-center text-green-600">
                Amravati, Maharashtra, India
              </p>
            </Card>
          </div>
        </section>

        {/* FAQ / Rules Preview */}
        <section className="px-6 py-20">
          <div className="max-w-6xl mx-auto">
            <h3 className="text-4xl md:text-5xl font-bold text-center text-green-400 mb-12">
              QUICK RULES
            </h3>

            <div className="grid md:grid-cols-2 gap-6">
              <Card className="border-green-500/30 bg-black/60 backdrop-blur-sm p-6">
                <div className="flex items-start gap-4">
                  <Shield className="w-6 h-6 text-green-400 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="text-green-400 font-bold mb-2">
                      Legal & Ethical
                    </h4>
                    <p className="text-green-300 text-sm">
                      All techniques must be legal and ethical. Use only
                      publicly available information.
                    </p>
                  </div>
                </div>
              </Card>

              <Card className="border-orange-500/30 bg-black/60 backdrop-blur-sm p-6">
                <div className="flex items-start gap-4">
                  <Zap className="w-6 h-6 text-orange-400 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="text-orange-400 font-bold mb-2">
                      Fair Play
                    </h4>
                    <p className="text-orange-300 text-sm">
                      Compete individually or in teams. No sharing of flags or
                      solutions between teams.
                    </p>
                  </div>
                </div>
              </Card>

              <Card className="border-green-500/30 bg-black/60 backdrop-blur-sm p-6">
                <div className="flex items-start gap-4">
                  <Target className="w-6 h-6 text-green-400 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="text-green-400 font-bold mb-2">
                      Flag Format
                    </h4>
                    <p className="text-green-300 text-sm">
                      All flags follow the format: CTF{"{"}...{"}"}. Submit
                      flags through the platform interface.
                    </p>
                  </div>
                </div>
              </Card>

              <Card className="border-orange-500/30 bg-black/60 backdrop-blur-sm p-6">
                <div className="flex items-start gap-4">
                  <Trophy className="w-6 h-6 text-orange-400 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="text-orange-400 font-bold mb-2">Scoring</h4>
                    <p className="text-orange-300 text-sm">
                      Points based on difficulty. Leaderboard updates in
                      real-time. First to solve wins ties.
                    </p>
                  </div>
                </div>
              </Card>
            </div>

            <div className="text-center mt-8">
              <Link href="/rules">
                <Button
                  variant="outline"
                  className="border-2 border-green-500 text-green-400 hover:bg-green-500/10 font-bold px-8 py-6 text-lg"
                >
                  <BookOpen className="w-5 h-5 mr-2" />
                  READ COMPLETE RULES
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="px-6 py-20 bg-black/40">
          <div className="max-w-4xl mx-auto text-center">
            <h3 className="text-4xl md:text-5xl font-bold text-green-400 mb-6">
              READY TO BEGIN THE HUNT?
            </h3>
            <p className="text-green-300 text-xl mb-8">
              Register now and prepare for the ultimate OSINT challenge.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/register">
                <Button className="px-12 py-8 text-xl bg-gradient-to-r from-green-500 to-green-600 hover:from-green-400 hover:to-green-500 text-black font-bold shadow-lg shadow-green-500/50 hover:shadow-green-500/70 transition-all transform hover:scale-105 animate-pulse">
                  <UserPlus className="w-6 h-6 mr-3" />
                  REGISTER NOW
                </Button>
              </Link>
              <Link href="/login">
                <Button
                  variant="outline"
                  className="px-12 py-8 text-xl border-2 border-orange-500 text-orange-400 hover:bg-orange-500/10 font-bold transition-all transform hover:scale-105"
                >
                  <LogIn className="w-6 h-6 mr-3" />
                  ALREADY REGISTERED? LOGIN
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="px-6 py-12 border-t border-green-500/20">
          <div className="max-w-6xl mx-auto text-center space-y-4">
            <p className="text-green-400 font-bold text-lg">
              H.V.P.M. COLLEGE OF ENGINEERING
            </p>
            <p className="text-green-600 text-sm">
              OSINT CTF 2025 • The Osama Bin Laden Hunt
            </p>
            <p className="text-green-700 text-xs">
              Questions? Contact us at{" "}
              <a
                href="mailto:ctf@hvpm.edu.in"
                className="text-green-400 hover:text-green-300"
              >
                ctf@hvpm.edu.in
              </a>
            </p>
          </div>
        </footer>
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
