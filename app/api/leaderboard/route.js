import connectDB from "@/lib/db";
import { NextResponse } from "next/server";
import User from "@/models/user.models";
import { getUserFromToken } from "@/lib/getUserFromToken";
import { getEventStatus } from "@/lib/getEventStatus";

export async function GET(req) {
  try {
    await connectDB();

    const status = await getEventStatus();
    if (status !== "LIVE") {
      return NextResponse.json(
        { success: false, message: "Event not live" },
        { status: 403 },
      );
    }

    const currentUser = await getUserFromToken(req);
    if (!currentUser) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 },
      );
    }

    const users = await User.find({ role: "player" })
      .select(
        "username score solvedChallenges playerType teamName lastSolveAt updatedAt",
      )
      .sort({ score: -1, lastSolveAt: 1, updatedAt: 1 })
      .lean();

    const leaderboard = users.map((u, index) => {
      const solveCount = Array.isArray(u.solvedChallenges)
        ? u.solvedChallenges.length
        : 0;
      return {
        rank: index + 1,
        username: u.username,
        score: u.score || 0,
        solved: solveCount,
        solves: solveCount,
        playerType: u.playerType || "single",
        team: u.playerType === "team" && u.teamName ? u.teamName : null,
      };
    });

    return NextResponse.json({
      success: true,
      leaderboard,
    });
  } catch (error) {
    console.error("Leaderboard error:", error);
    return NextResponse.json(
      { success: false, message: "Server error" },
      { status: 500 },
    );
  }
}
