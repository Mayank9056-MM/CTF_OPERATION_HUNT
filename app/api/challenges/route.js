import connectDB from "@/lib/db";
import { getUserFromToken } from "@/lib/getUserFromToken";
import Challenge from "@/models/challenge.models";
import { NextResponse } from "next/server";

export async function GET(req) {
  try {
    //  Get logged-in user
    const user = await getUserFromToken(req);
    if (!user) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 },
      );
    }

    await connectDB();

    const challenges = await Challenge.find({
      isActive: true,
    })
      .select("-flagHash")
      .sort({ order: 1 });

      console.log("challenges data",challenges)

    return NextResponse.json({
      success: true,
      challenges,
    });
  } catch (error) {
    console.error("Fetch challenges error:", error);

    return NextResponse.json(
      { success: false, message: "Server error" },
      { status: 500 },
    );
  }
}
