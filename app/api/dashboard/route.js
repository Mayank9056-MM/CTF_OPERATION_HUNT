// app/api/dashboard/route.js
import { NextResponse } from "next/server";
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
