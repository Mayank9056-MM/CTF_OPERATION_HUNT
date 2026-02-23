'use client';

import React, { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';

export default function MissionBriefing({ onComplete, userFirstName = 'Agent' }) {
  const [stage, setStage] = useState(0);
  const [bootText, setBootText] = useState([]);
  const [briefingText, setBriefingText] = useState('');
  const [phaseText, setPhaseText] = useState('');
  const [showFinalReveal, setShowFinalReveal] = useState(false);
  const [scanlinePosition, setScanlinePosition] = useState(0);

  // Boot sequence messages
  const bootSequence = [
    'SECURE NETWORK INITIALIZING...',
    'MILITARY ENCRYPTION PROTOCOL ENGAGED...',
    'VERIFYING CLEARANCE...',
    'CLEARANCE LEVEL: ALPHA',
    'ACCESS GRANTED.',
  ];

  // Mission briefing text
  const missionBrief = `Agent ${userFirstName}...

At 0400 hours, global surveillance detected abnormal encrypted traffic across multiple nodes.

Intelligence suggests hostile actors are transmitting classified payloads.

Your objective is clear.

Penetrate the network. Decrypt the layers. Neutralize the threat.`;

  // Phase information
  const phaseInfo = `MISSION PHASE: RECONNAISSANCE
PRIMARY TARGET: SECTION A
STATUS: ACTIVE`;

  // Scanline effect
  useEffect(() => {
    const interval = setInterval(() => {
      setScanlinePosition(prev => prev >= 100 ? 0 : prev + 1);
    }, 30);
    return () => clearInterval(interval);
  }, []);

  // Stage 1: Boot sequence (instant appearance, one by one)
  useEffect(() => {
    if (stage === 0) {
      let currentIndex = 0;
      const bootInterval = setInterval(() => {
        if (currentIndex < bootSequence.length) {
          setBootText(prev => [...prev, bootSequence[currentIndex]]);
          currentIndex++;
        } else {
          clearInterval(bootInterval);
          setTimeout(() => setStage(1), 800);
        }
      }, 300);
      return () => clearInterval(bootInterval);
    }
  }, [stage]);

  // Stage 2: Typewriter effect for mission brief
  useEffect(() => {
    if (stage === 1) {
      let currentIndex = 0;
      const typeInterval = setInterval(() => {
        if (currentIndex < missionBrief.length) {
          setBriefingText(missionBrief.slice(0, currentIndex + 1));
          currentIndex++;
        } else {
          clearInterval(typeInterval);
          setTimeout(() => setStage(2), 500);
        }
      }, 30); // 30ms per character for smooth typing
      return () => clearInterval(typeInterval);
    }
  }, [stage]);

  // Stage 3: Phase info (instant)
  useEffect(() => {
    if (stage === 2) {
      setPhaseText(phaseInfo);
      setTimeout(() => setStage(3), 1500);
    }
  }, [stage]);

  // Stage 4: Final reveal
  useEffect(() => {
    if (stage === 3) {
      setShowFinalReveal(true);
      setTimeout(() => {
        onComplete?.();
      }, 2000);
    }
  }, [stage, onComplete]);

  return (
    <div className="fixed inset-0 z-[100] bg-black flex items-center justify-center overflow-hidden">
      {/* Scanline effect */}
      <div
        className="fixed inset-0 pointer-events-none opacity-10"
        style={{
          background: `linear-gradient(to bottom, transparent ${scanlinePosition}%, rgba(34, 197, 94, 0.5) ${scanlinePosition}%, rgba(34, 197, 94, 0.5) ${scanlinePosition + 1}%, transparent ${scanlinePosition + 1}%)`,
        }}
      />

      {/* Grid background */}
      <div className="fixed inset-0 opacity-[0.05]">
        <div
          className="w-full h-full"
          style={{
            backgroundImage: `
              linear-gradient(rgba(34, 197, 94, 0.5) 1px, transparent 1px),
              linear-gradient(90deg, rgba(34, 197, 94, 0.5) 1px, transparent 1px)
            `,
            backgroundSize: '30px 30px',
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-4xl px-6">
        {/* Boot Sequence */}
        {stage === 0 && (
          <div className="space-y-2">
            {bootText.map((text, idx) => (
              <div
                key={idx}
                className={`text-green-400 font-mono text-sm md:text-base ${
                  idx === bootText.length - 1 ? 'text-green-300 font-bold' : ''
                }`}
                style={{
                  animation: 'fadeIn 0.2s ease-in',
                }}
              >
                {'>'} {text}
              </div>
            ))}
          </div>
        )}

        {/* Mission Brief */}
        {stage >= 1 && (
          <Card className="border-2 border-green-500/40 bg-black/90 backdrop-blur-sm p-8 md:p-12 mb-6">
            <div className="space-y-6">
              {/* Header */}
              <div className="border-b border-green-500/30 pb-4 mb-6">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse" />
                  <span className="text-green-500 text-xs font-bold tracking-widest">
                    CLASSIFIED // EYES ONLY
                  </span>
                </div>
                <h1 className="text-2xl md:text-3xl font-bold text-green-400">
                  MISSION BRIEFING
                </h1>
              </div>

              {/* Briefing Text */}
              <div className="text-green-300 font-mono text-sm md:text-base leading-relaxed whitespace-pre-wrap">
                {briefingText}
                <span className="inline-block w-2 h-4 bg-green-400 ml-1 animate-pulse" />
              </div>
            </div>
          </Card>
        )}

        {/* Phase Information */}
        {stage >= 2 && (
          <Card className="border-2 border-orange-500/40 bg-black/90 backdrop-blur-sm p-6 mb-6">
            <div className="space-y-3 text-orange-400 font-mono text-sm md:text-base font-bold whitespace-pre-line">
              {phaseText.split('\n').map((line, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-2"
                  style={{
                    animation: `slideInLeft 0.3s ease-out ${idx * 0.1}s backwards`,
                  }}
                >
                  <span className="text-orange-500">▸</span>
                  {line}
                </div>
              ))}
            </div>
          </Card>
        )}

        {/* Final Reveal */}
        {showFinalReveal && (
          <div className="text-center">
            <div
              className="text-6xl md:text-8xl font-bold mb-4"
              style={{
                animation: 'scaleIn 0.5s ease-out, glowPulse 1s ease-in-out infinite',
              }}
            >
              <span className="text-green-400">MISSION</span>{' '}
              <span className="text-orange-400">START</span>
            </div>
            <div className="text-green-500 text-sm animate-pulse">
              Initializing interface...
            </div>
          </div>
        )}
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes slideInLeft {
          from {
            opacity: 0;
            transform: translateX(-20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes scaleIn {
          from {
            opacity: 0;
            transform: scale(0.8);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        @keyframes glowPulse {
          0%,
          100% {
            text-shadow: 0 0 20px rgba(34, 197, 94, 0.5),
              0 0 40px rgba(34, 197, 94, 0.3);
          }
          50% {
            text-shadow: 0 0 30px rgba(34, 197, 94, 0.8),
              0 0 60px rgba(34, 197, 94, 0.5);
          }
        }
      `}</style>
    </div>
  );
}