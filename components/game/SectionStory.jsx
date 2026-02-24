'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';

const SECTION_STORIES = {
  A: {
    title: 'PHASE I',
    codename: 'THE ATTACK',
    classification: 'TOP SECRET // SI',
    date: 'SEPTEMBER 11, 2001 — 08:46 EDT',
    location: 'NEW YORK, NY / ARLINGTON, VA / SHANKSVILLE, PA',
    color: 'green',
    accentHex: '#4ade80',
    lines: [
      {
        type: 'stat',
        label: 'AIRCRAFT HIJACKED',
        value: '4',
      },
      {
        type: 'stat',
        label: 'AMERICAN LIVES LOST',
        value: '2,977',
      },
      {
        type: 'stat',
        label: 'OPERATIVES IDENTIFIED',
        value: '19',
      },
      {
        type: 'text',
        content:
          'At 8:46 AM, American Airlines Flight 11 struck the North Tower of the World Trade Center.',
      },
      {
        type: 'text',
        content:
          'Within 102 minutes, both towers had collapsed. The Pentagon was burning. A field in Pennsylvania held wreckage.',
      },
      {
        type: 'text',
        content:
          'The world demanded answers. One name surfaced from the intelligence chatter.',
      },
      {
        type: 'callout',
        content: 'Your investigation begins here. Establish the facts. Verify the record.',
      },
    ],
    cta: 'BEGIN INVESTIGATION',
  },
  B: {
    title: 'PHASE II',
    codename: 'THE HUNT',
    classification: 'TOP SECRET // SI // NOFORN',
    date: '2001–2010 — THE DECADE OF PURSUIT',
    location: 'TORA BORA, AFGHANISTAN → FATA, PAKISTAN',
    color: 'orange',
    accentHex: '#fb923c',
    lines: [
      {
        type: 'text',
        content:
          'The target escaped Tora Bora in December 2001. After that — nothing. No phone calls. No bank transfers. No digital footprint.',
      },
      {
        type: 'text',
        content:
          'The CIA assembled a dedicated unit: Alec Station. Analysts pored over intercepted communications, satellite imagery, and human intelligence.',
      },
      {
        type: 'quote',
        source: 'CIA FIELD REPORT, 2003',
        content:
          '"He has gone completely dark. We believe he is communicating exclusively through physical couriers."',
      },
      {
        type: 'text',
        content:
          'One courier alias kept surfacing in interrogations: al-Kuwaiti. Detainees mentioned his name — then went silent.',
      },
      {
        type: 'callout',
        content: 'Follow the digital trail. The target left breadcrumbs he didn\'t know about.',
      },
    ],
    cta: 'TRACK THE TARGET',
  },
  C: {
    title: 'FINAL MISSION',
    codename: 'THE COMPOUND',
    classification: 'TOP SECRET // GAMMA // CODEWORD',
    date: 'AUGUST 2010 — ABBOTTABAD, PAKISTAN',
    location: '34°10\'09″N 73°14′33″E — 800M FROM PMA KAKUL',
    color: 'red',
    accentHex: '#f87171',
    lines: [
      {
        type: 'text',
        content:
          'In August 2010, surveillance teams tracked al-Kuwaiti to a compound in Abbottabad, Pakistan.',
      },
      {
        type: 'stat',
        label: 'COMPOUND WALL HEIGHT',
        value: '5.5M',
      },
      {
        type: 'stat',
        label: 'DISTANCE FROM MILITARY ACADEMY',
        value: '0.8KM',
      },
      {
        type: 'quote',
        source: 'CIA ANALYST MEMO, SEPTEMBER 2010',
        content:
          '"This compound was built for security, not comfort. It burns its own trash. No internet. No phone lines. This is not normal."',
      },
      {
        type: 'text',
        content:
          'President Obama received the briefing on February 24, 2011. By March, four operation plans were on the table.',
      },
      {
        type: 'callout',
        content: 'Verify the location. Confirm the identity. The operation ends here.',
      },
    ],
    cta: 'EXECUTE FINAL MISSION',
  },
};

