import connectDB from "@/lib/db";
import { getEventStatus } from "@/lib/getEventStatus";
import { getUserFromToken } from "@/lib/getUserFromToken";
import Challenge from "@/models/challenge.models";
import { NextResponse } from "next/server";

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
    //  Get logged-in user
    const user = await getUserFromToken(req);
    if (!user) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 },
      );
    }

    const challenges = await Challenge.find({
      isActive: true,
    })
      .select("-flagHash")
      .sort({ order: 1 });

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
