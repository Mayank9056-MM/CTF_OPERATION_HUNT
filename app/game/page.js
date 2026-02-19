'use client';

import React, { useState, useEffect } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs';
import {
  Target,
  Trophy,
  Clock,
  CheckCircle2,
  XCircle,
  Search,
  Filter,
  Download,
  Eye,
  Lock,
  Unlock,
  Zap,
  Users,
  TrendingUp,
  AlertCircle,
  Loader2,
  Flag,
  Send,
} from 'lucide-react';

// Mock API functions - replace with your actual API
const fetchChallenges = async () => {
  // Replace with: await fetch('/api/challenges').then(r => r.json())
  return [
    {
      id: 1,
      title: 'Digital Footprint',
      category: 'SOCIAL_MEDIA',
      difficulty: 'easy',
      points: 100,
      description: 'A mysterious user left traces across the internet. Find their hidden social media account.',
      hint: 'Start with username "ghost_hunter_2024"',
      solves: 234,
      isSolved: false,
      isLocked: false,
      files: [{ name: 'clue.txt', url: '/files/clue.txt' }],
    },
    {
      id: 2,
      title: 'Metadata Hunt',
      category: 'FORENSICS',
      difficulty: 'medium',
      points: 150,
      description: 'Analyze the provided image. The photographer\'s location is your key.',
      hint: 'EXIF data contains GPS coordinates',
      solves: 156,
      isSolved: true,
      isLocked: false,
      files: [{ name: 'image.jpg', url: '/files/image.jpg' }],
    },
    {
      id: 3,
      title: 'Web Archives',
      category: 'WEB',
      difficulty: 'medium',
      points: 200,
      description: 'The website has been taken down. Find what was there 6 months ago.',
      hint: 'Internet never forgets',
      solves: 89,
      isSolved: false,
      isLocked: false,
      files: [],
    },
    {
      id: 4,
      title: 'Geolocation Master',
      category: 'GEOINT',
      difficulty: 'hard',
      points: 300,
      description: 'From this single photo, determine the exact building and floor.',
      hint: 'Look for landmarks, shadows, and reflections',
      solves: 23,
      isSolved: false,
      isLocked: true,
      files: [{ name: 'photo.png', url: '/files/photo.png' }],
    },
  ];
};

const fetchLeaderboard = async () => {
  // Replace with actual API call
  return [
    { rank: 1, username: 'h4ck3r_pr0', score: 1500, solves: 15, team: 'Team Alpha' },
    { rank: 2, username: 'cyber_ninja', score: 1350, solves: 13, team: null },
    { rank: 3, username: 'osint_master', score: 1200, solves: 12, team: 'OSINT Squad' },
    { rank: 4, username: 'data_hunter', score: 950, solves: 9, team: null },
    { rank: 5, username: 'ghost_track', score: 850, solves: 8, team: 'Team Beta' },
  ];
};

const submitFlag = async ({ challengeId, flag }) => {
  // Replace with actual API call
  const response = await fetch('/api/challenges/submit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ challengeId, flag }),
  });
  
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || 'Invalid flag');
  }
  
  return response.json();
};

