'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';

const BOOT_LINES = [
  { text: 'DARKNET NODE 7-ALPHA ESTABLISHING...', delay: 0 },
  { text: 'ROUTING THROUGH CLASSIFIED RELAY...', delay: 350 },
  { text: 'TLS 1.3 HANDSHAKE COMPLETE', delay: 700 },
  { text: 'DECRYPTING PERSONNEL FILE...', delay: 1050 },
  { text: 'BIOMETRIC VERIFICATION: ████ PASS', delay: 1400 },
  { text: 'CLEARANCE LEVEL: ULTRA // COMPARTMENT: NEPTUNE', delay: 1750 },
  { text: 'ACCESS GRANTED. WELCOME, AGENT.', delay: 2100, highlight: true },
];

const TRANSMISSION_LINES = [
  { text: 'FROM: DIRECTOR, NATIONAL COUNTERTERRORISM CENTER', delay: 0 },
  { text: 'TO:   FIELD OPERATIVE [IDENTITY CLASSIFIED]', delay: 220 },
  { text: 'RE:   OPERATION HUNT — INITIAL BRIEFING', delay: 440 },
  { text: 'CLASS: TOP SECRET // SI // NOFORN // ORCON', delay: 660 },
  { text: 'DATE-TIME: 110901Z SEP 2001', delay: 880 },
];

