'use client';

import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Users, CheckCircle2, Lock, Eye } from 'lucide-react';
import ChallengeModal from './ChallengeModal';

export default function ChallengeCard({ challenge }) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'easy':
        return 'text-green-400 border-green-500';
      case 'medium':
        return 'text-yellow-400 border-yellow-500';
      case 'hard':
        return 'text-red-400 border-red-500';
      default:
        return 'text-green-400 border-green-500';
    }
  };

  const getCategoryIcon = (category) => {
    const icons = {
      'Social Media': '👤',
      'Forensics': '🔍',
      'Web': '🌐',
      'GeoINT': '🗺️',
      'Crypto': '🔐',
      'Misc': '🎯',
    };
    return icons[category] || '🎯';
  };

  const isSolved = challenge.isSolved || false;
  const isLocked = challenge.isLocked || false;

  return (
    <>
      <Card
        className={`border-2 ${
          isSolved
            ? 'border-green-500/50 bg-green-950/20'
            : isLocked
            ? 'border-gray-500/30 bg-gray-950/20'
            : 'border-orange-500/40 bg-black/80'
        } backdrop-blur-sm p-6 relative overflow-hidden group hover:border-current transition-all cursor-pointer`}
        onClick={() => !isLocked && setIsModalOpen(true)}
      >
        {/* Glow effect */}
        <div
          className={`absolute -inset-1 bg-gradient-to-br ${
            isSolved ? 'from-green-500 to-green-700' : 'from-orange-500 to-orange-700'
          } opacity-0 group-hover:opacity-20 blur-xl transition-opacity`}
        />

        <div className="relative z-10">
          {/* Header */}
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center gap-3">
              <span className="text-2xl">{getCategoryIcon(challenge.category)}</span>
              <div>
                <h3 className="text-xl font-bold text-green-400 mb-1">{challenge.title}</h3>
                <div className="flex items-center gap-2 flex-wrap">
                  <Badge variant="outline" className="text-xs border-green-500/50 text-green-500">
                    {challenge.category}
                  </Badge>
                  <Badge
                    variant="outline"
                    className={`text-xs ${getDifficultyColor(challenge.difficulty)}`}
                  >
                    {challenge.difficulty?.toUpperCase()}
                  </Badge>
                </div>
              </div>
            </div>

            <div className="text-right">
              <div className="text-3xl font-bold text-orange-400">{challenge.points}</div>
              <div className="text-xs text-orange-600">POINTS</div>
            </div>
          </div>

          {/* Description */}
          <p className="text-green-300/80 text-sm mb-4 line-clamp-2">
            {challenge.description}
          </p>

          {/* Footer */}
          <div className="flex items-center justify-between pt-4 border-t border-green-500/20">
            <div className="flex items-center gap-2 text-xs text-green-600">
              <Users className="w-3 h-3" />
              <span>{challenge.solves || 0} solves</span>
            </div>

            <div className="flex items-center gap-2">
              {isLocked && <Lock className="w-4 h-4 text-gray-500" />}
              {isSolved && <CheckCircle2 className="w-5 h-5 text-green-400" />}
              <Eye className="w-4 h-4 text-green-400 opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          </div>
        </div>
      </Card>

      {/* Challenge Modal */}
      {isModalOpen && (
        <ChallengeModal
          challenge={challenge}
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
        />
      )}
    </>
  );
}