import connectDB from "@/lib/db";
import Challenge from "@/models/challenge.models";
import Submission from "@/models/submission.models";
import { NextResponse } from "next/server";
import User from "@/models/user.models";
import { getUserFromToken } from "@/lib/getUserFromToken";

export async function GET(request) {
  try {
    await connectDB();

    // Get logged-in user
    const user = await getUserFromToken(request);
    if (!user) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 },
      );
    }

    // Get total challenges
    const totalChallenges = await Challenge.countDocuments({ isActive: true });

    // Get solved challenges from user's submissions
    const solvedSubmissions = await Submission.find({
      userId: user._id,
      isCorrect: true,
    }).distinct("challengeId");

    const solvedCount = solvedSubmissions.length;

    // Get user's rank
    const allUsers = await User.find({ score: { $gt: 0 } })
      .sort({ score: -1, updatedAt: 1 })
      .select("_id score")
      .lean();

    const rank =
      allUsers.findIndex((u) => u._id.toString() === user._id.toString()) + 1;

      console.log("stats data",{
        success: true,
        score: user.score || 0,
        solvedCount,
        totalChallenges,
        rank: rank || null,
      });

    return NextResponse.json({
      success: true,
      score: user.score || 0,
      solvedCount,
      totalChallenges,
      rank: rank || null,
    });
  } catch (error) {
    console.error("Stats error:", error);
    return NextResponse.json(
      { success: false, message: "Server error" },
      { status: 500 },
    );
  }
}
