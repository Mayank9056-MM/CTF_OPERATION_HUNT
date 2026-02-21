import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { getUserFromToken } from "@/lib/getUserFromToken";
import User from "@/models/user.models";
import Challenge from "@/models/challenge.models";
import Submission from "@/models/submission.models";
import connectDB from "@/lib/db";
import { getEventStatus } from "@/lib/getEventStatus";

export async function POST(req) {
  try {
    await connectDB();

    //  Get logged-in user
    const user = await getUserFromToken(req);
    if (!user) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 },
      );
    }

    const status = await getEventStatus();

    if (status !== "LIVE") {
      return NextResponse.json(
        {
          success: false,
          message: "Event not live",
        },
        { status: 403 },
      );
    }

    const { challengeId, flag } = await req.json();

    if (!challengeId || !flag) {
      return NextResponse.json(
        { success: false, message: "Missing data" },
        { status: 400 },
      );
    }

    // Find challenge
    const challenge = await Challenge.findById(challengeId);

    if (!challenge || !challenge.isActive) {
      return NextResponse.json(
        { success: false, message: "Challenge not found" },
        { status: 404 },
      );
    }

    // Check if already solved
    const alreadySolved = await Submission.findOne({
      userId: user._id,
      challengeId,
      isCorrect: true,
    });

    if (alreadySolved) {
      return NextResponse.json({
        success: false,
        message: "Already solved",
      });
    }

    // Compare flag
    const isCorrect = await bcrypt.compare(flag, challenge.flagHash);

    // Save submission
    await Submission.create({
      userId: user._id,
      challengeId,
      submittedFlag: flag,
      isCorrect,
    });

    if (!isCorrect) {
      return NextResponse.json({
        success: false,
        message: "Incorrect flag",
      });
    }

    // Update user score
    await User.findByIdAndUpdate(user._id, {
      $inc: { score: challenge.points },
    });

    // Update challenge solve count
    await Challenge.findByIdAndUpdate(challengeId, {
      $inc: { solves: 1 },
    });

    return NextResponse.json({
      success: true,
      message: "Correct flag!",
      points: challenge.points,
    });
  } catch (error) {
    console.error("Submit error:", error);

    return NextResponse.json(
      { success: false, message: "Server error" },
      { status: 500 },
    );
  }
}
