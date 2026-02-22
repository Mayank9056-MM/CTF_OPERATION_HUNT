import connectDB from "@/lib/db";
import Challenge from "@/models/challenge.models";
import Submission from "@/models/submission.models";
import { NextResponse } from "next/server";
import User from "@/models/user.models";
import { getUserFromToken } from "@/lib/getUserFromToken";
import { getEventStatus } from "@/lib/getEventStatus";

export async function GET(request) {
  try {
    await connectDB();

    const status = await getEventStatus();

    if (status !== "LIVE") {
      return NextResponse.json(
        { success: false, message: "Event not live" },
        { status: 403 },
      );
    }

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

    return NextResponse.json({
      success: true,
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
    });
  } catch (error) {
    console.error("Stats error:", error);
    return NextResponse.json(
      { success: false, message: "Server error" },
      { status: 500 },
    );
  }
}
