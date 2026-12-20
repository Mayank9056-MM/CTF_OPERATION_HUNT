"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Home, ArrowLeft } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";

export default function GameHeader() {
  const router = useRouter();
  const [glitchText, setGlitchText] = useState("CHALLENGES");

  useEffect(() => {
    let resetTimeout;
    const interval = setInterval(() => {
      const chars = [
        "C",
        "H",
        "A",
        "L",
        "L",
        "E",
        "N",
        "G",
        "E",
        "S",
        "@",
        "#",
        "$",
      ];
      const glitch = Array(10)
        .fill(0)
        .map(() => chars[Math.floor(Math.random() * chars.length)])
        .join("");
      setGlitchText(glitch);
      resetTimeout = setTimeout(() => setGlitchText("CHALLENGES"), 100);
    }, 3000);
    return () => {
      clearInterval(interval);
      if (resetTimeout) clearTimeout(resetTimeout);
    };
  }, []);

  return (
    <div className="mb-8">
      <div className="flex items-center justify-between gap-4 pb-4 mb-6 border-b border-green-500/20">
        <BrandLogo href="/dashboard" size="sm" showTagline={false} />
        <div className="flex gap-2">
          <Button
            onClick={() => router.back()}
            variant="outline"
            size="sm"
            className="border-green-500/50 text-green-400 hover:bg-green-500/10"
          >
            <ArrowLeft className="w-4 h-4 sm:mr-2" />
            <span className="hidden sm:inline">BACK</span>
          </Button>
          <Button
            onClick={() => router.push("/dashboard")}
            variant="outline"
            size="sm"
            className="border-orange-500/50 text-orange-400 hover:bg-orange-500/10"
          >
            <Home className="w-4 h-4 sm:mr-2" />
            <span className="hidden sm:inline">DASHBOARD</span>
          </Button>
        </div>
      </div>

      <div>
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold relative inline-block mb-2">
          <span className="relative z-10 text-green-400">{glitchText}</span>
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
        <p className="text-orange-400 text-sm sm:text-base tracking-wider">
          OSINT // OPERATION HUNT
        </p>
      </div>
    </div>
  );
}