export default function SectionStory({ section, onContinue }) {
  const [step, setStep] = useState(0); // 0=header, then lines one by one, last=cta
  const [visible, setVisible] = useState([]);
  const [showCta, setShowCta] = useState(false);
  const [scanY, setScanY] = useState(0);
  const canvasRef = useRef(null);
  const animFrameRef = useRef(null);
  const data = SECTION_STORIES[section];
  const totalLines = data.lines.length;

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
        img.data[i + 3] = Math.random() * 12;
      }
      ctx.putImageData(img, 0, 0);
      animFrameRef.current = requestAnimationFrame(draw);
    };
    draw();
    return () => cancelAnimationFrame(animFrameRef.current);
  }, []);

  // Scanline
  useEffect(() => {
    const t = setInterval(() => setScanY(p => (p >= 100 ? 0 : p + 0.8)), 20);
    return () => clearInterval(t);
  }, []);

  // Sequence lines
  useEffect(() => {
    if (visible.length >= totalLines) {
      setTimeout(() => setShowCta(true), 600);
      return;
    }
    const delay = visible.length === 0 ? 600 : 900;
    const t = setTimeout(() => {
      setVisible(p => [...p, data.lines[p.length]]);
    }, delay);
    return () => clearTimeout(t);
  }, [visible, totalLines, data.lines]);

  const accent = data.accentHex;
  const colorClass = {
    green: { text: 'text-green-400', border: 'border-green-500/40', dim: 'text-green-600', bg: 'bg-green-500/10' },
    orange: { text: 'text-orange-400', border: 'border-orange-500/40', dim: 'text-orange-600', bg: 'bg-orange-500/10' },
    red: { text: 'text-red-400', border: 'border-red-500/40', dim: 'text-red-600', bg: 'bg-red-500/10' },
  }[data.color];

  return (
    <div className="fixed inset-0 z-[150] bg-black flex items-start justify-center overflow-y-auto">
      {/* CRT canvas */}
      <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none" style={{ opacity: 0.06, mixBlendMode: 'screen', zIndex: 0 }} />

      {/* Scanlines */}
      <div className="fixed inset-0 pointer-events-none" style={{ background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.1) 2px, rgba(0,0,0,0.1) 4px)', zIndex: 1 }} />

      {/* Moving scan */}
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          background: `linear-gradient(to bottom, transparent ${scanY - 1}%, rgba(${data.color === 'green' ? '74,222,128' : data.color === 'orange' ? '251,146,60' : '248,113,113'},0.04) ${scanY}%, transparent ${scanY + 1}%)`,
          zIndex: 2,
        }}
      />

      {/* Vignette */}
      <div className="fixed inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse at center, transparent 55%, rgba(0,0,0,0.7) 100%)', zIndex: 3 }} />

      {/* Content */}
      <div className="relative z-10 w-full max-w-2xl mx-auto px-4 sm:px-6 py-8 sm:py-12 min-h-screen flex flex-col justify-center">

        {/* Top badge */}
        <div className="flex items-center gap-3 mb-6 sm:mb-8" style={{ animation: 'storyFadeUp 0.5s ease-out' }}>
          <div className={`w-2 h-2 rounded-full ${data.color === 'green' ? 'bg-green-400' : data.color === 'orange' ? 'bg-orange-400' : 'bg-red-400'} animate-pulse`} />
          <span className={`font-mono text-xs tracking-widest ${colorClass.dim}`}>{data.classification}</span>
          <div className="flex-1 h-px" style={{ background: `${accent}30` }} />
        </div>

        {/* Title block */}
        <div className="mb-6 sm:mb-8" style={{ animation: 'storyFadeUp 0.5s ease-out 0.1s both' }}>
          <div className={`font-mono text-xs sm:text-sm tracking-[0.3em] mb-1 ${colorClass.dim}`}>{data.title}</div>
          <h1
            className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight leading-none mb-3"
            style={{ color: accent, textShadow: `0 0 40px ${accent}60` }}
          >
            {data.codename}
          </h1>
          <div className="font-mono space-y-0.5">
            <div className={`text-xs ${colorClass.dim}`}>{data.date}</div>
            <div className={`text-xs ${colorClass.dim} opacity-60`}>{data.location}</div>
          </div>
        </div>

        {/* Divider */}
        <div className="flex items-center gap-3 mb-6 sm:mb-8" style={{ animation: 'storyFadeUp 0.5s ease-out 0.2s both' }}>
          <div className="h-px flex-1" style={{ background: `linear-gradient(to right, ${accent}50, transparent)` }} />
          <span className="font-mono text-xs tracking-widest" style={{ color: accent }}>◆</span>
          <div className="h-px flex-1" style={{ background: `linear-gradient(to left, ${accent}50, transparent)` }} />
        </div>

        {/* Story lines */}
        <div className="space-y-4 sm:space-y-5 mb-8">
          {visible.map((line, i) => (
            <div key={i} style={{ animation: 'storyFadeUp 0.5s ease-out both' }}>
              {line.type === 'text' && (
                <p className="font-mono text-sm sm:text-base text-green-200/80 leading-relaxed">
                  {line.content}
                </p>
              )}
              {line.type === 'stat' && (
                <div className="flex items-baseline gap-4">
                  <div className="text-3xl sm:text-4xl font-black" style={{ color: accent, textShadow: `0 0 20px ${accent}60` }}>
                    {line.value}
                  </div>
                  <div className={`font-mono text-xs tracking-widest ${colorClass.dim}`}>{line.label}</div>
                </div>
              )}
              {line.type === 'quote' && (
                <div className={`border-l-2 pl-4 ${colorClass.border}`}>
                  <p className="font-mono text-xs sm:text-sm text-green-300/70 italic leading-relaxed mb-1">
                    {line.content}
                  </p>
                  <span className={`font-mono text-xs ${colorClass.dim}`}>— {line.source}</span>
                </div>
              )}
              {line.type === 'callout' && (
                <div className={`border ${colorClass.border} ${colorClass.bg} p-3 sm:p-4`}>
                  <div className="flex items-start gap-3">
                    <span style={{ color: accent }} className="font-mono text-xs mt-0.5">▶</span>
                    <p className="font-mono text-xs sm:text-sm" style={{ color: accent }}>
                      {line.content}
                    </p>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* CTA */}
        {showCta && (
          <div style={{ animation: 'storyFadeUp 0.5s ease-out both' }}>
            <button
              onClick={onContinue}
              className="group relative w-full sm:w-auto font-mono font-bold text-sm tracking-widest px-8 sm:px-12 py-3 sm:py-4 border-2 transition-all duration-300 overflow-hidden"
              style={{
                borderColor: accent,
                color: accent,
              }}
              onMouseEnter={e => {
                e.currentTarget.style.background = `${accent}15`;
                e.currentTarget.style.boxShadow = `0 0 30px ${accent}30`;
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = 'transparent';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              <span className="relative z-10">{data.cta} →</span>
            </button>
          </div>
        )}
      </div>

      <style jsx>{`
        @keyframes storyFadeUp {
          from { opacity: 0; transform: translateY(12px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}