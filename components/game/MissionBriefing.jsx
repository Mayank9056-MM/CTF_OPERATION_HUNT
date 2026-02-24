'use client';

import React, { useState, useEffect, useRef } from 'react';

const BOOT_LINES = [
  { text: 'DARKNET NODE 7-ALPHA ESTABLISHING...', delay: 0 },
  { text: 'ROUTING THROUGH CLASSIFIED RELAY...', delay: 350 },
  { text: 'TLS 1.3 HANDSHAKE COMPLETE', delay: 700 },
  { text: 'DECRYPTING PERSONNEL FILE...', delay: 1050 },
  { text: 'BIOMETRIC VERIFICATION: PASS', delay: 1400 },
  { text: 'CLEARANCE: ULTRA // COMPARTMENT: NEPTUNE', delay: 1750 },
  { text: 'ACCESS GRANTED. WELCOME, AGENT.', delay: 2100, highlight: true },
];

const TRANSMISSION_LINES = [
  { text: 'FROM: DIRECTOR, NATIONAL COUNTERTERRORISM CENTER', delay: 0 },
  { text: 'TO: FIELD OPERATIVE [CLASSIFIED]', delay: 200 },
  { text: 'CLASSIFICATION: TOP SECRET // SI // NOFORN', delay: 400 },
  { text: 'DATE-TIME: 110901Z SEP 01', delay: 600 },
];

