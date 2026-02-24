'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';

const CREDIT_BLOCKS = [
  {
    label: 'OPERATION',
    value: 'NEPTUNE SPEAR',
    sub: 'May 2, 2011 — 01:00 PKT',
  },
  {
    label: 'TARGET ELIMINATED',
    value: 'CONFIRMED',
    sub: 'Abbottabad, Khyber Pakhtunkhwa, Pakistan',
  },
  {
    label: 'OPERATION DURATION',
    value: '38 MINUTES',
    sub: 'From ingress to exfil',
  },
  {
    label: 'YEARS OF PURSUIT',
    value: '9 YEARS, 236 DAYS',
    sub: 'Since September 11, 2001',
  },
];

const FINAL_TEXT = [
  'Osama bin Laden was killed on May 2, 2011.',
  'His body was buried at sea from the USS Carl Vinson.',
  'The operation involved 79 commandos from SEAL Team Six.',
  'Not a single American life was lost.',
  '',
  '"Justice has been done."',
  '— President Barack Obama, May 2, 2011',
];

export default function EndingCredits({ userScore = 0, userRank = null }) {
  const router = useRouter();
  const [phase, setPhase] = useState('black'); // black | fade | stats | credits | final | dashboard
  const [visibleStats, setVisibleStats] = useState([]);
  const [visibleLines, setVisibleLines] = useState([]);
  const [showScore, setShowScore] = useState(false);
  const [showButton, setShowButton] = useState(false);
  const canvasRef = useRef(null);
  const animFrameRef = useRef(null);

  // CRT noise
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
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

  // Phase sequence
  useEffect(() => {
    const seq = [
      [800, () => setPhase('fade')],
      [1600, () => setPhase('stats')],
    ];
    seq.forEach(([delay, fn]) => {
      const t = setTimeout(fn, delay);
      return () => clearTimeout(t);
    });
  }, []);

  // Stats reveal
  useEffect(() => {
    if (phase !== 'stats') return;
    CREDIT_BLOCKS.forEach((_, i) => {
      setTimeout(() => {
        setVisibleStats(p => [...p, i]);
        if (i === CREDIT_BLOCKS.length - 1) {
          setTimeout(() => {
            setShowScore(true);
            setTimeout(() => setPhase('credits'), 2000);
          }, 800);
        }
      }, i * 700);
    });
  }, [phase]);

  // Credits / final text
  useEffect(() => {
    if (phase !== 'credits') return;
    FINAL_TEXT.forEach((line, i) => {
      setTimeout(() => {
        setVisibleLines(p => [...p, line]);
        if (i === FINAL_TEXT.length - 1) {
          setTimeout(() => setShowButton(true), 1200);
        }
      }, i * 600);
    });
  }, [phase]);

  return (
    <div className="fixed inset-0 z-[200] bg-black flex items-center justify-center overflow-y-auto">
      {/* Noise */}
      <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none" style={{ opacity: 0.05, mixBlendMode: 'screen', zIndex: 0 }} />
      {/* Scanlines */}
      <div className="fixed inset-0 pointer-events-none" style={{ background: 'repeating-linear-gradient(0deg,transparent,transparent 2px,rgba(0,0,0,0.12) 2px,rgba(0,0,0,0.12) 4px)', zIndex: 1 }} />
      {/* Vignette */}
      <div className="fixed inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse at center, transparent 50%, rgba(0,0,0,0.8) 100%)', zIndex: 2 }} />

      <div className="relative z-10 w-full max-w-2xl mx-auto px-4 sm:px-6 py-10 min-h-screen flex flex-col justify-center">

        {/* Initial flash / fade */}
        {phase === 'black' && <div />}

        {/* Stats phase */}
        {(phase === 'stats' || phase === 'credits') && (
          <div>
            {/* Top */}
            <div className="text-center mb-8 sm:mb-12" style={{ animation: 'credFadeUp 0.8s ease-out' }}>
              <div className="font-mono text-xs tracking-[0.4em] text-green-700 mb-3">OPERATION COMPLETE</div>
              <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-green-400 mb-2"
                style={{ textShadow: '0 0 40px rgba(74,222,128,0.6)' }}>
                NEPTUNE SPEAR
              </h1>
              <div className="font-mono text-xs sm:text-sm text-green-700">MAY 2, 2011 // ABBOTTABAD, PAKISTAN</div>
            </div>

            {/* Stat grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mb-8">
              {CREDIT_BLOCKS.map((block, i) => (
                visibleStats.includes(i) && (
                  <div
                    key={i}
                    className="border border-green-900/60 bg-green-950/20 p-4 sm:p-5"
                    style={{ animation: 'credFadeUp 0.5s ease-out' }}
                  >
                    <div className="font-mono text-xs text-green-700 tracking-widest mb-1">{block.label}</div>
                    <div className="text-xl sm:text-2xl font-black text-green-300" style={{ textShadow: '0 0 15px rgba(74,222,128,0.4)' }}>
                      {block.value}
                    </div>
                    <div className="font-mono text-xs text-green-800 mt-1">{block.sub}</div>
                  </div>
                )
              ))}
            </div>

            {/* User score */}
            {showScore && (
              <div
                className="border-2 border-green-400/40 bg-green-950/20 p-5 sm:p-6 text-center mb-8"
                style={{ animation: 'credFadeUp 0.5s ease-out', boxShadow: '0 0 40px rgba(74,222,128,0.1)' }}
              >
                <div className="font-mono text-xs tracking-widest text-green-600 mb-2">YOUR FINAL SCORE</div>
                <div className="text-5xl sm:text-6xl font-black text-green-400 mb-1"
                  style={{ textShadow: '0 0 30px rgba(74,222,128,0.7)' }}>
                  {userScore.toLocaleString()}
                </div>
                {userRank && (
                  <div className="font-mono text-sm text-green-600">RANK #{userRank} GLOBALLY</div>
                )}
                <div className="font-mono text-xs text-green-800 mt-2">OPERATION HUNT — COMPLETE</div>
              </div>
            )}
          </div>
        )}

        {/* Credits phase */}
        {phase === 'credits' && (
          <div>
            {/* Divider */}
            <div className="flex items-center gap-3 mb-6 sm:mb-8">
              <div className="flex-1 h-px bg-green-900/60" />
              <span className="font-mono text-xs text-green-800 tracking-widest">MISSION DEBRIEF</span>
              <div className="flex-1 h-px bg-green-900/60" />
            </div>

            {/* Final text */}
            <div className="space-y-3 mb-10">
              {visibleLines.map((line, i) => (
                <p
                  key={i}
                  className={`font-mono text-sm sm:text-base leading-relaxed ${
                    line.startsWith('—') ? 'text-green-600 italic' :
                    line.startsWith('"') ? 'text-green-300 text-base sm:text-lg italic' :
                    line === '' ? 'h-2' : 'text-green-200/70'
                  }`}
                  style={{ animation: 'credFadeUp 0.5s ease-out' }}
                >
                  {line}
                </p>
              ))}
            </div>

            {/* Back to dashboard button */}
            {showButton && (
              <div className="text-center" style={{ animation: 'credFadeUp 0.6s ease-out' }}>
                <button
                  onClick={() => router.push('/dashboard')}
                  className="group font-mono font-bold text-sm tracking-widest px-8 sm:px-14 py-3 sm:py-4 border-2 border-green-400/60 text-green-400 transition-all duration-300 w-full sm:w-auto"
                  style={{ boxShadow: '0 0 0 transparent' }}
                  onMouseEnter={e => {
                    e.currentTarget.style.background = 'rgba(74,222,128,0.1)';
                    e.currentTarget.style.boxShadow = '0 0 30px rgba(74,222,128,0.25)';
                    e.currentTarget.style.borderColor = 'rgba(74,222,128,0.9)';
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.background = 'transparent';
                    e.currentTarget.style.boxShadow = '0 0 0 transparent';
                    e.currentTarget.style.borderColor = 'rgba(74,222,128,0.6)';
                  }}
                >
                  ← RETURN TO DASHBOARD
                </button>
                <p className="font-mono text-xs text-green-900 mt-4">
                  ALL OPERATIONS COMPLETE. MISSION ARCHIVE SEALED.
                </p>
              </div>
            )}
          </div>
        )}
      </div>

      <style jsx>{`
        @keyframes credFadeUp {
          from { opacity: 0; transform: translateY(16px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}