'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import {
  Shield,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  Info,
  ArrowLeft,
  Home,
  LogIn,
  BookOpen,
  Target,
  Gavel,
  Trophy,
  Clock,
} from 'lucide-react';
import { BrandLogo } from '@/components/BrandLogo';

const RULE_COLOR_CLASSES = {
  green: {
    container: 'bg-green-950/20 border-l-4 border-green-500',
    icon: 'text-green-400',
    title: 'text-green-400',
    text: 'text-green-300/80',
  },
  red: {
    container: 'bg-red-950/20 border-l-4 border-red-500',
    icon: 'text-red-400',
    title: 'text-red-400',
    text: 'text-red-300/80',
  },
  orange: {
    container: 'bg-orange-950/20 border-l-4 border-orange-500',
    icon: 'text-orange-400',
    title: 'text-orange-400',
    text: 'text-orange-300/80',
  },
};

export default function RulesPage() {
  const router = useRouter();
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [glitchText, setGlitchText] = useState('RULES');

  // Glitch effect
  useEffect(() => {
    let resetTimer;
    const interval = setInterval(() => {
      const chars = ['R', 'U', 'L', 'E', 'S', '@', '#', '$', '3', '5'];
      const glitch = Array(5).fill(0).map(() => chars[Math.floor(Math.random() * chars.length)]).join('');
      setGlitchText(glitch);
      resetTimer = setTimeout(() => setGlitchText('RULES'), 100);
    }, 3000);
    return () => {
      clearInterval(interval);
      if (resetTimer) clearTimeout(resetTimer);
    };
  }, []);

  // Mouse tracking
  const handleMouseMove = (e) => {
    setMousePos({
      x: (e.clientX / window.innerWidth - 0.5) * 20,
      y: (e.clientY / window.innerHeight - 0.5) * 20,
    });
  };

  return (
    <div
      className="min-h-screen bg-slate-950 text-green-400 font-mono overflow-hidden relative"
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
        className="fixed inset-0 pointer-events-none transition-all duration-300"
        style={{
          background: `radial-gradient(600px at ${50 + mousePos.x}% ${50 + mousePos.y}%, rgba(34, 197, 94, 0.15), transparent 80%)`,
        }}
      />

      {/* Content */}
      <div className="relative z-10 min-h-screen p-6 py-12">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            {/* Brand + Back button */}
            <div className="flex items-center justify-between gap-4 pb-4 mb-6 border-b border-green-500/20">
              <BrandLogo href="/" size="sm" showTagline={false} />
              <Button
                onClick={() => router.back()}
                variant="outline"
                size="sm"
                className="border-green-500/50 text-green-400 hover:bg-green-500/10"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                GO BACK
              </Button>
            </div>

            {/* Title */}
            <div className="text-center mb-6">
              <h1 className="text-6xl md:text-7xl font-bold relative inline-block mb-4">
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
              <p className="text-orange-400 text-lg tracking-wider">
                OSINT CTF 2026 • THE OSAMA BIN LADEN HUNT
              </p>
            </div>

            {/* Important notice */}
            <Alert className="border-orange-500/50 bg-orange-950/30 backdrop-blur-sm mb-6">
              <AlertTriangle className="h-5 w-5 text-orange-400" />
              <AlertDescription className="text-orange-300 text-base">
                <strong className="text-orange-400">Read Carefully:</strong> All participants must follow these rules.
                Violations may result in disqualification.
              </AlertDescription>
            </Alert>
          </div>

          {/* Rules Content */}
          <div className="space-y-6">
            {/* General Rules */}
            <Card className="border-2 border-green-500/40 bg-black/80 backdrop-blur-sm p-6 md:p-8">
              <h2 className="text-2xl font-bold text-green-400 mb-6 flex items-center gap-3">
                <BookOpen className="w-6 h-6" />
                GENERAL RULES
              </h2>

              <div className="space-y-4">
                {[
                  {
                    icon: CheckCircle2,
                    color: 'green',
                    title: 'Legal & Ethical',
                    text: 'All OSINT techniques must be legal and ethical. Use only publicly available information.',
                  },
                  {
                    icon: XCircle,
                    color: 'red',
                    title: 'No Hacking',
                    text: 'No hacking, no unauthorized access, no exploitation of vulnerabilities, and no illegal activities.',
                  },
                  {
                    icon: Shield,
                    color: 'green',
                    title: 'Public Information Only',
                    text: 'Only use publicly accessible sources. Do not attempt to access private accounts or restricted data.',
                  },
                  {
                    icon: Info,
                    color: 'orange',
                    title: 'No Collaboration Between Teams',
                    text: 'Each team/individual must work independently. Sharing flags or solutions is prohibited.',
                  },
                ].map((rule, idx) => {
                  const palette = RULE_COLOR_CLASSES[rule.color] || RULE_COLOR_CLASSES.green;
                  return (
                    <div
                      key={idx}
                      className={`flex items-start gap-4 p-4 rounded ${palette.container}`}
                    >
                      <rule.icon className={`w-6 h-6 flex-shrink-0 mt-1 ${palette.icon}`} />
                      <div>
                        <div className={`font-bold mb-1 ${palette.title}`}>
                          {rule.title}
                        </div>
                        <div className={`text-sm leading-relaxed ${palette.text}`}>
                          {rule.text}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </Card>

            {/* Challenge Rules */}
            <Card className="border-2 border-orange-500/40 bg-black/80 backdrop-blur-sm p-6 md:p-8">
              <h2 className="text-2xl font-bold text-orange-400 mb-6 flex items-center gap-3">
                <Target className="w-6 h-6" />
                CHALLENGE RULES
              </h2>

              <div className="space-y-4 text-green-300">
                <div className="flex items-start gap-3">
                  <span className="text-orange-400 mt-1">▸</span>
                  <div>
                    <strong className="text-green-400">Flag Format:</strong> All flags follow the format{' '}
                    <code className="text-orange-400 bg-orange-950/30 px-2 py-1 rounded">
                      CTF{'{'}...{'}'}
                    </code>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="text-orange-400 mt-1">▸</span>
                  <div>
                    <strong className="text-green-400">Case Sensitivity:</strong> Flags are case-sensitive unless
                    otherwise specified in the challenge description.
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="text-orange-400 mt-1">▸</span>
                  <div>
                    <strong className="text-green-400">Attempts:</strong> You have unlimited flag submission attempts,
                    but rate limiting applies (5 failed attempts trigger a 60-second cooldown per challenge).
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="text-orange-400 mt-1">▸</span>
                  <div>
                    <strong className="text-green-400">Multiple Solves:</strong> Once you solve a challenge,
                    you cannot submit the same challenge again.
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="text-orange-400 mt-1">▸</span>
                  <div>
                    <strong className="text-green-400">Challenge Files:</strong> Download and analyze provided files carefully.
                    They contain essential clues.
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="text-orange-400 mt-1">▸</span>
                  <div>
                    <strong className="text-green-400">Hints:</strong> Hints are available for select challenges.
                    Using a hint applies a penalty deducted from that challenge&apos;s points when solved (never below 0).
                  </div>
                </div>
              </div>
            </Card>

            {/* Scoring & Timing */}
            <Card className="border-2 border-green-500/40 bg-black/80 backdrop-blur-sm p-6 md:p-8">
              <h2 className="text-2xl font-bold text-green-400 mb-6 flex items-center gap-3">
                <Trophy className="w-6 h-6" />
                SCORING & TIMING
              </h2>

              <div className="space-y-4">
                <div className="bg-green-950/20 border border-green-500/30 p-4 rounded">
                  <h3 className="text-green-400 font-bold mb-2 flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    Event Schedule
                  </h3>
                  <div className="space-y-2 text-sm text-green-300">
                    <div className="flex justify-between">
                      <span>Start Date:</span>
                      <span className="text-green-400 font-bold">February 26, 2026</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Start Time:</span>
                      <span className="text-green-400 font-bold">9:00 AM IST</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Duration:</span>
                      <span className="text-orange-400 font-bold">3 Hours</span>
                    </div>
                    <div className="flex justify-between">
                      <span>End Time:</span>
                      <span className="text-red-400 font-bold">February 26, 2026 - 12:00 PM IST</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-3 text-green-300">
                  <div className="flex items-start gap-3">
                    <span className="text-green-400 mt-1">▸</span>
                    <div>
                      <strong className="text-green-400">Points:</strong> Each challenge has a fixed point value
                      based on difficulty (Easy: 100-200, Medium: 200-400, Hard: 400-600).
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <span className="text-green-400 mt-1">▸</span>
                    <div>
                      <strong className="text-green-400">Leaderboard:</strong> Rankings are updated in real-time
                      based on total points earned.
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <span className="text-green-400 mt-1">▸</span>
                    <div>
                      <strong className="text-green-400">Tie-Breaker:</strong> If teams have equal points,
                      the team that reached that score first wins.
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <span className="text-green-400 mt-1">▸</span>
                    <div>
                      <strong className="text-green-400">Late Submissions:</strong> No submissions will be accepted
                      after the event end time.
                    </div>
                  </div>
                </div>
              </div>
            </Card>

            {/* Prohibited Activities */}
            <Card className="border-2 border-red-500/40 bg-red-950/10 backdrop-blur-sm p-6 md:p-8">
              <h2 className="text-2xl font-bold text-red-400 mb-6 flex items-center gap-3">
                <Gavel className="w-6 h-6" />
                PROHIBITED ACTIVITIES
              </h2>

              <div className="space-y-3">
                {[
                  'Attacking or attempting to attack the CTF infrastructure',
                  'Sharing flags or solutions with other teams/individuals',
                  'Creating multiple accounts to gain unfair advantage',
                  'Using automated tools to brute-force flags',
                  'Attempting to access other participants\' accounts',
                  'Disrupting the event for other participants',
                  'Social engineering event organizers or participants',
                  'Any form of cheating or unsportsmanlike conduct',
                ].map((activity, idx) => (
                  <div key={idx} className="flex items-start gap-3 text-red-300">
                    <XCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
                    <span className="text-sm">{activity}</span>
                  </div>
                ))}
              </div>

              <Alert className="border-red-500/50 bg-red-950/30 mt-6">
                <AlertTriangle className="h-4 w-4 text-red-400" />
                <AlertDescription className="text-red-300 text-sm">
                  <strong className="text-red-400">Warning:</strong> Violations will result in immediate
                  disqualification and may be reported to authorities if illegal.
                </AlertDescription>
              </Alert>
            </Card>

            {/* Code of Conduct */}
            <Card className="border-2 border-orange-500/40 bg-black/80 backdrop-blur-sm p-6 md:p-8">
              <h2 className="text-2xl font-bold text-orange-400 mb-4">
                CODE OF CONDUCT
              </h2>

              <div className="space-y-3 text-green-300 text-sm leading-relaxed">
                <p>
                  All participants are expected to maintain a respectful and professional environment.
                  We are committed to providing a harassment-free experience for everyone.
                </p>

                <p>
                  <strong className="text-green-400">Respectful Communication:</strong> Treat all participants,
                  organizers, and volunteers with respect. No harassment, discrimination, or abusive behavior
                  will be tolerated.
                </p>

                <p>
                  <strong className="text-green-400">Fair Play:</strong> Compete fairly and ethically.
                  Help create a positive learning environment for all skill levels.
                </p>

                <p>
                  <strong className="text-green-400">Responsible Disclosure:</strong> If you discover any
                  issues with the platform or challenges, report them to organizers immediately.
                </p>
              </div>
            </Card>

            {/* Contact & Support */}
            <Card className="border-2 border-green-500/40 bg-black/80 backdrop-blur-sm p-6 md:p-8">
              <h2 className="text-2xl font-bold text-green-400 mb-4">
                QUESTIONS OR ISSUES?
              </h2>

              <p className="text-green-300 mb-4">
                If you have any questions about the rules or encounter any technical issues:
              </p>

              <div className="space-y-3 text-green-400">
                <div className="flex items-center gap-3">
                  <span className="text-orange-400">📧</span>
                  <span>Email: <a href="mailto:ctf@hvpm.edu.in" className="text-green-400 hover:text-green-300 underline">ctf@hvpm.edu.in</a></span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-orange-400">🏛️</span>
                  <span>Organizer: H.V.P.M. College of Engineering, Amravati</span>
                </div>
              </div>
            </Card>

            {/* Acknowledgment */}
            <Card className="border-2 border-green-500/40 bg-green-950/20 backdrop-blur-sm p-6">
              <div className="flex items-start gap-4">
                <CheckCircle2 className="w-6 h-6 text-green-400 flex-shrink-0 mt-1" />
                <div className="text-green-300">
                  <p className="font-bold text-green-400 mb-2">
                    By participating in this CTF, you acknowledge that:
                  </p>
                  <ul className="space-y-1 text-sm">
                    <li>• You have read and understood all rules</li>
                    <li>• You agree to abide by all rules and regulations</li>
                    <li>• You will conduct yourself ethically and legally</li>
                    <li>• You accept the decisions of the organizers as final</li>
                  </ul>
                </div>
              </div>
            </Card>
          </div>

          {/* Bottom Navigation */}
          <div className="mt-12 flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/">
              <Button className="bg-green-500 hover:bg-green-600 text-black font-bold px-8 py-6 text-lg">
                <Home className="w-5 h-5 mr-2" />
                GO TO HOME
              </Button>
            </Link>
            <Link href="/login">
              <Button
                variant="outline"
                className="border-2 border-orange-500 text-orange-400 hover:bg-orange-500/10 font-bold px-8 py-6 text-lg"
              >
                <LogIn className="w-5 h-5 mr-2" />
                LOGIN TO PLATFORM
              </Button>
            </Link>
          </div>

          {/* Footer */}
          <div className="mt-12 text-center text-xs text-green-700 space-y-2">
            <p>H.V.P.M. College of Engineering • OSINT CTF 2026</p>
            <p>Rules are subject to updates. Check back regularly for any changes.</p>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes gridScroll {
          0% { transform: translateY(0); }
          100% { transform: translateY(40px); }
        }
      `}</style>
    </div>
  );
}