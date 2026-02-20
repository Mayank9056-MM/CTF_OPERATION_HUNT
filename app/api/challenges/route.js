import connectDB from "@/lib/db";
import Challenge from "@/models/challenge.models";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    await connectDB();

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
