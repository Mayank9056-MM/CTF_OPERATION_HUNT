'use client';

import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { CheckCircle2, Lock, Eye, FileText, HelpCircle, List } from 'lucide-react';
import ChallengeModal from './ChallengeModal';

export default function ChallengeCard({ challenge, sectionColor = 'green', showOrder = false, orderNumber = 1 }) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const getTypeIcon = (type) => {
    switch (type) {
      case 'TASK':
        return <FileText className="w-5 h-5" />;
      case 'QUESTION':
        return <HelpCircle className="w-5 h-5" />;
      default:
        return <FileText className="w-5 h-5" />;
    }
  };

  const getTypeLabel = (type) => {
    return type === 'TASK' ? 'Task' : 'Question';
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
            : `border-${sectionColor}-500/40 bg-black/80`
        } backdrop-blur-sm p-6 relative overflow-hidden group hover:border-current transition-all ${
          isLocked ? 'cursor-not-allowed opacity-60' : 'cursor-pointer'
        }`}
        onClick={() => !isLocked && setIsModalOpen(true)}
      >
        {/* Glow effect */}
        <div
          className={`absolute -inset-1 bg-gradient-to-br ${
            isSolved
              ? 'from-green-500 to-green-700'
              : `from-${sectionColor}-500 to-${sectionColor}-700`
          } opacity-0 group-hover:opacity-20 blur-xl transition-opacity`}
        />

        <div className="relative z-10">
          {/* Header */}
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center gap-3 flex-1">
              {showOrder && (
                <div className={`w-10 h-10 rounded-full border-2 border-${sectionColor}-500 bg-${sectionColor}-950/50 flex items-center justify-center flex-shrink-0`}>
                  <span className={`text-${sectionColor}-400 font-bold`}>{orderNumber}</span>
                </div>
              )}
              
              <div className={`w-10 h-10 rounded border-2 ${
                isSolved ? 'border-green-500 bg-green-950/50' : `border-${sectionColor}-500 bg-${sectionColor}-950/50`
              } flex items-center justify-center flex-shrink-0`}>
                <span className={isSolved ? 'text-green-400' : `text-${sectionColor}-400`}>
                  {getTypeIcon(challenge.type)}
                </span>
              </div>
              
              <div className="flex-1 min-w-0">
                <h3 className="text-xl font-bold text-green-400 mb-1 truncate">
                  {challenge.title}
                </h3>
                <div className="flex items-center gap-2 flex-wrap">
                  <Badge
                    variant="outline"
                    className={`text-xs ${isSolved ? 'border-green-500 text-green-500' : `border-${sectionColor}-500 text-${sectionColor}-500`}`}
                  >
                    {getTypeLabel(challenge.type)}
                  </Badge>
                  {challenge.hasSubQuestions && (
                    <Badge variant="outline" className="text-xs border-orange-500 text-orange-400">
                      <List className="w-3 h-3 mr-1" />
                      {challenge.subQuestionsCount || 0} Sub-Questions
                    </Badge>
                  )}
                </div>
              </div>
            </div>

            <div className="text-right flex-shrink-0">
              <div className="text-3xl font-bold text-orange-400">{challenge.points}</div>
              <div className="text-xs text-orange-600">POINTS</div>
            </div>
          </div>

          {/* Description Preview */}
          <p className="text-green-300/80 text-sm mb-4 line-clamp-2">
            {challenge.description}
          </p>

          {/* Indicators */}
          <div className="flex items-center gap-2 mb-4">
            {challenge.hasImage && (
              <Badge variant="outline" className="text-xs border-blue-500/50 text-blue-400">
                📷 Image
              </Badge>
            )}
            {challenge.hasPdf && (
              <Badge variant="outline" className="text-xs border-purple-500/50 text-purple-400">
                📄 PDF
              </Badge>
            )}
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between pt-4 border-t border-green-500/20">
            <div className="text-xs text-green-600">
              Section {challenge.section} • Order {challenge.sectionOrder}
            </div>

            <div className="flex items-center gap-2">
              {isLocked && (
                <div className="flex items-center gap-1 text-xs text-gray-500">
                  <Lock className="w-4 h-4" />
                  <span>Locked</span>
                </div>
              )}
              {isSolved && (
                <div className="flex items-center gap-1 text-xs text-green-400">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Solved</span>
                </div>
              )}
              {!isLocked && !isSolved && (
                <Eye className="w-4 h-4 text-green-400 opacity-0 group-hover:opacity-100 transition-opacity" />
              )}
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