export default function MissionBriefing({
  onComplete,
  onBack,
  userFirstName = "Agent",
}) {
  const router = useRouter();
  const [phase, setPhase] = useState('boot');
  const [visibleBootLines, setVisibleBootLines] = useState([]);
  const [visibleTransLines, setVisibleTransLines] = useState([]);
  const [typedText, setTypedText] = useState('');
  const [showCursor, setShowCursor] = useState(true);
  const [glitchActive, setGlitchActive] = useState(false);
  const [noiseOpacity, setNoiseOpacity] = useState(0.07);
  const [showEnterButton, setShowEnterButton] = useState(false);
  const canvasRef = useRef(null);
  const animFrameRef = useRef(null);
  const completedRef = useRef(false);

  const missionText = `Agent ${userFirstName}.

What you are about to see is classified at the highest level.

On the morning of September 11th, 2001, the world changed forever. Nineteen operatives executed the deadliest attack on American soil in history. Nearly three thousand lives were lost in 102 minutes.

The man behind it vanished into the mountains.

For nearly a decade, the most sophisticated intelligence apparatus ever assembled hunted a ghost across Afghanistan and Pakistan. No phone calls. No banking trail. No digital footprint.

Then — one courier made one mistake.

Your mission: reconstruct the hunt using open-source intelligence.
Every flag you capture brings us closer to the truth.

The operation begins now.`;

  // CRT canvas noise
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const drawNoise = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      const img = ctx.createImageData(canvas.width, canvas.height);
      for (let i = 0; i < img.data.length; i += 4) {
        const v = Math.random() * 255;
        img.data[i] = img.data[i + 1] = img.data[i + 2] = v;
        img.data[i + 3] = Math.random() * 18;
      }
      ctx.putImageData(img, 0, 0);
      animFrameRef.current = requestAnimationFrame(drawNoise);
    };
    drawNoise();
    return () => cancelAnimationFrame(animFrameRef.current);
  }, []);

  // Cursor blink
  useEffect(() => {
    const t = setInterval(() => setShowCursor(p => !p), 530);
    return () => clearInterval(t);
  }, []);

  // Random glitch
  useEffect(() => {
    const fire = () => {
      setGlitchActive(true);
      setTimeout(() => setGlitchActive(false), 80 + Math.random() * 100);
    };
    const t = setInterval(fire, 3500 + Math.random() * 4500);
    return () => clearInterval(t);
  }, []);

  // Boot sequence
  useEffect(() => {
    if (phase !== 'boot') return;
    const timers = BOOT_LINES.map(({ text, delay, highlight }) =>
      setTimeout(() => setVisibleBootLines(p => [...p, { text, highlight }]), delay)
    );
    timers.push(setTimeout(() => setPhase('static'), 2700));
    return () => timers.forEach(clearTimeout);
  }, [phase]);

  // Static flash
  useEffect(() => {
    if (phase !== 'static') return;
    setNoiseOpacity(0.65);
    const t = setTimeout(() => { setNoiseOpacity(0.07); setPhase('transmission'); }, 380);
    return () => clearTimeout(t);
  }, [phase]);

  // Transmission header
  useEffect(() => {
    if (phase !== 'transmission') return;
    const timers = TRANSMISSION_LINES.map(({ text, delay }) =>
      setTimeout(() => setVisibleTransLines(p => [...p, text]), delay)
    );
    timers.push(setTimeout(() => setPhase('brief'), 1600));
    return () => timers.forEach(clearTimeout);
  }, [phase]);

  // Typewriter
  useEffect(() => {
    if (phase !== 'brief') return;
    let i = 0;
    let revealTimer;
    const interval = setInterval(() => {
      if (i < missionText.length) {
        setTypedText(missionText.slice(0, i + 1));
        i++;
      } else {
        clearInterval(interval);
        revealTimer = setTimeout(() => setPhase('reveal'), 700);
      }
    }, 20);
    return () => {
      clearInterval(interval);
      if (revealTimer) clearTimeout(revealTimer);
    };
  }, [phase]); // eslint-disable-line react-hooks/exhaustive-deps

  // Reveal → show enter button after short delay (no auto-complete)
  useEffect(() => {
    if (phase !== 'reveal') return;
    const t = setTimeout(() => setShowEnterButton(true), 1200);
    return () => clearTimeout(t);
  }, [phase]);

  const handleSkip = () => {
    if (!completedRef.current) {
      completedRef.current = true;
      onComplete?.();
    }
  };

  return (
    <div className="fixed inset-0 z-[200] bg-black flex flex-col overflow-hidden select-none">
      {/* CRT noise */}
      <canvas
        ref={canvasRef}
        className="fixed inset-0 pointer-events-none"
        style={{ opacity: noiseOpacity, transition: 'opacity 0.25s', mixBlendMode: 'screen', zIndex: 0 }}
      />
      {/* Scanlines */}
      <div
        className="fixed inset-0 pointer-events-none"
        style={{ background: 'repeating-linear-gradient(0deg,transparent,transparent 2px,rgba(0,0,0,0.13) 2px,rgba(0,0,0,0.13) 4px)', zIndex: 1 }}
      />
      {/* Vignette */}
      <div
        className="fixed inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at center, transparent 45%, rgba(0,0,0,0.88) 100%)', zIndex: 2 }}
      />
      {/* Glitch */}
      {glitchActive && (
        <div
          className="fixed inset-0 pointer-events-none"
          style={{ background: 'rgba(0,255,80,0.03)', transform: `translateX(${(Math.random() - 0.5) * 6}px)`, zIndex: 3 }}
        />
      )}

      {/* ── Top Navigation Bar ── */}
      <div className="relative z-20 flex items-center justify-between px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 2xl:px-20 pt-4 sm:pt-5 md:pt-6 pb-2 flex-shrink-0 border-b border-green-900/30">
        <button
          onClick={() => (onBack ? onBack() : router.push('/dashboard'))}
          className="font-mono text-xs sm:text-sm text-green-700 hover:text-green-400 tracking-widest transition-colors duration-200 flex items-center gap-1.5 sm:gap-2 group"
        >
          <span className="transition-transform duration-200 group-hover:-translate-x-0.5">←</span>
          <span>BACK TO DASHBOARD</span>
        </button>
        <div className="flex items-center gap-3 sm:gap-4">
          <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-red-500 animate-pulse" />
          <span className="font-mono text-xs text-red-600 tracking-widest hidden sm:block">CLASSIFIED</span>
          {(phase === 'brief' || phase === 'reveal') && (
            <button
              onClick={handleSkip}
              className="font-mono text-xs text-green-800 hover:text-green-500 tracking-widest transition-colors duration-200 ml-2"
            >
              SKIP INTRO →
            </button>
          )}
        </div>
      </div>

      {/* ── Scrollable Content ── */}
      <div className="relative z-10 flex-1 overflow-y-auto">
        <div className="min-h-full flex items-center justify-center py-6 sm:py-8 md:py-10 lg:py-12">
          <div className="w-full max-w-lg sm:max-w-xl md:max-w-2xl lg:max-w-3xl xl:max-w-4xl 2xl:max-w-5xl mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12">

            {/* BOOT PHASE */}
            {(phase === 'boot' || phase === 'static') && (
              <div className="font-mono space-y-1.5 sm:space-y-2 md:space-y-2.5">
                {visibleBootLines.map((line, i) => (
                  <div
                    key={i}
                    className={`leading-relaxed ${
                      line.highlight
                        ? 'text-green-300 font-bold tracking-widest text-xs sm:text-sm md:text-base'
                        : 'text-green-600 text-xs sm:text-sm md:text-sm'
                    }`}
                    style={{ animation: 'termFadeIn 0.15s ease-out' }}
                  >
                    <span className="text-green-800/70 mr-2 sm:mr-3 tabular-nums">{String(i).padStart(2, '0')}.</span>
                    {line.text}
                  </div>
                ))}
                {phase === 'boot' && (
                  <div className="text-green-600 text-xs sm:text-sm mt-2">
                    <span className="text-green-400 mr-2">{'>'}</span>
                    <span className={`transition-opacity duration-100 ${showCursor ? 'opacity-100' : 'opacity-0'}`}>█</span>
                  </div>
                )}
              </div>
            )}

            {/* TRANSMISSION + BRIEF + REVEAL */}
            {(phase === 'transmission' || phase === 'brief' || phase === 'reveal') && (
              <div className="font-mono">
                {/* Transmission header */}
                <div className="border border-green-900/70 bg-green-950/20 p-3 sm:p-4 md:p-5 lg:p-6 mb-5 sm:mb-6 md:mb-8">
                  <div className="flex items-center gap-2 mb-2 sm:mb-3">
                    <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse flex-shrink-0" />
                    <span className="text-red-400 text-xs tracking-widest font-bold">● LIVE ENCRYPTED TRANSMISSION</span>
                  </div>
                  {visibleTransLines.map((line, i) => (
                    <div
                      key={i}
                      className="text-green-700 text-xs sm:text-xs md:text-sm leading-relaxed"
                      style={{ animation: 'termFadeIn 0.2s ease-out' }}
                    >
                      {line}
                    </div>
                  ))}
                </div>

                {/* Divider */}
                <div className="flex items-center gap-3 mb-5 sm:mb-6 md:mb-8">
                  <div className="flex-1 h-px bg-green-900/50" />
                  <span className="text-green-800 text-xs tracking-[0.2em] flex-shrink-0 whitespace-nowrap">BEGIN MESSAGE</span>
                  <div className="flex-1 h-px bg-green-900/50" />
                </div>

                {/* Typed mission text */}
                {(phase === 'brief' || phase === 'reveal') && (
                  <div className="text-green-300 text-sm sm:text-base md:text-base lg:text-lg leading-relaxed sm:leading-loose whitespace-pre-wrap mb-6 sm:mb-8">
                    {typedText}
                    {phase === 'brief' && (
                      <span
                        className={`inline-block w-2 h-4 sm:h-5 md:h-[1.2em] bg-green-400 ml-0.5 align-middle ${showCursor ? 'opacity-100' : 'opacity-0'}`}
                      />
                    )}
                  </div>
                )}

                {/* Reveal */}
                {phase === 'reveal' && (
                  <div className="mt-10 sm:mt-12 md:mt-16 text-center" style={{ animation: 'missionReveal 0.7s ease-out' }}>
                    <div
                      className="inline-block border-2 border-green-400/80 px-6 sm:px-10 md:px-14 lg:px-20 py-3 sm:py-4 md:py-5 mb-6 sm:mb-8"
                      style={{ boxShadow: '0 0 50px rgba(74,222,128,0.15), inset 0 0 20px rgba(74,222,128,0.05)' }}
                    >
                      <div
                        className="text-xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-black tracking-[0.15em] sm:tracking-[0.2em] text-green-400"
                        style={{ textShadow: '0 0 30px rgba(74,222,128,0.9), 0 0 60px rgba(74,222,128,0.5)' }}
                      >
                        OPERATION HUNT
                      </div>
                    </div>

                    {/* Enter button — appears after 1.2s */}
                    {!showEnterButton && (
                      <div className="text-green-700 text-xs sm:text-sm tracking-widest animate-pulse">
                        INITIALIZING SECURE INTERFACE...
                      </div>
                    )}
                    {showEnterButton && (
                      <div style={{ animation: 'enterBtnReveal 0.6s ease-out both' }}>
                        <button
                          onClick={handleSkip}
                          className="relative font-mono font-black text-sm sm:text-base md:text-lg tracking-[0.25em] px-10 sm:px-16 md:px-20 py-3 sm:py-4 md:py-5 border-2 border-green-400 text-green-400 transition-all duration-300 overflow-hidden group"
                          style={{ boxShadow: '0 0 30px rgba(74,222,128,0.25), inset 0 0 15px rgba(74,222,128,0.05)' }}
                          onMouseEnter={e => {
                            e.currentTarget.style.background = 'rgba(74,222,128,0.12)';
                            e.currentTarget.style.boxShadow = '0 0 60px rgba(74,222,128,0.45), inset 0 0 25px rgba(74,222,128,0.1)';
                            e.currentTarget.style.borderColor = 'rgba(74,222,128,1)';
                            e.currentTarget.style.color = '#ffffff';
                          }}
                          onMouseLeave={e => {
                            e.currentTarget.style.background = 'transparent';
                            e.currentTarget.style.boxShadow = '0 0 30px rgba(74,222,128,0.25), inset 0 0 15px rgba(74,222,128,0.05)';
                            e.currentTarget.style.borderColor = 'rgba(74,222,128,1)';
                            e.currentTarget.style.color = 'rgb(74,222,128)';
                          }}
                        >
                          {/* Animated corner accents */}
                          <span className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-green-400" />
                          <span className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-green-400" />
                          <span className="absolute bottom-0 left-0 w-2 h-2 border-b-2 border-l-2 border-green-400" />
                          <span className="absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 border-green-400" />
                          ENTER OPERATION →
                        </button>
                        <p className="font-mono text-xs text-green-800 mt-4 tracking-widest">
                          CLEARANCE VERIFIED. ALL SYSTEMS READY.
                        </p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes termFadeIn {
          from { opacity: 0; transform: translateX(-5px); }
          to   { opacity: 1; transform: translateX(0); }
        }
        @keyframes missionReveal {
          from { opacity: 0; transform: scale(0.93) translateY(14px); }
          to   { opacity: 1; transform: scale(1) translateY(0); }
        }
        @keyframes enterBtnReveal {
          from { opacity: 0; transform: translateY(16px) scale(0.97); }
          to   { opacity: 1; transform: translateY(0) scale(1); }
        }
      `}</style>
    </div>
  );
}