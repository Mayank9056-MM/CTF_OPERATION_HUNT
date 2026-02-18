"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Home, Search, AlertTriangle, Terminal, ArrowLeft } from "lucide-react";

export default function NotFound() {
  const router = useRouter();
  const [glitchText, setGlitchText] = useState("404");
  const [glitchSubtext, setGlitchSubtext] = useState("NOT FOUND");
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [scanlinePosition, setScanlinePosition] = useState(0);
  const [terminalLines, setTerminalLines] = useState([
    "> Attempting to locate requested resource...",
    "> Scanning database... [FAILED]",
    "> Checking cache... [FAILED]",
    "> ERROR: Resource not found in system",
    "> Status Code: 404",
    "> Recommendation: Navigate to valid route",
  ]);

  // Glitch effect on 404
  useEffect(() => {
    const glitchInterval = setInterval(() => {
      const glitchChars = ["4", "0", "4", "@", "#", "$", "4", "0", "4"];
      const randomGlitch = Array(3)
        .fill(0)
        .map(() => glitchChars[Math.floor(Math.random() * glitchChars.length)])
        .join("");
      setGlitchText(randomGlitch);
      setTimeout(() => setGlitchText("404"), 100);
    }, 2000);

    return () => clearInterval(glitchInterval);
  }, []);

  // Glitch effect on subtext
  useEffect(() => {
    const glitchSubInterval = setInterval(() => {
      const phrases = [
        "NOT FOUND",
        "N0T F0UND",
        "N07 F0UN0",
        "### #####",
        "NOT FOUND",
      ];
      const randomPhrase = phrases[Math.floor(Math.random() * phrases.length)];
      setGlitchSubtext(randomPhrase);
      setTimeout(() => setGlitchSubtext("NOT FOUND"), 150);
    }, 3000);

    return () => clearInterval(glitchSubInterval);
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

  // Add new terminal line periodically
  useEffect(() => {
    const messages = [
      "> Attempting alternative route lookup...",
      "> Checking sitemap... [NO MATCH]",
      "> Did you mean: / ?",
      "> Suggestion: Return to homepage",
    ];

    let messageIndex = 0;
    const terminalInterval = setInterval(() => {
      if (messageIndex < messages.length) {
        setTerminalLines((prev) => [...prev, messages[messageIndex]]);
        messageIndex++;
      }
    }, 2000);

    return () => clearInterval(terminalInterval);
  }, []);

  return (
    <div
      className="min-h-screen bg-slate-950 text-green-400 font-mono flex items-center justify-center overflow-hidden relative"
      onMouseMove={handleMouseMove}
    >
      {/* Background effects */}
      <div className="fixed inset-0 opacity-5 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-br from-red-500 via-transparent to-orange-500 animate-pulse" />
      </div>

      {/* Animated grid */}
      <div className="fixed inset-0 opacity-[0.03] pointer-events-none">
        <div
          className="w-full h-full"
          style={{
            backgroundImage: `
              linear-gradient(rgba(239, 68, 68, 0.4) 1px, transparent 1px),
              linear-gradient(90deg, rgba(239, 68, 68, 0.4) 1px, transparent 1px)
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
          background: `linear-gradient(to bottom, transparent ${scanlinePosition}%, rgba(239, 68, 68, 0.3) ${scanlinePosition}%, rgba(239, 68, 68, 0.3) ${scanlinePosition + 0.5}%, transparent ${scanlinePosition + 0.5}%)`,
        }}
      />

      {/* Mouse gradient */}
      <div
        className="fixed inset-0 pointer-events-none transition-all duration-300 ease-out"
        style={{
          background: `radial-gradient(600px at ${50 + mousePos.x}% ${50 + mousePos.y}%, rgba(239, 68, 68, 0.2), transparent 80%)`,
        }}
      />

      {/* Noise texture */}
      <div className="fixed inset-0 opacity-[0.015] pointer-events-none mix-blend-overlay">
        <div
          className="w-full h-full"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' /%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' /%3E%3C/svg%3E\")",
          }}
        />
      </div>

      <div className="relative z-10 w-full max-w-4xl px-6 py-12">
        {/* Main Error Display */}
        <div className="text-center mb-12">
          {/* Warning Icon */}
          <div className="flex justify-center mb-6">
            <div className="relative">
              <AlertTriangle className="w-24 h-24 text-red-500 animate-pulse" />
              <div className="absolute inset-0 animate-ping opacity-20">
                <AlertTriangle className="w-24 h-24 text-red-500" />
              </div>
            </div>
          </div>

          {/* 404 Glitch Text */}
          <h1 className="text-9xl md:text-[12rem] font-bold mb-6 relative inline-block">
            <span className="relative z-10 text-red-500">{glitchText}</span>
            <span className="absolute inset-0 text-orange-500 opacity-60 blur-md animate-pulse">
              {glitchText}
            </span>
            <span
              className="absolute inset-0 text-red-300 opacity-40"
              style={{
                transform: "translate(-3px, 3px)",
                animation: "glitchSkew 0.5s infinite",
              }}
            >
              {glitchText}
            </span>
          </h1>

          {/* Error Message */}
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-red-400 via-orange-400 to-red-400 animate-gradient">
            {glitchSubtext}
          </h2>

          <p className="text-lg text-green-400 mb-2">
            The page you're looking for doesn't exist in our system.
          </p>
          <p className="text-sm text-green-600">
            It might have been moved, deleted, or never existed.
          </p>
        </div>

        {/* Error Details Card */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {/* Terminal Output */}
          <Card className="border-red-500/30 bg-black/80 backdrop-blur-sm">
            <div className="bg-red-950/30 px-4 py-2 border-b border-red-500/30 flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
              <span className="ml-4 text-xs text-red-400 flex items-center gap-2">
                <Terminal className="w-3 h-3" />
                error@osint-ctf
              </span>
            </div>
            <div className="p-4 font-mono text-xs space-y-1 max-h-64 overflow-y-auto">
              {terminalLines.map((line, idx) => {
                const text = line ?? ""; // ← THIS prevents the crash

                const isError =
                  text.includes("ERROR") || text.includes("FAILED");

                const isSuggestion =
                  text.includes("Recommendation") ||
                  text.includes("Suggestion");

                return (
                  <div
                    key={idx}
                    className={
                      isError
                        ? "text-red-400"
                        : isSuggestion
                          ? "text-orange-400"
                          : "text-green-500"
                    }
                  >
                    {text}
                  </div>
                );
              })}

              <div className="flex items-center gap-2 mt-2">
                <span className="text-red-400">&gt;</span>
                <span className="animate-pulse">█</span>
              </div>
            </div>
          </Card>

          {/* Quick Actions */}
          <Card className="border-orange-500/30 bg-black/80 backdrop-blur-sm p-6">
            <h3 className="text-xl font-bold text-orange-400 mb-4 flex items-center gap-2">
              <Search className="w-5 h-5" />
              What you can do:
            </h3>

            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-green-500/20 flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-green-400 text-xs">1</span>
                </div>
                <div>
                  <div className="text-green-400 font-bold text-sm mb-1">
                    Check the URL
                  </div>
                  <div className="text-green-600 text-xs">
                    Make sure you typed it correctly
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-green-500/20 flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-green-400 text-xs">2</span>
                </div>
                <div>
                  <div className="text-green-400 font-bold text-sm mb-1">
                    Go back
                  </div>
                  <div className="text-green-600 text-xs">
                    Return to the previous page
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-green-500/20 flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-green-400 text-xs">3</span>
                </div>
                <div>
                  <div className="text-green-400 font-bold text-sm mb-1">
                    Start fresh
                  </div>
                  <div className="text-green-600 text-xs">
                    Go to the homepage
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-green-500/20 flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-green-400 text-xs">4</span>
                </div>
                <div>
                  <div className="text-green-400 font-bold text-sm mb-1">
                    Report issue
                  </div>
                  <div className="text-green-600 text-xs">
                    Contact support if needed
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
          <Button
            onClick={() => router.back()}
            variant="outline"
            className="px-8 py-6 text-lg border-2 border-orange-500 text-orange-400 hover:bg-orange-500/10 font-bold transition-all transform hover:scale-105"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            GO BACK
          </Button>

          <Link href="/">
            <Button className="px-8 py-6 text-lg bg-gradient-to-r from-green-500 to-orange-500 hover:from-green-400 hover:to-orange-400 text-black font-bold shadow-lg shadow-green-500/50 hover:shadow-orange-500/70 transition-all transform hover:scale-105">
              <Home className="w-5 h-5 mr-2" />
              RETURN HOME
            </Button>
          </Link>
        </div>

        {/* Quick Links */}
        <Card className="border-green-500/30 bg-black/60 backdrop-blur-sm p-6">
          <h4 className="text-lg font-bold text-green-400 mb-4 text-center">
            Popular Pages
          </h4>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              { label: "Home", href: "/", icon: "🏠" },
              { label: "Register", href: "/register", icon: "📝" },
              { label: "Login", href: "/login", icon: "🔐" },
              { label: "Challenges", href: "/challenges", icon: "🎯" },
            ].map((link, idx) => (
              <Link key={idx} href={link.href}>
                <div className="text-center p-4 bg-green-950/20 border border-green-500/30 rounded hover:border-green-500 hover:bg-green-950/40 transition-all cursor-pointer group">
                  <div className="text-2xl mb-2 group-hover:scale-110 transition-transform">
                    {link.icon}
                  </div>
                  <div className="text-green-400 text-sm font-bold">
                    {link.label}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </Card>

        {/* Error Code Info */}
        <div className="mt-8 text-center">
          <div className="inline-flex items-center gap-3 px-6 py-3 bg-red-950/30 border border-red-500/30 rounded backdrop-blur-sm">
            <AlertTriangle className="w-5 h-5 text-red-400" />
            <div className="text-left">
              <div className="text-red-400 font-bold text-sm">
                HTTP Error 404
              </div>
              <div className="text-red-600 text-xs">
                Page Not Found • Resource Does Not Exist
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-8 text-center text-xs text-green-700 space-y-1">
          <p>If this error persists, contact us at ctf@hvpm.edu.in</p>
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
            transform: translate(-3px, 3px) skew(0deg);
          }
          10% {
            transform: translate(-3px, 3px) skew(-2deg);
          }
          20% {
            transform: translate(-3px, 3px) skew(2deg);
          }
          30% {
            transform: translate(-3px, 3px) skew(0deg);
          }
          100% {
            transform: translate(-3px, 3px) skew(0deg);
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
