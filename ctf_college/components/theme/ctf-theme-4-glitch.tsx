"use client";

import React, { useState, useEffect } from "react";

export default function CTFChallengeGlitch() {
  const [glitchText, setGlitchText] = useState("OSINT");
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const interval = setInterval(() => {
      const glitchChars = [
        "O",
        "S",
        "I",
        "N",
        "T",
        "0",
        "5",
        "1",
        "N",
        "7",
        "@",
        "#",
        "$",
      ];
      const randomGlitch = Array(5)
        .fill(0)
        .map(() => glitchChars[Math.floor(Math.random() * glitchChars.length)])
        .join("");
      setGlitchText(randomGlitch);
      setTimeout(() => setGlitchText("OSINT"), 100);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const handleMouseMove = (e: React.MouseEvent) => {
    setMousePos({
      x: (e.clientX / window.innerWidth - 0.5) * 20,
      y: (e.clientY / window.innerHeight - 0.5) * 20,
    });
  };

  return (
    <div
      className="min-h-screen bg-slate-950 text-green-400 font-mono overflow-hidden"
      onMouseMove={handleMouseMove}
    >
      {/* Glitch background effect */}
      <div className="fixed inset-0 opacity-5">
        <div className="absolute inset-0 bg-gradient-to-br from-green-500 via-transparent to-orange-500 animate-pulse" />
      </div>

      {/* Radial gradient following mouse */}
      <div
        className="fixed inset-0 pointer-events-none transition-all duration-300 ease-out"
        style={{
          background: `radial-gradient(600px at ${50 + mousePos.x}% ${50 + mousePos.y}%, rgba(34, 197, 94, 0.15), transparent 80%)`,
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto p-8">
        {/* Glitchy header */}
        <div className="mb-12 text-center">
          <h1 className="text-6xl font-bold mb-4 relative inline-block">
            <span className="relative z-10">{glitchText}</span>
            <span className="absolute inset-0 text-orange-500 opacity-70 blur-sm">
              {glitchText}
            </span>
            <span
              className="absolute inset-0 text-green-300 opacity-50"
              style={{ transform: "translate(2px, 2px)" }}
            >
              {glitchText}
            </span>
          </h1>
          <div className="text-orange-400 text-sm tracking-[0.5em]">
            CAPTURE THE FLAG
          </div>
          <div className="mt-4 flex items-center justify-center gap-4 text-xs text-green-500">
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              SYSTEM ONLINE
            </span>
            <span>|</span>
            <span>4 CHALLENGES</span>
            <span>|</span>
            <span>502 PLAYERS</span>
          </div>
        </div>

        {/* Challenge cards in a unique layout */}
        <div className="grid grid-cols-2 gap-6 mb-8">
          {/* Challenge 1 - Top left */}
          <div className="group relative">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-green-500 to-green-700 rounded opacity-20 group-hover:opacity-40 blur transition-all" />
            <div className="relative bg-black border border-green-500/30 p-6 rounded group-hover:border-green-500 transition-all">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <div className="text-green-500 text-xs mb-1 font-bold tracking-wider">
                    CH_01
                  </div>
                  <h3 className="text-xl font-bold text-green-400">
                    Digital Footprint
                  </h3>
                  <div className="text-xs text-green-600 mt-1">
                    SOCIAL_MEDIA
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-3xl font-bold text-green-400">100</div>
                  <div className="text-xs text-green-600">PTS</div>
                </div>
              </div>

              <p className="text-sm text-green-300/70 mb-4 leading-relaxed">
                Track down a mysterious user's digital presence. Their username
                is your starting point.
              </p>

              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs text-green-500">
                  <span className="opacity-50">└─</span>
                  <span>ghost_hunter_2024</span>
                </div>
                <div className="flex items-center justify-between text-xs text-green-600">
                  <span>234 solves</span>
                  <span>46% completion</span>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-green-500/20">
                <input
                  type="text"
                  placeholder="CTF{...}"
                  className="w-full bg-slate-950 border border-green-500/30 text-green-400 px-3 py-2 text-sm rounded focus:outline-none focus:border-green-500 placeholder-green-900 mb-2"
                />
                <button className="w-full bg-green-500/10 hover:bg-green-500/20 border border-green-500/50 text-green-400 py-2 text-sm rounded transition-all group-hover:border-green-500">
                  SUBMIT
                </button>
              </div>
            </div>
          </div>

          {/* Challenge 2 - Top right */}
          <div className="group relative">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-orange-500 to-orange-700 rounded opacity-20 group-hover:opacity-40 blur transition-all" />
            <div className="relative bg-black border border-orange-500/30 p-6 rounded group-hover:border-orange-500 transition-all">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <div className="text-orange-500 text-xs mb-1 font-bold tracking-wider">
                    CH_02
                  </div>
                  <h3 className="text-xl font-bold text-orange-400">
                    Metadata Hunt
                  </h3>
                  <div className="text-xs text-orange-600 mt-1">FORENSICS</div>
                </div>
                <div className="text-right">
                  <div className="text-3xl font-bold text-orange-400">150</div>
                  <div className="text-xs text-orange-600">PTS</div>
                </div>
              </div>

              <p className="text-sm text-orange-300/70 mb-4 leading-relaxed">
                Extract hidden information from an image file. GPS coordinates
                lead to the flag.
              </p>

              <div className="space-y-2">
                <a
                  href="#"
                  className="flex items-center gap-2 text-xs text-orange-500 hover:text-orange-400"
                >
                  <span className="opacity-50">└─</span>
                  <span className="underline">download image.jpg</span>
                </a>
                <div className="flex items-center justify-between text-xs text-orange-600">
                  <span>156 solves</span>
                  <span>31% completion</span>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-orange-500/20">
                <input
                  type="text"
                  placeholder="CTF{...}"
                  className="w-full bg-slate-950 border border-orange-500/30 text-orange-400 px-3 py-2 text-sm rounded focus:outline-none focus:border-orange-500 placeholder-orange-900 mb-2"
                />
                <button className="w-full bg-orange-500/10 hover:bg-orange-500/20 border border-orange-500/50 text-orange-400 py-2 text-sm rounded transition-all group-hover:border-orange-500">
                  SUBMIT
                </button>
              </div>
            </div>
          </div>

          {/* Challenge 3 - Bottom left */}
          <div className="group relative">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-green-500 to-orange-500 rounded opacity-20 group-hover:opacity-40 blur transition-all" />
            <div className="relative bg-black border border-green-500/30 p-6 rounded group-hover:border-orange-500 transition-all">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <div className="text-green-500 text-xs mb-1 font-bold tracking-wider">
                    CH_03
                  </div>
                  <h3 className="text-xl font-bold text-green-400">
                    Web Archives
                  </h3>
                  <div className="text-xs text-green-600 mt-1">WEB_RECON</div>
                </div>
                <div className="text-right">
                  <div className="text-3xl font-bold text-orange-400">200</div>
                  <div className="text-xs text-orange-600">PTS</div>
                </div>
              </div>

              <p className="text-sm text-green-300/70 mb-4 leading-relaxed">
                The website is gone, but history remembers. Find what existed 6
                months ago.
              </p>

              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs text-green-500">
                  <span className="opacity-50">└─</span>
                  <span className="font-mono">old-website.com</span>
                </div>
                <div className="flex items-center justify-between text-xs text-green-600">
                  <span>89 solves</span>
                  <span>18% completion</span>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-green-500/20">
                <input
                  type="text"
                  placeholder="CTF{...}"
                  className="w-full bg-slate-950 border border-green-500/30 text-green-400 px-3 py-2 text-sm rounded focus:outline-none focus:border-orange-500 placeholder-green-900 mb-2"
                />
                <button className="w-full bg-gradient-to-r from-green-500/10 to-orange-500/10 hover:from-green-500/20 hover:to-orange-500/20 border border-green-500/50 group-hover:border-orange-500 text-green-400 group-hover:text-orange-400 py-2 text-sm rounded transition-all">
                  SUBMIT
                </button>
              </div>
            </div>
          </div>

          {/* Challenge 4 - Bottom right */}
          <div className="group relative">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-red-500 to-orange-700 rounded opacity-20 group-hover:opacity-40 blur transition-all" />
            <div className="relative bg-black border border-red-500/30 p-6 rounded group-hover:border-red-500 transition-all">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <div className="text-red-500 text-xs mb-1 font-bold tracking-wider">
                    CH_04
                  </div>
                  <h3 className="text-xl font-bold text-red-400">
                    Geolocation Master
                  </h3>
                  <div className="text-xs text-red-600 mt-1">GEOINT • HARD</div>
                </div>
                <div className="text-right">
                  <div className="text-3xl font-bold text-red-400">300</div>
                  <div className="text-xs text-red-600">PTS</div>
                </div>
              </div>

              <p className="text-sm text-red-300/70 mb-4 leading-relaxed">
                One photo. Find the exact building and floor. No mercy mode.
              </p>

              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs text-red-500">
                  <span className="opacity-50">└─</span>
                  <span>⚠ DIFFICULTY: EXTREME</span>
                </div>
                <div className="flex items-center justify-between text-xs text-red-600">
                  <span>23 solves</span>
                  <span>5% completion</span>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-red-500/20">
                <input
                  type="text"
                  placeholder="CTF{...}"
                  className="w-full bg-slate-950 border border-red-500/30 text-red-400 px-3 py-2 text-sm rounded focus:outline-none focus:border-red-500 placeholder-red-900 mb-2"
                />
                <button className="w-full bg-red-500/10 hover:bg-red-500/20 border border-red-500/50 text-red-400 py-2 text-sm rounded transition-all group-hover:border-red-500">
                  SUBMIT
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Stats bar at bottom */}
        <div className="grid grid-cols-4 gap-4">
          {[
            { label: "YOUR RANK", value: "#42", color: "green" },
            { label: "SCORE", value: "750", color: "orange" },
            { label: "SOLVED", value: "3/4", color: "green" },
            { label: "ACCURACY", value: "75%", color: "orange" },
          ].map((stat, idx) => (
            <div
              key={idx}
              className={`bg-black border ${
                stat.color === "green"
                  ? "border-green-500/30"
                  : "border-orange-500/30"
              } p-4 text-center group hover:border-${stat.color}-500 transition-all`}
            >
              <div
                className={`text-xs ${stat.color === "green" ? "text-green-600" : "text-orange-600"} mb-1`}
              >
                {stat.label}
              </div>
              <div
                className={`text-3xl font-bold ${stat.color === "green" ? "text-green-400" : "text-orange-400"}`}
              >
                {stat.value}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
