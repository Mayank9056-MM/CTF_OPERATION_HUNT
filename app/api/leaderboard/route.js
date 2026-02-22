import connectDB from "@/lib/db";
import { NextResponse } from "next/server";
import User from "@/models/user.models";
import Submission from "@/models/submission.models";
import { getUserFromToken } from "@/lib/getUserFromToken";
import { getEventStatus } from "@/lib/getEventStatus";

export async function GET(req) {
  try {
    await connectDB();

    const status = await getEventStatus();

if (status !== "LIVE") {
  return NextResponse.json(
    { success: false, message: "Event not live" },
    { status: 403 }
  );
}

    const user = await getUserFromToken(req);

    if (!user) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 },
      );
    }

    // Get users sorted by score
    const users = await User.find({})
      .select("username score")
      .sort({ score: -1 });

    // Count solved challenges per user
    const leaderboard = await Promise.all(
      users.map(async (user, index) => {
        const solvedCount = await Submission.countDocuments({
          userId: user._id,
          isCorrect: true,
        });

        return {
          rank: index + 1,
          username: user.username,
          score: user.score,
          solved: solvedCount,
        };
      }),
    );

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
