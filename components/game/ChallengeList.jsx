'use client';

import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Lock, CheckCircle2 } from 'lucide-react';
import ChallengeCard from './ChallengeCard';

export default function ChallengeList({ challenges }) {
  const [expandedSection, setExpandedSection] = useState('A');

  // Group challenges by section
  const sectionA = challenges.filter((c) => c.section === 'A');
  const sectionB = challenges.filter((c) => c.section === 'B');
  const sectionC = challenges.filter((c) => c.section === 'C');

  // Check if sections are unlocked
  const sectionAComplete = sectionA.every((c) => c.isSolved);
  const sectionBUnlocked = sectionA.some((c) => c.isSolved) || sectionAComplete;
  const sectionBComplete = sectionB.every((c) => c.isSolved);
  const sectionCUnlocked = sectionAComplete && sectionBComplete;

  const sections = [
    {
      id: 'A',
      title: 'SECTION A',
      subtitle: 'Foundation Challenges',
      challenges: sectionA,
      unlocked: true,
      completed: sectionAComplete,
      color: 'green',
    },
    {
      id: 'B',
      title: 'SECTION B',
      subtitle: 'Advanced Challenges',
      challenges: sectionB,
      unlocked: sectionBUnlocked,
      completed: sectionBComplete,
      color: 'orange',
    },
    {
      id: 'C',
      title: 'SECTION C',
      subtitle: 'Final Sequential Challenges',
      challenges: sectionC,
      unlocked: sectionCUnlocked,
      completed: sectionC.every((c) => c.isSolved),
      color: 'red',
    },
  ];

  const getSectionProgress = (challenges) => {
    const solved = challenges.filter((c) => c.isSolved).length;
    return `${solved}/${challenges.length}`;
  };

  return (
    <div className="space-y-6">
      {sections.map((section) => (
        <Card
          key={section.id}
          className={`border-2 ${
            section.unlocked
              ? `border-${section.color}-500/40`
              : 'border-gray-500/30'
          } bg-black/60 backdrop-blur-sm overflow-hidden`}
        >
          {/* Section Header */}
          <div
            className={`p-6 border-b ${
              section.unlocked
                ? `border-${section.color}-500/30`
                : 'border-gray-500/20'
            } cursor-pointer hover:bg-white/5 transition-all`}
            onClick={() =>
              section.unlocked && setExpandedSection(expandedSection === section.id ? null : section.id)
            }
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                {!section.unlocked && <Lock className="w-6 h-6 text-gray-500" />}
                {section.completed && <CheckCircle2 className="w-6 h-6 text-green-400" />}
                <div>
                  <h3
                    className={`text-2xl font-bold ${
                      section.unlocked ? `text-${section.color}-400` : 'text-gray-500'
                    }`}
                  >
                    {section.title}
                  </h3>
                  <p
                    className={`text-sm ${
                      section.unlocked ? `text-${section.color}-600` : 'text-gray-600'
                    }`}
                  >
                    {section.subtitle}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-6">
                <div className="text-right">
                  <div
                    className={`text-3xl font-bold ${
                      section.unlocked ? `text-${section.color}-400` : 'text-gray-500'
                    }`}
                  >
                    {getSectionProgress(section.challenges)}
                  </div>
                  <div className={`text-xs ${section.unlocked ? `text-${section.color}-600` : 'text-gray-600'}`}>
                    PROGRESS
                  </div>
                </div>

                {section.id === 'C' && section.unlocked && (
                  <Badge variant="outline" className="border-red-500 text-red-400">
                    SEQUENTIAL
                  </Badge>
                )}
              </div>
            </div>

            {/* Lock Message */}
            {!section.unlocked && (
              <div className="mt-4 p-3 bg-gray-950/50 border border-gray-500/30 rounded">
                <p className="text-gray-400 text-sm">
                  🔒 {section.id === 'B'
                    ? 'Complete Section A to unlock'
                    : 'Complete Sections A and B to unlock'}
                </p>
              </div>
            )}

            {/* Section C Info */}
            {section.id === 'C' && section.unlocked && (
              <div className="mt-4 p-3 bg-red-950/20 border border-red-500/30 rounded">
                <p className="text-red-400 text-sm flex items-center gap-2">
                  <span className="text-lg">⚠️</span>
                  Sequential Mode: Challenges must be solved in order
                </p>
              </div>
            )}
          </div>

          {/* Section Content */}
          {section.unlocked && expandedSection === section.id && (
            <div className="p-6">
              {section.challenges.length === 0 ? (
                <div className="text-center py-12 text-gray-600">
                  <p>No challenges in this section</p>
                </div>
              ) : (
                <div className="grid md:grid-cols-2 gap-6">
                  {section.challenges.map((challenge, idx) => (
                    <ChallengeCard
                      key={challenge._id}
                      challenge={challenge}
                      sectionColor={section.color}
                      showOrder={section.id === 'C'}
                      orderNumber={idx + 1}
                    />
                  ))}
                </div>
              )}
            </div>
          )}
        </Card>
      ))}
    </div>
  );
}