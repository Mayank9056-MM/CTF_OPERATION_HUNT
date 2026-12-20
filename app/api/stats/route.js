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

    const user = await getUserFromToken(request);
    if (!user) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 },
      );
    }

    const [totalChallenges, submissions, allPlayers] = await Promise.all([
      Challenge.countDocuments({ isActive: true }),
      Submission.find({ userId: user._id }).select("challengeId isCorrect").lean(),
      User.find({ role: "player" })
        .sort({ score: -1, lastSolveAt: 1, updatedAt: 1 })
        .select("_id score")
        .lean(),
    ]);

    const solvedSet = new Set(
      submissions
        .filter((s) => s.isCorrect)
        .map((s) => s.challengeId.toString()),
    );
    const solvedCount = solvedSet.size;
    const totalAttempts = submissions.length;
    const correctFlags = submissions.filter((s) => s.isCorrect).length;
    const wrongFlags = totalAttempts - correctFlags;
    const accuracy =
      totalAttempts > 0 ? Math.round((correctFlags / totalAttempts) * 100) : 0;

    const rankIndex = allPlayers.findIndex(
      (u) => u._id.toString() === user._id.toString(),
    );
    const rank = rankIndex >= 0 ? rankIndex + 1 : null;
    const totalPlayers = allPlayers.length;

    const lastActive = user.lastActive
      ? new Date(user.lastActive).toLocaleDateString()
      : "Just now";

    return NextResponse.json({
      success: true,
      score: user.score || 0,
      solvedCount,
      totalChallenges,
      rank,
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