export default function MissionBriefing({ onComplete, userFirstName = 'Agent' }) {
  const [phase, setPhase] = useState('boot'); // boot | static | transmission | brief | reveal
  const [visibleBootLines, setVisibleBootLines] = useState([]);
  const [visibleTransLines, setVisibleTransLines] = useState([]);
  const [typedText, setTypedText] = useState('');
  const [showCursor, setShowCursor] = useState(true);
  const [glitchActive, setGlitchActive] = useState(false);
  const [noiseOpacity, setNoiseOpacity] = useState(0.08);
  const canvasRef = useRef(null);
  const animFrameRef = useRef(null);

  const missionText = `Agent ${userFirstName}.

What you are about to see is classified at the highest level.

On the morning of September 11th, 2001, the world changed forever. Nineteen operatives executed the deadliest attack on American soil in history.

The man behind it vanished.

For nearly a decade, the most sophisticated intelligence apparatus ever assembled hunted a ghost across the mountains of Afghanistan and Pakistan.

One courier. One mistake. One compound.

Your mission: reconstruct the hunt using open-source intelligence.
Every flag you capture brings us closer to the truth.

The operation begins now.`;

  // CRT canvas noise
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let frame = 0;

    const drawNoise = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      const imageData = ctx.createImageData(canvas.width, canvas.height);
      const data = imageData.data;
      for (let i = 0; i < data.length; i += 4) {
        const v = Math.random() * 255;
        data[i] = data[i + 1] = data[i + 2] = v;
        data[i + 3] = Math.random() * 20;
      }
      ctx.putImageData(imageData, 0, 0);
      frame++;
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
    const glitch = () => {
      setGlitchActive(true);
      setTimeout(() => setGlitchActive(false), 120 + Math.random() * 80);
    };
    const t = setInterval(glitch, 3000 + Math.random() * 4000);
    return () => clearInterval(t);
  }, []);

  // Phase: boot
  useEffect(() => {
    if (phase !== 'boot') return;
    BOOT_LINES.forEach(({ text, delay, highlight }) => {
      setTimeout(() => {
        setVisibleBootLines(p => [...p, { text, highlight }]);
      }, delay);
    });
    setTimeout(() => setPhase('static'), 2600);
  }, [phase]);

  // Phase: static flash
  useEffect(() => {
    if (phase !== 'static') return;
    setNoiseOpacity(0.6);
    setTimeout(() => {
      setNoiseOpacity(0.08);
      setPhase('transmission');
    }, 400);
  }, [phase]);

  // Phase: transmission header
  useEffect(() => {
    if (phase !== 'transmission') return;
    TRANSMISSION_LINES.forEach(({ text, delay }) => {
      setTimeout(() => {
        setVisibleTransLines(p => [...p, text]);
      }, delay);
    });
    setTimeout(() => setPhase('brief'), 1400);
  }, [phase]);

  // Phase: typewriter
  useEffect(() => {
    if (phase !== 'brief') return;
    let i = 0;
    const interval = setInterval(() => {
      if (i < missionText.length) {
        setTypedText(missionText.slice(0, i + 1));
        i++;
      } else {
        clearInterval(interval);
        setTimeout(() => setPhase('reveal'), 800);
      }
    }, 22);
    return () => clearInterval(interval);
  }, [phase]);

  // Phase: reveal → auto complete
  useEffect(() => {
    if (phase !== 'reveal') return;
    const t = setTimeout(() => {
      onComplete?.();
    }, 3200);
    return () => clearTimeout(t);
  }, [phase, onComplete]);

  return (
    <div className="fixed inset-0 z-[200] bg-black flex items-center justify-center overflow-hidden select-none">
      {/* CRT noise canvas */}
      <canvas
        ref={canvasRef}
        className="fixed inset-0 pointer-events-none"
        style={{ opacity: noiseOpacity, transition: 'opacity 0.3s', mixBlendMode: 'screen' }}
      />

      {/* Scanlines overlay */}
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.15) 2px, rgba(0,0,0,0.15) 4px)',
          zIndex: 1,
        }}
      />

      {/* Vignette */}
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, transparent 50%, rgba(0,0,0,0.85) 100%)',
          zIndex: 2,
        }}
      />

      {/* Glitch overlay */}
      {glitchActive && (
        <div
          className="fixed inset-0 pointer-events-none"
          style={{
            background: 'rgba(0, 255, 80, 0.04)',
            transform: `translateX(${(Math.random() - 0.5) * 8}px)`,
            zIndex: 3,
          }}
        />
      )}

      {/* Main content */}
      <div className="relative z-10 w-full max-w-3xl mx-auto px-4 sm:px-8">

        {/* BOOT PHASE */}
        {(phase === 'boot' || (phase !== 'transmission' && phase !== 'brief' && phase !== 'reveal' && visibleBootLines.length > 0 && phase === 'static')) && (
          <div className="font-mono space-y-1.5">
            {visibleBootLines.map((line, i) => (
              <div
                key={i}
                className={`text-xs sm:text-sm leading-relaxed ${line.highlight ? 'text-green-300 font-bold tracking-widest' : 'text-green-600'}`}
                style={{ animation: 'termFadeIn 0.15s ease-out' }}
              >
                <span className="text-green-800 mr-2">{String(i).padStart(2, '0')}.</span>
                {line.text}
              </div>
            ))}
            {phase === 'boot' && (
              <div className="text-green-600 text-xs sm:text-sm mt-2">
                <span className="text-green-400 mr-2">{'>'}</span>
                <span className={showCursor ? 'opacity-100' : 'opacity-0'}>█</span>
              </div>
            )}
          </div>
        )}

        {/* TRANSMISSION + BRIEF PHASE */}
        {(phase === 'transmission' || phase === 'brief' || phase === 'reveal') && (
          <div className="font-mono">
            {/* Transmission header */}
            <div className="border border-green-900 bg-green-950/20 p-3 sm:p-4 mb-4 sm:mb-6">
              <div className="flex items-center gap-2 mb-2 sm:mb-3">
                <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                <span className="text-red-400 text-xs tracking-widest font-bold">● LIVE TRANSMISSION</span>
              </div>
              {visibleTransLines.map((line, i) => (
                <div key={i} className="text-green-700 text-xs leading-relaxed" style={{ animation: 'termFadeIn 0.2s ease-out' }}>
                  {line}
                </div>
              ))}
            </div>

            {/* Divider */}
            <div className="flex items-center gap-3 mb-4 sm:mb-6">
              <div className="flex-1 h-px bg-green-900" />
              <span className="text-green-800 text-xs tracking-widest">BEGIN MESSAGE</span>
              <div className="flex-1 h-px bg-green-900" />
            </div>

            {/* Mission text */}
            {(phase === 'brief' || phase === 'reveal') && (
              <div className="text-green-300 text-sm sm:text-base leading-relaxed sm:leading-loose whitespace-pre-wrap">
                {typedText}
                {phase === 'brief' && (
                  <span className={`inline-block w-2 h-4 sm:h-5 bg-green-400 ml-0.5 align-middle ${showCursor ? 'opacity-100' : 'opacity-0'}`} />
                )}
              </div>
            )}

            {/* REVEAL */}
            {phase === 'reveal' && (
              <div className="mt-8 sm:mt-12 text-center" style={{ animation: 'missionReveal 0.6s ease-out' }}>
                <div className="inline-block border-2 border-green-400 px-6 sm:px-12 py-3 sm:py-4 mb-4">
                  <div className="text-2xl sm:text-4xl md:text-5xl font-black tracking-[0.2em] text-green-400"
                    style={{ textShadow: '0 0 30px rgba(74, 222, 128, 0.8), 0 0 60px rgba(74, 222, 128, 0.4)' }}>
                    OPERATION HUNT
                  </div>
                </div>
                <div className="text-green-600 text-xs tracking-widest animate-pulse">
                  INITIALIZING SECURE INTERFACE...
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      <style jsx>{`
        @keyframes termFadeIn {
          from { opacity: 0; transform: translateX(-4px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes missionReveal {
          from { opacity: 0; transform: scale(0.95) translateY(10px); }
          to { opacity: 1; transform: scale(1) translateY(0); }
        }
      `}</style>
    </div>
  );
}