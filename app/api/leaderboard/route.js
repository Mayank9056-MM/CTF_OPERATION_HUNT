// app/api/leaderboard/route.js
import { NextResponse } from 'next/server';
import User from '@/models/user.models';
import connectDB from '@/lib/db';

export async function GET(request) {
  try {
    await connectDB();

    // Fetch top users sorted by score
    const users = await User.find({ score: { $gt: 0 } })
      .sort({ score: -1, updatedAt: 1 }) // Tie-breaker: earlier solve time wins
      .limit(100)
      .select('username fullName score solvedChallenges teamName playerType')
      .lean();

    // Format leaderboard
    const leaderboard = users.map((user, index) => ({
      rank: index + 1,
      username: user.username,
      fullName: user.fullName,
      score: user.score || 0,
      solves: user.solvedChallenges?.length || 0,
      team: user.playerType === 'team' ? user.teamName : null,
    }));

    return NextResponse.json(
      {
        success: true,
        leaderboard,
      },
      { status: 200 }
    );
  } catch (error) {
    console.log(error);
    return NextResponse.json(
      { success: false, message: 'Something went wrong' },
      { status: 500 }
    );
  }
}