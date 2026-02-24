'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';

const SECTION_STORIES = {
  A: {
    title: 'PHASE I',
    codename: 'THE ATTACK',
    classification: 'TOP SECRET // SI',
    date: 'SEPTEMBER 11, 2001 — 08:46 EDT',
    location: 'NEW YORK, NY / ARLINGTON, VA / SHANKSVILLE, PA',
    color: 'green',
    accentHex: '#4ade80',
    rgbValues: '74,222,128',
    lines: [
      { type: 'stat',    label: 'AIRCRAFT HIJACKED',       value: '4'     },
      { type: 'stat',    label: 'AMERICAN LIVES LOST',     value: '2,977' },
      { type: 'stat',    label: 'OPERATIVES IDENTIFIED',   value: '19'    },
      {
        type: 'text',
        content: 'At 8:46 AM, American Airlines Flight 11 struck the North Tower of the World Trade Center. Seventeen minutes later, United 175 hit the South Tower.',
      },
      {
        type: 'text',
        content: 'Within 102 minutes, both towers had collapsed. The Pentagon was burning. A field in Shanksville, Pennsylvania held wreckage.',
      },
      {
        type: 'text',
        content: 'The world demanded answers. Intelligence agencies mobilised. One name surfaced from the chatter.',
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
    date: '2001 – 2010 — THE DECADE OF PURSUIT',
    location: 'TORA BORA, AFGHANISTAN → FATA, PAKISTAN',
    color: 'orange',
    accentHex: '#fb923c',
    rgbValues: '251,146,60',
    lines: [
      {
        type: 'text',
        content: 'The target escaped Tora Bora in December 2001. After that — nothing. No phone calls. No bank transfers. No digital footprint whatsoever.',
      },
      {
        type: 'text',
        content: 'The CIA assembled a dedicated analytic unit. Analysts pored over intercepted communications, satellite imagery, and human intelligence for years.',
      },
      {
        type: 'quote',
        source: 'CIA FIELD REPORT, 2003',
        content: '"He has gone completely dark. We believe he is communicating exclusively through physical couriers."',
      },
      {
        type: 'text',
        content: 'One courier alias kept surfacing in detainee interrogations: Abu Ahmed al-Kuwaiti. Each time his name emerged — sources went silent immediately after.',
      },
      {
        type: 'callout',
        content: "Follow the digital trail. The target left breadcrumbs he didn't know about.",
      },
    ],
    cta: 'TRACK THE TARGET',
  },
  C: {
    title: 'FINAL MISSION',
    codename: 'THE COMPOUND',
    classification: 'TOP SECRET // GAMMA // CODEWORD',
    date: 'AUGUST 2010 — ABBOTTABAD, PAKISTAN',
    location: "34°10′09″N 73°14′33″E — 800 METRES FROM PMA KAKUL",
    color: 'red',
    accentHex: '#f87171',
    rgbValues: '248,113,113',
    lines: [
      {
        type: 'text',
        content: 'In August 2010, surveillance teams finally tracked al-Kuwaiti to a large walled compound in Abbottabad — a garrison city, home to Pakistan\'s premier military academy.',
      },
      { type: 'stat', label: 'COMPOUND WALL HEIGHT',         value: '5.5M'  },
      { type: 'stat', label: 'DISTANCE FROM MILITARY ACADEMY', value: '0.8KM' },
      {
        type: 'quote',
        source: 'CIA ANALYST MEMO, SEPTEMBER 2010',
        content: '"This compound was built for security, not comfort. It burns its own trash. No internet. No phone lines. This is not normal."',
      },
      {
        type: 'text',
        content: 'President Obama received his first briefing on the compound in August 2010. By March 2011, four operation plans were on the table.',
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
  const router = useRouter();
  const [visible, setVisible] = useState([]);
  const [showCta, setShowCta] = useState(false);
  const [scanY, setScanY] = useState(0);
  const canvasRef = useRef(null);
  const animFrameRef = useRef(null);
  const continuedRef = useRef(false);

  const data = SECTION_STORIES[section];
  const totalLines = data.lines.length;
  const accent = data.accentHex;
  const rgb = data.rgbValues;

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
        img.data[i + 3] = Math.random() * 11;
      }
      ctx.putImageData(img, 0, 0);
      animFrameRef.current = requestAnimationFrame(draw);
    };
    draw();
    return () => cancelAnimationFrame(animFrameRef.current);
  }, []);

  // Moving scanline
  useEffect(() => {
    const t = setInterval(() => setScanY(p => (p >= 100 ? 0 : p + 0.7)), 18);
    return () => clearInterval(t);
  }, []);

  // Sequentially reveal lines
  useEffect(() => {
    if (visible.length >= totalLines) {
      const t = setTimeout(() => setShowCta(true), 600);
      return () => clearTimeout(t);
    }
    const delay = visible.length === 0 ? 500 : 850;
    const t = setTimeout(() => {
      setVisible(p => [...p, data.lines[p.length]]);
    }, delay);
    return () => clearTimeout(t);
  }, [visible, totalLines, data.lines]);

  const handleContinue = () => {
    if (!continuedRef.current) {
      continuedRef.current = true;
      onContinue?.();
    }
  };

  const colorTokens = {
    green:  { dotBg: 'bg-green-400',  textDim: 'text-green-600',  textBright: 'text-green-400',  borderL: 'border-green-500/40',  borderBox: 'border-green-500/30',  bgBox: 'bg-green-500/8' },
    orange: { dotBg: 'bg-orange-400', textDim: 'text-orange-600', textBright: 'text-orange-400', borderL: 'border-orange-500/40', borderBox: 'border-orange-500/30', bgBox: 'bg-orange-500/8' },
    red:    { dotBg: 'bg-red-400',    textDim: 'text-red-600',    textBright: 'text-red-400',    borderL: 'border-red-500/40',    borderBox: 'border-red-500/30',    bgBox: 'bg-red-500/8' },
  }[data.color];

  return (
    <div className="fixed inset-0 z-[150] bg-black flex flex-col overflow-hidden">
      {/* CRT canvas */}
      <canvas
        ref={canvasRef}
        className="fixed inset-0 pointer-events-none"
        style={{ opacity: 0.055, mixBlendMode: 'screen', zIndex: 0 }}
      />
      {/* Scanlines */}
      <div
        className="fixed inset-0 pointer-events-none"
        style={{ background: 'repeating-linear-gradient(0deg,transparent,transparent 2px,rgba(0,0,0,0.1) 2px,rgba(0,0,0,0.1) 4px)', zIndex: 1 }}
      />
      {/* Moving scan beam */}
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          background: `linear-gradient(to bottom, transparent ${scanY - 1}%, rgba(${rgb},0.035) ${scanY}%, transparent ${scanY + 1}%)`,
          zIndex: 2,
        }}
      />
      {/* Vignette */}
      <div
        className="fixed inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at center, transparent 50%, rgba(0,0,0,0.75) 100%)', zIndex: 3 }}
      />

      {/* ── Top Navigation Bar ── */}
      <div className="relative z-20 flex items-center justify-between px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 2xl:px-20 pt-4 sm:pt-5 md:pt-6 pb-2 flex-shrink-0 border-b border-white/5">
        <button
          onClick={() => router.push('/dashboard')}
          className="font-mono text-xs sm:text-sm text-green-700 hover:text-green-400 tracking-widest transition-colors duration-200 flex items-center gap-1.5 sm:gap-2 group"
        >
          <span className="transition-transform duration-200 group-hover:-translate-x-0.5">←</span>
          <span>BACK TO DASHBOARD</span>
        </button>
        <div className="flex items-center gap-2 sm:gap-3">
          <div className={`w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full ${colorTokens.dotBg} animate-pulse`} />
          <span className={`font-mono text-xs tracking-widest ${colorTokens.textDim} hidden sm:block`}>OPERATION HUNT</span>
        </div>
      </div>

      {/* ── Scrollable Story Content ── */}
      <div className="relative z-10 flex-1 overflow-y-auto">
        <div className="min-h-full flex items-center justify-center py-6 sm:py-8 md:py-10 lg:py-12">
          <div className="w-full max-w-lg sm:max-w-xl md:max-w-2xl lg:max-w-3xl xl:max-w-4xl 2xl:max-w-5xl mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12">

            {/* Classification badge row */}
            <div
              className="flex items-center gap-3 mb-6 sm:mb-8 md:mb-10"
              style={{ animation: 'storyFadeUp 0.5s ease-out' }}
            >
              <div className={`w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full ${colorTokens.dotBg} animate-pulse flex-shrink-0`} />
              <span className={`font-mono text-xs tracking-widest ${colorTokens.textDim}`}>{data.classification}</span>
              <div className="flex-1 h-px" style={{ background: `${accent}25` }} />
            </div>

            {/* Title block */}
            <div
              className="mb-6 sm:mb-8 md:mb-10"
              style={{ animation: 'storyFadeUp 0.5s ease-out 0.1s both' }}
            >
              <div className={`font-mono text-xs sm:text-sm tracking-[0.3em] mb-1 sm:mb-2 ${colorTokens.textDim}`}>
                {data.title}
              </div>
              <h1
                className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black tracking-tight leading-none mb-3 sm:mb-4"
                style={{ color: accent, textShadow: `0 0 50px ${accent}55` }}
              >
                {data.codename}
              </h1>
              <div className="font-mono space-y-0.5 sm:space-y-1">
                <div className={`text-xs sm:text-sm ${colorTokens.textDim}`}>{data.date}</div>
                <div className={`text-xs ${colorTokens.textDim} opacity-55`}>{data.location}</div>
              </div>
            </div>

            {/* Decorative divider */}
            <div
              className="flex items-center gap-3 mb-6 sm:mb-8 md:mb-10"
              style={{ animation: 'storyFadeUp 0.5s ease-out 0.2s both' }}
            >
              <div className="h-px flex-1" style={{ background: `linear-gradient(to right, ${accent}45, transparent)` }} />
              <span className="font-mono text-xs sm:text-sm tracking-widest flex-shrink-0" style={{ color: accent }}>◆</span>
              <div className="h-px flex-1" style={{ background: `linear-gradient(to left, ${accent}45, transparent)` }} />
            </div>

            {/* Story lines — animate in one by one */}
            <div className="space-y-4 sm:space-y-5 md:space-y-6 mb-8 sm:mb-10 md:mb-12">
              {visible.map((line, i) => (
                <div key={i} style={{ animation: 'storyFadeUp 0.55s ease-out both' }}>

                  {line.type === 'text' && (
                    <p className="font-mono text-sm sm:text-base md:text-base lg:text-lg text-green-200/75 leading-relaxed sm:leading-loose">
                      {line.content}
                    </p>
                  )}

                  {line.type === 'stat' && (
                    <div className="flex items-baseline gap-3 sm:gap-5">
                      <div
                        className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tabular-nums"
                        style={{ color: accent, textShadow: `0 0 25px ${accent}55` }}
                      >
                        {line.value}
                      </div>
                      <div className={`font-mono text-xs sm:text-xs md:text-sm tracking-widest ${colorTokens.textDim}`}>
                        {line.label}
                      </div>
                    </div>
                  )}

                  {line.type === 'quote' && (
                    <div className={`border-l-2 pl-4 sm:pl-5 md:pl-6 py-1 ${colorTokens.borderL}`}>
                      <p className="font-mono text-xs sm:text-sm md:text-base text-green-300/65 italic leading-relaxed mb-1.5 sm:mb-2">
                        {line.content}
                      </p>
                      <span className={`font-mono text-xs ${colorTokens.textDim}`}>— {line.source}</span>
                    </div>
                  )}

                  {line.type === 'callout' && (
                    <div
                      className={`border ${colorTokens.borderBox} p-3 sm:p-4 md:p-5`}
                      style={{ background: `${accent}08` }}
                    >
                      <div className="flex items-start gap-2 sm:gap-3">
                        <span className="font-mono text-xs sm:text-sm mt-0.5 flex-shrink-0" style={{ color: accent }}>▶</span>
                        <p className="font-mono text-xs sm:text-sm md:text-base" style={{ color: accent }}>
                          {line.content}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* CTA button */}
            {showCta && (
              <div style={{ animation: 'storyFadeUp 0.5s ease-out both' }}>
                <button
                  onClick={handleContinue}
                  className="font-mono font-bold text-xs sm:text-sm tracking-widest px-6 sm:px-10 md:px-14 lg:px-16 py-3 sm:py-4 border-2 transition-all duration-300 w-full sm:w-auto"
                  style={{ borderColor: accent, color: accent }}
                  onMouseEnter={e => {
                    e.currentTarget.style.background = `${accent}12`;
                    e.currentTarget.style.boxShadow = `0 0 35px ${accent}28`;
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.background = 'transparent';
                    e.currentTarget.style.boxShadow = 'none';
                  }}
                >
                  {data.cta} →
                </button>
              </div>
            )}

          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes storyFadeUp {
          from { opacity: 0; transform: translateY(14px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}