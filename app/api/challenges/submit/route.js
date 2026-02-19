// app/api/challenges/submit/route.js
import { NextResponse } from 'next/server';
import Challenge from '@/models/challenge.models';
import Submission from '@/models/submission.models';
import User from '@/models/user.models';
import connectDB from '@/lib/db';
import { verifyToken } from '@/lib/auth';

export async function POST(request) {
  try {
    await connectDB();

    // Verify authentication
    const token = request.headers.get('authorization')?.split(' ')[1];
    if (!token) {
      return NextResponse.json(
        { success: false, message: 'Unauthorized' },
        { status: 401 }
      );
    }

    const decoded = verifyToken(token);
    const userId = decoded.userId || decoded.id;

    const body = await request.json();
    const { challengeId, flag } = body;

    if (!challengeId || !flag) {
      return NextResponse.json(
        { success: false, message: 'Challenge ID and flag are required' },
        { status: 400 }
      );
    }

    // Find challenge
    const challenge = await Challenge.findById(challengeId);
    if (!challenge) {
      return NextResponse.json(
        { success: false, message: 'Challenge not found' },
        { status: 404 }
      );
    }

    // Check if already solved
    const existingSolution = await Submission.findOne({
      userId,
      challengeId,
      isCorrect: true,
    });

    if (existingSolution) {
      return NextResponse.json(
        { success: false, message: 'Challenge already solved' },
        { status: 400 }
      );
    }

    // Verify flag
    const isCorrect = flag.trim() === challenge.flag.trim();

    // Create submission
    const submission = await Submission.create({
      userId,
      challengeId,
      flag: flag.trim(),
      isCorrect,
      submittedAt: new Date(),
    });

    if (isCorrect) {
      // Update challenge solve count
      await Challenge.findByIdAndUpdate(challengeId, {
        $inc: { solves: 1 },
      });

      // Update user score
      await User.findByIdAndUpdate(userId, {
        $inc: { score: challenge.points },
        $push: { solvedChallenges: challengeId },
      });

      return NextResponse.json(
        {
          success: true,
          message: 'Correct flag! Points awarded.',
          points: challenge.points,
          submission,
        },
        { status: 200 }
      );
    } else {
      return NextResponse.json(
        { success: false, message: 'Incorrect flag. Try again!' },
        { status: 400 }
      );
    }
  } catch (error) {
    console.log(error);
    return NextResponse.json(
      { success: false, message: 'Something went wrong' },
      { status: 500 }
    );
  }
}