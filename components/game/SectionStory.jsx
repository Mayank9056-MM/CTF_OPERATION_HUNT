'use client';

import React, { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const SECTION_STORIES = {
  A: {
    title: 'PHASE I: THE ATTACK',
    subtitle: 'September 11, 2001',
    story: [
      'The investigation begins with the incident that started the largest manhunt in history.',
      'Before identifying the suspects, you must confirm the event that triggered the global response.',
      'Every detail matters. Every piece of evidence counts.',
      'Your mission: Reconstruct the attack using open-source intelligence.',
    ],
    color: 'green',
  },
  B: {
    title: 'PHASE II: THE HUNT',
    subtitle: 'The Trail Goes Cold',
    story: [
      'The target has vanished into the mountains.',
      'No phone calls. No internet. No banking trail.',
      'Coalition forces scour remote regions. Intelligence agencies monitor every channel.',
      'But one man understands: If you leave data, you leave a trail.',
      'Your mission: Track the digital breadcrumbs.',
    ],
    color: 'orange',
  },
  C: {
    title: 'FINAL MISSION: THE COMPOUND',
    subtitle: 'May 2, 2011',
    story: [
      'For nearly a decade, the world searched for a ghost.',
      'Then, a single courier made one mistake.',
      'Surveillance teams tracked him to a mysterious compound.',
      'No internet. No phone lines. Burns its own trash.',
      'Your mission: Verify the location. Confirm the identity. Complete the operation.',
    ],
    color: 'red',
  },
};

export default function SectionStory({ section, onContinue }) {
  const [displayedLines, setDisplayedLines] = useState([]);
  const [currentLineIndex, setCurrentLineIndex] = useState(0);
  const [showContinue, setShowContinue] = useState(false);
  const [scanlinePosition, setScanlinePosition] = useState(0);

  const storyData = SECTION_STORIES[section];

  // Scanline effect
  useEffect(() => {
    const interval = setInterval(() => {
      setScanlinePosition(prev => prev >= 100 ? 0 : prev + 1);
    }, 30);
    return () => clearInterval(interval);
  }, []);

  // Type out story lines
  useEffect(() => {
    if (currentLineIndex < storyData.story.length) {
      const timer = setTimeout(() => {
        setDisplayedLines(prev => [...prev, storyData.story[currentLineIndex]]);
        setCurrentLineIndex(prev => prev + 1);
      }, 800);
      return () => clearTimeout(timer);
    } else {
      // All lines shown, show continue button after delay
      const timer = setTimeout(() => {
        setShowContinue(true);
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [currentLineIndex, storyData.story]);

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
        <Card className={`border-2 ${
          storyData.color === 'green' ? 'border-green-500/40' :
          storyData.color === 'orange' ? 'border-orange-500/40' :
          'border-red-500/40'
        } bg-black/90 backdrop-blur-sm p-8 md:p-12`}>
          {/* Header */}
          <div className="border-b border-green-500/30 pb-6 mb-8">
            <div className="flex items-center gap-3 mb-3">
              <div className={`w-3 h-3 rounded-full ${
                storyData.color === 'green' ? 'bg-green-500' :
                storyData.color === 'orange' ? 'bg-orange-500' :
                'bg-red-500'
              } animate-pulse`} />
              <span className={`text-xs font-bold tracking-widest ${
                storyData.color === 'green' ? 'text-green-500' :
                storyData.color === 'orange' ? 'text-orange-500' :
                'text-red-500'
              }`}>
                OPERATION HUNT
              </span>
            </div>
            <h1 className={`text-3xl md:text-4xl font-bold mb-2 ${
              storyData.color === 'green' ? 'text-green-400' :
              storyData.color === 'orange' ? 'text-orange-400' :
              'text-red-400'
            }`}>
              {storyData.title}
            </h1>
            <p className="text-green-600 text-lg font-mono">{storyData.subtitle}</p>
          </div>

          {/* Story Lines */}
          <div className="space-y-6 mb-8 min-h-[200px]">
            {displayedLines.map((line, idx) => (
              <div
                key={idx}
                className="text-green-300 text-base md:text-lg leading-relaxed font-mono"
                style={{
                  animation: 'fadeInUp 0.5s ease-out',
                }}
              >
                {line}
              </div>
            ))}
          </div>

          {/* Continue Button */}
          {showContinue && (
            <div
              className="text-center"
              style={{
                animation: 'fadeIn 0.5s ease-out',
              }}
            >
              <Button
                onClick={onContinue}
                className={`px-8 py-6 text-lg font-bold ${
                  storyData.color === 'green' ? 'bg-green-600 hover:bg-green-700' :
                  storyData.color === 'orange' ? 'bg-orange-600 hover:bg-orange-700' :
                  'bg-red-600 hover:bg-red-700'
                } text-white`}
              >
                BEGIN INVESTIGATION →
              </Button>
            </div>
          )}
        </Card>
      </div>

      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
      `}</style>
    </div>
  );
}