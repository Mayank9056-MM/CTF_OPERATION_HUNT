'use client';

import React, { useState } from 'react';

export default function CTFChallengeCyberpunk() {
  const [selectedChallenge, setSelectedChallenge] = useState<number | null>(null);

  const challenges = [
    {
      id: 1,
      title: 'Digital Footprint',
      category: 'SOCIAL_MEDIA',
      difficulty: 'EASY',
      points: 100,
      description: 'A mysterious user left traces across the internet. Find their hidden social media account and retrieve the flag.',
      hint: 'Start with username "ghost_hunter_2024"',
      solves: 234,
    },
    {
      id: 2,
      title: 'Metadata Hunt',
      category: 'FORENSICS',
      difficulty: 'MEDIUM',
      points: 150,
      description: "Analyze the provided image. The photographer's location is your key to the flag.",
      hint: 'EXIF data contains secrets',
      solves: 156,
    },
    {
      id: 3,
      title: 'Web Archives',
      category: 'WEB',
      difficulty: 'MEDIUM',
      points: 200,
      description: 'The website has been taken down, but the internet never forgets. Find what was there 6 months ago.',
      hint: 'Wayback Machine is your friend',
      solves: 89,
    },
    {
      id: 4,
      title: 'Geolocation Master',
      category: 'GEOINT',
      difficulty: 'HARD',
      points: 300,
      description: 'From this single photo, determine the exact building and floor where it was taken.',
      hint: 'Look for landmarks, shadows, and reflections',
      solves: 23,
    },
  ];

  return (
    <div className="min-h-screen bg-black text-orange-400 font-mono">
      {/* Animated grid background */}
      <div className="fixed inset-0 opacity-20">
        <div className="absolute inset-0" style={{
          backgroundImage: `
            linear-gradient(rgba(251, 146, 60, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(251, 146, 60, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px',
        }} />
      </div>

      {/* Content */}
      <div className="relative z-10">
        {/* Header */}
        <div className="border-b border-orange-500/30 bg-gradient-to-b from-orange-950/20 to-transparent">
          <div className="max-w-7xl mx-auto px-6 py-8">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-4">
                <div className="text-4xl font-bold text-orange-500">
                  ◢◤ CTF
                </div>
                <div className="h-8 w-px bg-orange-500/50" />
                <div className="text-xl text-orange-300">OSINT CHALLENGES</div>
              </div>
              <div className="flex gap-4 text-sm">
                <div className="border border-orange-500/50 bg-orange-950/30 px-4 py-2 rounded">
                  <span className="text-orange-300">RANK:</span>{' '}
                  <span className="text-orange-400 font-bold">#42</span>
                </div>
                <div className="border border-orange-500/50 bg-orange-950/30 px-4 py-2 rounded">
                  <span className="text-orange-300">SCORE:</span>{' '}
                  <span className="text-orange-400 font-bold">750</span>
                </div>
              </div>
            </div>
            
            {/* Status bar */}
            <div className="flex gap-2 text-xs text-orange-500">
              <span className="animate-pulse">●</span>
              <span>SYSTEM_ONLINE</span>
              <span className="mx-2">|</span>
              <span>4 CHALLENGES ACTIVE</span>
              <span className="mx-2">|</span>
              <span>502 PARTICIPANTS</span>
            </div>
          </div>
        </div>

        {/* Main content */}
        <div className="max-w-7xl mx-auto px-6 py-8">
          {/* Stats bar */}
          <div className="grid grid-cols-4 gap-4 mb-8">
            {['TOTAL SOLVES', 'AVG TIME', 'ACTIVE USERS', 'NEW CHALLENGES'].map((stat, idx) => (
              <div
                key={idx}
                className="bg-slate-950 border border-orange-500/30 p-4 relative overflow-hidden group hover:border-orange-500 transition-all"
              >
                <div className="absolute top-0 right-0 w-20 h-20 bg-orange-500/5 blur-xl group-hover:bg-orange-500/10 transition-all" />
                <div className="relative">
                  <div className="text-xs text-orange-500 mb-1">{stat}</div>
                  <div className="text-2xl font-bold text-orange-400">
                    {['502', '24m', '89', '2'][idx]}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Challenges */}
          <div className="space-y-4">
            {challenges.map((challenge) => (
              <div
                key={challenge.id}
                className="bg-slate-950 border border-orange-500/30 hover:border-orange-500 transition-all cursor-pointer overflow-hidden group"
                onClick={() => setSelectedChallenge(challenge.id === selectedChallenge ? null : challenge.id)}
              >
                {/* Challenge header */}
                <div className="p-6 flex items-center justify-between">
                  <div className="flex items-center gap-6">
                    <div className="text-6xl font-bold text-orange-500/20 group-hover:text-orange-500/40 transition-all">
                      {challenge.id.toString().padStart(2, '0')}
                    </div>
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-2xl font-bold text-orange-400">{challenge.title}</h3>
                        <span className="text-xs px-2 py-1 bg-orange-500/20 text-orange-300 border border-orange-500/50 rounded">
                          {challenge.category}
                        </span>
                      </div>
                      <p className="text-orange-300/70 max-w-2xl">{challenge.description}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <div className={`text-xs mb-1 ${
                        challenge.difficulty === 'EASY' ? 'text-green-400' :
                        challenge.difficulty === 'MEDIUM' ? 'text-yellow-400' :
                        'text-red-400'
                      }`}>
                        {challenge.difficulty}
                      </div>
                      <div className="text-3xl font-bold text-orange-400">{challenge.points}</div>
                      <div className="text-xs text-orange-500">POINTS</div>
                    </div>
                    <div className="text-orange-500 text-2xl group-hover:translate-x-1 transition-transform">
                      {selectedChallenge === challenge.id ? '▼' : '▶'}
                    </div>
                  </div>
                </div>

                {/* Expanded content */}
                {selectedChallenge === challenge.id && (
                  <div className="border-t border-orange-500/30 bg-orange-950/10 p-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <div className="mb-4">
                          <div className="text-xs text-orange-500 mb-2 flex items-center gap-2">
                            <span>▸</span> HINT
                          </div>
                          <div className="bg-black border border-orange-500/30 p-3 text-sm text-orange-300">
                            {challenge.hint}
                          </div>
                        </div>
                        
                        <div>
                          <div className="text-xs text-orange-500 mb-2 flex items-center gap-2">
                            <span>▸</span> STATISTICS
                          </div>
                          <div className="bg-black border border-orange-500/30 p-3 text-sm">
                            <div className="flex justify-between mb-2">
                              <span className="text-orange-300">Total Solves:</span>
                              <span className="text-orange-400 font-bold">{challenge.solves}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-orange-300">Success Rate:</span>
                              <span className="text-orange-400 font-bold">
                                {Math.round((challenge.solves / 502) * 100)}%
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div>
                        <div className="text-xs text-orange-500 mb-2 flex items-center gap-2">
                          <span>▸</span> SUBMIT FLAG
                        </div>
                        <div className="bg-black border border-orange-500/30 p-4">
                          <input
                            type="text"
                            placeholder="CTF{...}"
                            className="w-full bg-slate-950 border border-orange-500/50 text-orange-400 px-4 py-3 mb-3 focus:outline-none focus:border-orange-500 placeholder-orange-800"
                            onClick={(e) => e.stopPropagation()}
                          />
                          <button
                            className="w-full bg-orange-500 hover:bg-orange-600 text-black font-bold py-3 transition-all"
                            onClick={(e) => e.stopPropagation()}
                          >
                            ▶ EXECUTE SUBMISSION
                          </button>
                        </div>

                        {challenge.id === 2 && (
                          <div className="mt-4">
                            <div className="text-xs text-orange-500 mb-2 flex items-center gap-2">
                              <span>▸</span> DOWNLOAD FILES
                            </div>
                            <div className="bg-black border border-orange-500/30 p-3">
                              <a
                                href="#"
                                className="text-orange-400 hover:text-orange-300 text-sm underline flex items-center gap-2"
                                onClick={(e) => e.stopPropagation()}
                              >
                                <span>⬇</span> challenge_image.jpg
                              </a>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}