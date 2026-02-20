'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Home, ArrowLeft } from 'lucide-react';

export default function GameHeader() {
  const router = useRouter();
  const [glitchText, setGlitchText] = useState('CHALLENGES');

  useEffect(() => {
    const interval = setInterval(() => {
      const chars = ['C', 'H', 'A', 'L', 'L', 'E', 'N', 'G', 'E', 'S', '@', '#', '$'];
      const glitch = Array(10).fill(0)
        .map(() => chars[Math.floor(Math.random() * chars.length)])
        .join('');
      setGlitchText(glitch);
      setTimeout(() => setGlitchText('CHALLENGES'), 100);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="mb-8">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-5xl md:text-6xl font-bold relative inline-block mb-2">
            <span className="relative z-10 text-green-400">{glitchText}</span>
            <span className="absolute inset-0 text-orange-500 opacity-60 blur-md animate-pulse">
              {glitchText}
            </span>
            <span
              className="absolute inset-0 text-red-500 opacity-40"
              style={{ transform: 'translate(-2px, 2px)' }}
            >
              {glitchText}
            </span>
          </h1>
          <p className="text-orange-400 tracking-wider">THE OSAMA BIN LADEN HUNT</p>
        </div>

        <div className="flex gap-2">
          <Button
            onClick={() => router.back()}
            variant="outline"
            className="border-green-500/50 text-green-400 hover:bg-green-500/10"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            BACK
          </Button>
          <Button
            onClick={() => router.push('/dashboard')}
            variant="outline"
            className="border-orange-500/50 text-orange-400 hover:bg-orange-500/10"
          >
            <Home className="w-4 h-4 mr-2" />
            DASHBOARD
          </Button>
        </div>
      </div>
    </div>
  );
}