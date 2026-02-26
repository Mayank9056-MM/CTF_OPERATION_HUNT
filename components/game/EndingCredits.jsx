"use client";

import React, { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";

const CREDIT_BLOCKS = [
  {
    label: "OPERATION",
    value: "NEPTUNE SPEAR",
    sub: "May 2, 2011 — 01:00 PKT",
  },
  {
    label: "TARGET STATUS",
    value: "ELIMINATED",
    sub: "Abbottabad, Khyber Pakhtunkhwa, Pakistan",
  },
  {
    label: "OPERATION DURATION",
    value: "38 MIN",
    sub: "From ingress to exfiltration",
  },
  {
    label: "YEARS OF PURSUIT",
    value: "9 YRS 236 DAYS",
    sub: "Since September 11, 2001",
  },
  { label: "COMMANDOS DEPLOYED", value: "79", sub: "SEAL Team Six / DEVGRU" },
  {
    label: "AMERICAN CASUALTIES",
    value: "ZERO",
    sub: "Not a single life lost",
  },
];

const DEBRIEF_LINES = [
  "Osama bin Laden was killed on May 2, 2011, at the Abbottabad compound.",
  "His body was buried at sea from the USS Carl Vinson within 24 hours.",
  "The intelligence that led to his location took over nine years to develop.",
  "",
  '"Justice has been done."',
  "— President Barack Obama, May 2, 2011",
];

export default function EndingCredits({ userScore = 0, userRank = null }) {
  const router = useRouter();
  const [phase, setPhase] = useState("black"); // black | stats | debrief
  const [visibleStats, setVisibleStats] = useState([]);
  // const [showScore, setShowScore] = useState(false);
  const [visibleLines, setVisibleLines] = useState([]);
  const [showButton, setShowButton] = useState(false);
  const canvasRef = useRef(null);
  const animFrameRef = useRef(null);

  // CRT noise
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const draw = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      const img = ctx.createImageData(canvas.width, canvas.height);
      for (let i = 0; i < img.data.length; i += 4) {
        const v = Math.random() * 255;
        img.data[i] = img.data[i + 1] = img.data[i + 2] = v;
        img.data[i + 3] = Math.random() * 10;
      }
      ctx.putImageData(img, 0, 0);
      animFrameRef.current = requestAnimationFrame(draw);
    };
    draw();
    return () => cancelAnimationFrame(animFrameRef.current);
  }, []);

  // Phase kickoff
  useEffect(() => {
    const t1 = setTimeout(() => setPhase("stats"), 1200);
    return () => clearTimeout(t1);
  }, []);

  // Stats reveal: show each block with stagger
  useEffect(() => {
    if (phase !== "stats") return;
    CREDIT_BLOCKS.forEach((_, i) => {
      const t = setTimeout(() => {
        setVisibleStats((p) => [...p, i]);
      }, i * 600);
      return () => clearTimeout(t);
    });
    // Score + transition to debrief
    // const tScore = setTimeout(
    //   () => setShowScore(true),
    //   CREDIT_BLOCKS.length * 600 + 400,
    // );
    const tDebrief = setTimeout(
      () => setPhase("debrief"),
      CREDIT_BLOCKS.length * 600 + 2000,
    );
    return () => {
      // clearTimeout(tScore);
      clearTimeout(tDebrief);
    };
  }, [phase]);

  // Debrief text lines
  useEffect(() => {
    if (phase !== "debrief") return;
    DEBRIEF_LINES.forEach((line, i) => {
      const t = setTimeout(() => {
        setVisibleLines((p) => [...p, line]);
      }, i * 650);
      return () => clearTimeout(t);
    });
    const tBtn = setTimeout(
      () => setShowButton(true),
      DEBRIEF_LINES.length * 650 + 1000,
    );
    return () => clearTimeout(tBtn);
  }, [phase]);

  return (
    <div className="fixed inset-0 z-[200] bg-black flex flex-col overflow-hidden">
      {/* CRT noise */}
      <canvas
        ref={canvasRef}
        className="fixed inset-0 pointer-events-none"
        style={{ opacity: 0.045, mixBlendMode: "screen", zIndex: 0 }}
      />
      {/* Scanlines */}
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          background:
            "repeating-linear-gradient(0deg,transparent,transparent 2px,rgba(0,0,0,0.12) 2px,rgba(0,0,0,0.12) 4px)",
          zIndex: 1,
        }}
      />
      {/* Vignette */}
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 50%, rgba(0,0,0,0.82) 100%)",
          zIndex: 2,
        }}
      />

      {/* ── Top Navigation Bar ── */}
      <div className="relative z-20 flex items-center justify-between px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 2xl:px-20 pt-4 sm:pt-5 md:pt-6 pb-2 flex-shrink-0 border-b border-white/5">
        <button
          onClick={() => router.push("/dashboard")}
          className="font-mono text-xs sm:text-sm text-green-700 hover:text-green-400 tracking-widest transition-colors duration-200 flex items-center gap-1.5 sm:gap-2 group"
        >
          <span className="transition-transform duration-200 group-hover:-translate-x-0.5">
            ←
          </span>
          <span>BACK TO DASHBOARD</span>
        </button>
        <div className="flex items-center gap-2 sm:gap-3">
          <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-green-500 animate-pulse" />
          <span className="font-mono text-xs text-green-800 tracking-widest hidden sm:block">
            MISSION COMPLETE
          </span>
        </div>
      </div>

      {/* ── Scrollable Content ── */}
      <div className="relative z-10 flex-1 overflow-y-auto">
        <div className="min-h-full flex items-start justify-center py-6 sm:py-8 md:py-10 lg:py-12">
          <div className="w-full max-w-lg sm:max-w-xl md:max-w-2xl lg:max-w-3xl xl:max-w-4xl 2xl:max-w-5xl mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12">
            {/* ── HEADER ── */}
            {phase !== "black" && (
              <div
                className="text-center mb-8 sm:mb-10 md:mb-12 lg:mb-14"
                style={{ animation: "credFadeUp 0.8s ease-out" }}
              >
                <div className="font-mono text-xs sm:text-sm tracking-[0.35em] text-green-700 mb-3 sm:mb-4">
                  OPERATION COMPLETE
                </div>
                <h1
                  className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-black tracking-tight text-green-400 mb-2 sm:mb-3 leading-none"
                  style={{
                    textShadow:
                      "0 0 50px rgba(74,222,128,0.65), 0 0 100px rgba(74,222,128,0.25)",
                  }}
                >
                  NEPTUNE SPEAR
                </h1>
                <div className="font-mono text-xs sm:text-sm md:text-base text-green-700 tracking-widest">
                  MAY 2, 2011 &nbsp;//&nbsp; ABBOTTABAD, PAKISTAN
                </div>
              </div>
            )}

            {/* ── STATS GRID ── */}
            {(phase === "stats" || phase === "debrief") && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 md:gap-5 mb-6 sm:mb-8 md:mb-10">
                {CREDIT_BLOCKS.map(
                  (block, i) =>
                    visibleStats.includes(i) && (
                      <div
                        key={i}
                        className="border border-green-900/50 bg-green-950/20 p-4 sm:p-5 md:p-6"
                        style={{ animation: "credFadeUp 0.5s ease-out" }}
                      >
                        <div className="font-mono text-xs text-green-700 tracking-widest mb-1.5 sm:mb-2">
                          {block.label}
                        </div>
                        <div
                          className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-black text-green-300 mb-1"
                          style={{
                            textShadow: "0 0 15px rgba(74,222,128,0.35)",
                          }}
                        >
                          {block.value}
                        </div>
                        <div className="font-mono text-xs text-green-800 leading-relaxed">
                          {block.sub}
                        </div>
                      </div>
                    ),
                )}
              </div>
            )}

            {/* ── USER SCORE ── */}
            {/* {showScore && (
              <div
                className="border-2 border-green-400/35 bg-green-950/20 p-5 sm:p-6 md:p-8 text-center mb-8 sm:mb-10 md:mb-12"
                style={{
                  animation: "credFadeUp 0.5s ease-out",
                  boxShadow:
                    "0 0 60px rgba(74,222,128,0.08), inset 0 0 30px rgba(74,222,128,0.04)",
                }}
              >
                <div className="font-mono text-xs sm:text-sm tracking-[0.3em] text-green-600 mb-3 sm:mb-4">
                  YOUR FINAL SCORE
                </div>
                <div
                  className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-green-400 mb-2 sm:mb-3 tabular-nums"
                  style={{ textShadow: "0 0 40px rgba(74,222,128,0.8)" }}
                >
                  {userScore.toLocaleString()}
                </div>
                {userRank && (
                  <div className="font-mono text-sm sm:text-base text-green-600 mb-1">
                    RANK #{userRank} GLOBALLY
                  </div>
                )}
                <div className="font-mono text-xs sm:text-sm text-green-800 tracking-widest">
                  OPERATION HUNT — COMPLETE
                </div>
              </div>
            )}

            {/* ── DEBRIEF TEXT ── */}
            {phase === "debrief" && (
              <div>
                <div className="flex items-center gap-3 sm:gap-4 mb-6 sm:mb-8">
                  <div className="flex-1 h-px bg-green-900/50" />
                  <span className="font-mono text-xs tracking-[0.2em] text-green-800 flex-shrink-0 whitespace-nowrap">
                    MISSION DEBRIEF
                  </span>
                  <div className="flex-1 h-px bg-green-900/50" />
                </div>

                <div className="space-y-3 sm:space-y-4 mb-8 sm:mb-10 md:mb-12">
                  {visibleLines.map((line, i) => (
                    <p
                      key={i}
                      className={`font-mono leading-relaxed ${
                        line === ""
                          ? "h-3 sm:h-4"
                          : line.startsWith('"')
                            ? "text-green-300 text-base sm:text-lg md:text-xl italic"
                            : line.startsWith("—")
                              ? "text-green-600 text-sm sm:text-base italic"
                              : "text-green-200/65 text-sm sm:text-base md:text-base"
                      }`}
                      style={{ animation: "credFadeUp 0.5s ease-out" }}
                    >
                      {line}
                    </p>
                  ))}
                </div>

                {/* ── Back to Dashboard ── */}
                {showButton && (
                  <div
                    className="text-center pb-8 sm:pb-10"
                    style={{ animation: "credFadeUp 0.6s ease-out" }}
                  >
                    <button
                      onClick={() => router.push("/dashboard")}
                      className="font-mono font-bold text-xs sm:text-sm tracking-[0.2em] px-8 sm:px-12 md:px-16 lg:px-20 py-3 sm:py-4 border-2 border-green-400/55 text-green-400 transition-all duration-300 w-full sm:w-auto"
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background =
                          "rgba(74,222,128,0.08)";
                        e.currentTarget.style.boxShadow =
                          "0 0 40px rgba(74,222,128,0.22)";
                        e.currentTarget.style.borderColor =
                          "rgba(74,222,128,0.85)";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background = "transparent";
                        e.currentTarget.style.boxShadow = "none";
                        e.currentTarget.style.borderColor =
                          "rgba(74,222,128,0.55)";
                      }}
                    >
                      ← RETURN TO DASHBOARD
                    </button>
                    <p className="font-mono text-xs text-green-900 mt-4 tracking-widest">
                      ALL OPERATIONS COMPLETE. MISSION ARCHIVE SEALED.
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes credFadeUp {
          from {
            opacity: 0;
            transform: translateY(18px);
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