export default function GamePage() {
  const queryClient = useQueryClient();
  const [selectedChallenge, setSelectedChallenge] = useState(null);
  const [flagInput, setFlagInput] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [difficultyFilter, setDifficultyFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [scanlinePosition, setScanlinePosition] = useState(0);
  const [glitchText, setGlitchText] = useState('CHALLENGES');

  // Fetch challenges
  const { data: challenges = [], isLoading: loadingChallenges } = useQuery({
    queryKey: ['challenges'],
    queryFn: fetchChallenges,
  });

  // Fetch leaderboard
  const { data: leaderboard = [], isLoading: loadingLeaderboard } = useQuery({
    queryKey: ['leaderboard'],
    queryFn: fetchLeaderboard,
  });

  // Submit flag mutation
  const submitMutation = useMutation({
    mutationFn: submitFlag,
    onSuccess: () => {
      queryClient.invalidateQueries(['challenges']);
      queryClient.invalidateQueries(['leaderboard']);
      setFlagInput('');
      setSelectedChallenge(null);
    },
  });

  // Glitch effect
  useEffect(() => {
    const interval = setInterval(() => {
      const chars = ['C', 'H', 'A', 'L', 'L', 'E', 'N', 'G', 'E', 'S', '@', '#', '$', '3', '5'];
      const glitch = Array(10).fill(0).map(() => chars[Math.floor(Math.random() * chars.length)]).join('');
      setGlitchText(glitch);
      setTimeout(() => setGlitchText('CHALLENGES'), 100);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  // Scanline animation
  useEffect(() => {
    const interval = setInterval(() => {
      setScanlinePosition(prev => prev >= 100 ? 0 : prev + 0.5);
    }, 20);
    return () => clearInterval(interval);
  }, []);

  // Mouse tracking
  const handleMouseMove = (e) => {
    setMousePos({
      x: (e.clientX / window.innerWidth - 0.5) * 20,
      y: (e.clientY / window.innerHeight - 0.5) * 20,
    });
  };

  // Filter challenges
  const filteredChallenges = challenges.filter(c => {
    const matchesCategory = categoryFilter === 'all' || c.category === categoryFilter;
    const matchesDifficulty = difficultyFilter === 'all' || c.difficulty === difficultyFilter;
    const matchesSearch = c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          c.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesDifficulty && matchesSearch;
  });

  // Stats
  const totalPoints = challenges.reduce((sum, c) => sum + c.points, 0);
  const solvedCount = challenges.filter(c => c.isSolved).length;
  const earnedPoints = challenges.filter(c => c.isSolved).reduce((sum, c) => sum + c.points, 0);

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'easy': return 'text-green-400 border-green-500';
      case 'medium': return 'text-yellow-400 border-yellow-500';
      case 'hard': return 'text-red-400 border-red-500';
      default: return 'text-green-400 border-green-500';
    }
  };

  const getCategoryIcon = (category) => {
    switch (category) {
      case 'SOCIAL_MEDIA': return '👤';
      case 'FORENSICS': return '🔍';
      case 'WEB': return '🌐';
      case 'GEOINT': return '🗺️';
      default: return '🎯';
    }
  };

  return (
    <div
      className="min-h-screen bg-slate-950 text-green-400 font-mono overflow-x-hidden relative"
      onMouseMove={handleMouseMove}
    >
      {/* Background effects */}
      <div className="fixed inset-0 opacity-5 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-br from-green-500 via-transparent to-orange-500 animate-pulse" />
      </div>

      <div className="fixed inset-0 opacity-[0.03] pointer-events-none">
        <div
          className="w-full h-full"
          style={{
            backgroundImage: `
              linear-gradient(rgba(34, 197, 94, 0.4) 1px, transparent 1px),
              linear-gradient(90deg, rgba(34, 197, 94, 0.4) 1px, transparent 1px)
            `,
            backgroundSize: '40px 40px',
            animation: 'gridScroll 20s linear infinite',
          }}
        />
      </div>

      <div
        className="fixed inset-0 pointer-events-none z-50 opacity-20"
        style={{
          background: `linear-gradient(to bottom, transparent ${scanlinePosition}%, rgba(34, 197, 94, 0.3) ${scanlinePosition}%, rgba(34, 197, 94, 0.3) ${scanlinePosition + 0.5}%, transparent ${scanlinePosition + 0.5}%)`,
        }}
      />

      <div
        className="fixed inset-0 pointer-events-none transition-all duration-300"
        style={{
          background: `radial-gradient(600px at ${50 + mousePos.x}% ${50 + mousePos.y}%, rgba(34, 197, 94, 0.15), transparent 80%)`,
        }}
      />

      {/* Main content */}
      <div className="relative z-10 min-h-screen p-6">
        {/* Header */}
        <div className="max-w-7xl mx-auto mb-8">
          <div className="mb-6">
            <h1 className="text-5xl md:text-6xl font-bold relative inline-block mb-4">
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
            <p className="text-orange-400 text-lg tracking-wider">THE OSAMA BIN LADEN HUNT</p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            {[
              { label: 'SOLVED', value: `${solvedCount}/${challenges.length}`, icon: CheckCircle2, color: 'green' },
              { label: 'POINTS', value: `${earnedPoints}/${totalPoints}`, icon: Trophy, color: 'orange' },
              { label: 'RANK', value: '#42', icon: TrendingUp, color: 'green' },
              { label: 'TIME LEFT', value: '24h', icon: Clock, color: 'orange' },
            ].map((stat, idx) => (
              <Card
                key={idx}
                className={`border-2 ${stat.color === 'green' ? 'border-green-500/40' : 'border-orange-500/40'} bg-black/80 backdrop-blur-sm p-4`}
              >
                <div className="flex items-center justify-between mb-2">
                  <stat.icon className={`w-5 h-5 ${stat.color === 'green' ? 'text-green-400' : 'text-orange-400'}`} />
                  <span className={`text-2xl font-bold ${stat.color === 'green' ? 'text-green-400' : 'text-orange-400'}`}>
                    {stat.value}
                  </span>
                </div>
                <div className={`text-xs tracking-wider ${stat.color === 'green' ? 'text-green-600' : 'text-orange-600'}`}>
                  {stat.label}
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Main Layout */}
        <div className="max-w-7xl mx-auto">
          <Tabs defaultValue="challenges" className="w-full">
            <TabsList className="grid w-full grid-cols-2 bg-black/60 border-2 border-green-500/30 mb-6">
              <TabsTrigger value="challenges" className="data-[state=active]:bg-green-500/20 data-[state=active]:text-green-400">
                <Target className="w-4 h-4 mr-2" />
                CHALLENGES
              </TabsTrigger>
              <TabsTrigger value="leaderboard" className="data-[state=active]:bg-orange-500/20 data-[state=active]:text-orange-400">
                <Trophy className="w-4 h-4 mr-2" />
                LEADERBOARD
              </TabsTrigger>
            </TabsList>

            {/* Challenges Tab */}
            <TabsContent value="challenges" className="space-y-6">
              {/* Filters */}
              <Card className="border-green-500/30 bg-black/60 backdrop-blur-sm p-6">
                <div className="grid md:grid-cols-3 gap-4">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-green-600" />
                    <Input
                      placeholder="Search challenges..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10 bg-slate-950 border-green-500/50 text-green-400 placeholder-green-900"
                    />
                  </div>

                  <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                    <SelectTrigger className="bg-slate-950 border-green-500/50 text-green-400">
                      <Filter className="w-4 h-4 mr-2" />
                      <SelectValue placeholder="Category" />
                    </SelectTrigger>
                    <SelectContent className="bg-slate-950 border-green-500/50">
                      <SelectItem value="all">All Categories</SelectItem>
                      <SelectItem value="SOCIAL_MEDIA">Social Media</SelectItem>
                      <SelectItem value="FORENSICS">Forensics</SelectItem>
                      <SelectItem value="WEB">Web</SelectItem>
                      <SelectItem value="GEOINT">GeoINT</SelectItem>
                    </SelectContent>
                  </Select>

                  <Select value={difficultyFilter} onValueChange={setDifficultyFilter}>
                    <SelectTrigger className="bg-slate-950 border-green-500/50 text-green-400">
                      <Zap className="w-4 h-4 mr-2" />
                      <SelectValue placeholder="Difficulty" />
                    </SelectTrigger>
                    <SelectContent className="bg-slate-950 border-green-500/50">
                      <SelectItem value="all">All Difficulties</SelectItem>
                      <SelectItem value="easy">Easy</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="hard">Hard</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </Card>

              {/* Challenge List */}
              {loadingChallenges ? (
                <div className="flex items-center justify-center py-20">
                  <Loader2 className="w-12 h-12 text-green-400 animate-spin" />
                </div>
              ) : (
                <div className="grid md:grid-cols-2 gap-6">
                  {filteredChallenges.map((challenge) => (
                    <Card
                      key={challenge.id}
                      className={`border-2 ${
                        challenge.isSolved
                          ? 'border-green-500/50 bg-green-950/20'
                          : challenge.isLocked
                          ? 'border-gray-500/30 bg-gray-950/20'
                          : 'border-orange-500/40 bg-black/80'
                      } backdrop-blur-sm p-6 relative overflow-hidden group hover:border-current transition-all cursor-pointer`}
                      onClick={() => !challenge.isLocked && setSelectedChallenge(challenge)}
                    >
                      {/* Glow effect */}
                      <div className={`absolute -inset-1 bg-gradient-to-br ${
                        challenge.isSolved
                          ? 'from-green-500 to-green-700'
                          : 'from-orange-500 to-orange-700'
                      } opacity-0 group-hover:opacity-20 blur-xl transition-opacity`} />

                      <div className="relative z-10">
                        {/* Header */}
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex items-center gap-3">
                            <span className="text-2xl">{getCategoryIcon(challenge.category)}</span>
                            <div>
                              <h3 className="text-xl font-bold text-green-400 mb-1">
                                {challenge.title}
                              </h3>
                              <div className="flex items-center gap-2">
                                <Badge variant="outline" className="text-xs border-green-500/50 text-green-500">
                                  {challenge.category.replace('_', ' ')}
                                </Badge>
                                <Badge variant="outline" className={`text-xs ${getDifficultyColor(challenge.difficulty)}`}>
                                  {challenge.difficulty.toUpperCase()}
                                </Badge>
                              </div>
                            </div>
                          </div>

                          <div className="text-right">
                            <div className="text-3xl font-bold text-orange-400">
                              {challenge.points}
                            </div>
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
                            <span>{challenge.solves} solves</span>
                          </div>

                          <div className="flex items-center gap-2">
                            {challenge.isLocked && (
                              <Lock className="w-4 h-4 text-gray-500" />
                            )}
                            {challenge.isSolved && (
                              <CheckCircle2 className="w-5 h-5 text-green-400" />
                            )}
                            <Eye className="w-4 h-4 text-green-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                          </div>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              )}
            </TabsContent>

            {/* Leaderboard Tab */}
            <TabsContent value="leaderboard">
              <Card className="border-green-500/30 bg-black/60 backdrop-blur-sm p-6">
                <h3 className="text-2xl font-bold text-orange-400 mb-6 flex items-center gap-2">
                  <Trophy className="w-6 h-6" />
                  TOP HUNTERS
                </h3>

                {loadingLeaderboard ? (
                  <div className="flex items-center justify-center py-20">
                    <Loader2 className="w-12 h-12 text-orange-400 animate-spin" />
                  </div>
                ) : (
                  <div className="space-y-3">
                    {leaderboard.map((entry) => (
                      <div
                        key={entry.rank}
                        className={`flex items-center justify-between p-4 rounded border-2 ${
                          entry.rank === 1
                            ? 'border-yellow-500/50 bg-yellow-950/20'
                            : entry.rank === 2
                            ? 'border-gray-400/50 bg-gray-950/20'
                            : entry.rank === 3
                            ? 'border-orange-500/50 bg-orange-950/20'
                            : 'border-green-500/30 bg-green-950/10'
                        } hover:border-current transition-all`}
                      >
                        <div className="flex items-center gap-4">
                          <div className={`text-2xl font-bold w-8 ${
                            entry.rank === 1 ? 'text-yellow-400' :
                            entry.rank === 2 ? 'text-gray-400' :
                            entry.rank === 3 ? 'text-orange-400' :
                            'text-green-400'
                          }`}>
                            #{entry.rank}
                          </div>
                          <div>
                            <div className="text-green-400 font-bold">{entry.username}</div>
                            {entry.team && (
                              <div className="text-green-600 text-xs flex items-center gap-1">
                                <Users className="w-3 h-3" />
                                {entry.team}
                              </div>
                            )}
                          </div>
                        </div>

                        <div className="flex items-center gap-6">
                          <div className="text-right">
                            <div className="text-orange-400 font-bold">{entry.score}</div>
                            <div className="text-orange-600 text-xs">points</div>
                          </div>
                          <div className="text-right">
                            <div className="text-green-400 font-bold">{entry.solves}</div>
                            <div className="text-green-600 text-xs">solves</div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>

      {/* Challenge Modal */}
      {selectedChallenge && (
        <div
          className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-6"
          onClick={() => setSelectedChallenge(null)}
        >
          <Card
            className="border-2 border-green-500/50 bg-slate-950 max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-6">
              {/* Header */}
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h2 className="text-3xl font-bold text-green-400 mb-2">
                    {selectedChallenge.title}
                  </h2>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className="border-green-500/50 text-green-500">
                      {selectedChallenge.category.replace('_', ' ')}
                    </Badge>
                    <Badge variant="outline" className={getDifficultyColor(selectedChallenge.difficulty)}>
                      {selectedChallenge.difficulty.toUpperCase()}
                    </Badge>
                    <Badge variant="outline" className="border-orange-500/50 text-orange-400">
                      {selectedChallenge.points} PTS
                    </Badge>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setSelectedChallenge(null)}
                  className="text-green-400 hover:text-green-300"
                >
                  ✕
                </Button>
              </div>

              {/* Description */}
              <div className="mb-6">
                <h4 className="text-green-500 text-sm mb-2 flex items-center gap-2">
                  <Target className="w-4 h-4" />
                  CHALLENGE DESCRIPTION
                </h4>
                <p className="text-green-300 leading-relaxed bg-green-950/20 p-4 rounded border border-green-500/30">
                  {selectedChallenge.description}
                </p>
              </div>

              {/* Hint */}
              {selectedChallenge.hint && (
                <div className="mb-6">
                  <h4 className="text-orange-500 text-sm mb-2 flex items-center gap-2">
                    <Zap className="w-4 h-4" />
                    HINT
                  </h4>
                  <p className="text-orange-300 text-sm bg-orange-950/20 p-4 rounded border border-orange-500/30">
                    {selectedChallenge.hint}
                  </p>
                </div>
              )}

              {/* Files */}
              {selectedChallenge.files && selectedChallenge.files.length > 0 && (
                <div className="mb-6">
                  <h4 className="text-green-500 text-sm mb-2 flex items-center gap-2">
                    <Download className="w-4 h-4" />
                    FILES
                  </h4>
                  <div className="space-y-2">
                    {selectedChallenge.files.map((file, idx) => (
                      <a
                        key={idx}
                        href={file.url}
                        download
                        className="flex items-center justify-between p-3 bg-green-950/20 border border-green-500/30 rounded hover:border-green-500 transition-all group"
                      >
                        <span className="text-green-400 text-sm">{file.name}</span>
                        <Download className="w-4 h-4 text-green-600 group-hover:text-green-400" />
                      </a>
                    ))}
                  </div>
                </div>
              )}

              {/* Stats */}
              <div className="mb-6 p-4 bg-black/40 border border-green-500/20 rounded">
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div>
                    <div className="text-green-600 text-xs mb-1">SOLVES</div>
                    <div className="text-green-400 text-xl font-bold">{selectedChallenge.solves}</div>
                  </div>
                  <div>
                    <div className="text-orange-600 text-xs mb-1">SUCCESS RATE</div>
                    <div className="text-orange-400 text-xl font-bold">
                      {Math.round((selectedChallenge.solves / 500) * 100)}%
                    </div>
                  </div>
                </div>
              </div>

              {/* Flag Submission */}
              {selectedChallenge.isSolved ? (
                <Alert className="border-green-500/50 bg-green-950/30">
                  <CheckCircle2 className="h-4 w-4 text-green-400" />
                  <AlertDescription className="text-green-400">
                    Challenge already solved! You earned {selectedChallenge.points} points.
                  </AlertDescription>
                </Alert>
              ) : (
                <div>
                  <h4 className="text-green-500 text-sm mb-2 flex items-center gap-2">
                    <Flag className="w-4 h-4" />
                    SUBMIT FLAG
                  </h4>
                  <div className="flex gap-2">
                    <Input
                      placeholder="CTF{...}"
                      value={flagInput}
                      onChange={(e) => setFlagInput(e.target.value)}
                      disabled={submitMutation.isPending}
                      className="bg-slate-950 border-green-500/50 text-green-400 placeholder-green-900 font-mono"
                    />
                    <Button
                      onClick={() => submitMutation.mutate({
                        challengeId: selectedChallenge.id,
                        flag: flagInput,
                      })}
                      disabled={submitMutation.isPending || !flagInput}
                      className="bg-green-500 hover:bg-green-600 text-black font-bold"
                    >
                      {submitMutation.isPending ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : (
                        <Send className="w-4 h-4" />
                      )}
                    </Button>
                  </div>

                  {submitMutation.isError && (
                    <Alert variant="destructive" className="mt-3 border-red-500/50 bg-red-950/30">
                      <XCircle className="h-4 w-4" />
                      <AlertDescription className="text-red-400">
                        {submitMutation.error?.message || 'Invalid flag. Try again!'}
                      </AlertDescription>
                    </Alert>
                  )}
                </div>
              )}
            </div>
          </Card>
        </div>
      )}

      <style jsx>{`
        @keyframes gridScroll {
          0% { transform: translateY(0); }
          100% { transform: translateY(40px); }
        }
      `}</style>
    </div>
  );
}