// app/api/dashboard/route.js
import { NextResponse } from "next/server";
import User from "@/models/user.models";
import { verifyTokenEdge } from "@/lib/verifyToken";
import Challenge from "@/models/challenge.models";
import Submission from "@/models/submission.models";
import connectDB from "@/lib/db";
import { getUserFromToken } from "@/lib/getUserFromToken";

export async function GET(req) {
  try {
    await connectDB();

    // Verify authentication
    const user = await getUserFromToken(req);

    if (!user) {
      return NextResponse.json(
        { success: false, message: "UnAuntenticated" },
        { status: 401 },
      );
    }

    // Get total challenges
    const totalChallenges = await Challenge.countDocuments({ isActive: true });

    // Get user's solved challenges
    const solvedChallenges = user.solvedChallenges || [];
    const solvedCount = solvedChallenges.length;

    // Get user's submissions
    const submissions = await Submission.find({ userId: user._id });
    const totalAttempts = submissions.length;
    const correctFlags = submissions.filter((s) => s.isCorrect === true).length;
    const wrongFlags = totalAttempts - correctFlags;

    // Calculate accuracy
    const accuracy =
      totalAttempts > 0 ? Math.round((correctFlags / totalAttempts) * 100) : 0;

    // Get user's rank
    const allUsers = await User.find({ score: { $gt: 0 } })
      .sort({ score: -1, updatedAt: 1 })
      .select("_id score")
      .lean();

    const rank =
      allUsers.findIndex((u) => u._id.toString() === user._id.toString()) + 1;
    const totalPlayers = allUsers.length;

    // Format last active
    const lastActive = user.lastActive
      ? new Date(user.lastActive).toLocaleDateString()
      : "Just now";

    return NextResponse.json(
      {
        success: true,
        user: {
          id: user._id,
          fullName: user.fullName,
          username: user.username,
          email: user.email,
          role: user.role,
          playerType: user.playerType,
          teamName: user.teamName,
          score: user.score,
        },
        stats: {
          score: user.score || 0,
          solvedCount,
          totalChallenges,
          rank: rank || null,
          totalPlayers,
          accuracy,
          totalAttempts,
          correctFlags,
          wrongFlags,
          lastActive,
        },
      },
      { status: 200 },
    );
  } catch (error) {
    console.log(error);
    return NextResponse.json(
      { success: false, message: "Something went wrong" },
      { status: 500 },
    );
  }
}
