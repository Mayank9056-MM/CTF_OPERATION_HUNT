import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { getUserFromToken } from "@/lib/getUserFromToken";
import User from "@/models/user.models";
import Challenge from "@/models/challenge.models";
import Submission from "@/models/submission.models";
import connectDB from "@/lib/db";
import { getEventStatus } from "@/lib/getEventStatus";
import userProgress from "@/models/userProgress.models";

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

    // get or create progress

    let progress = await userProgress.findOne({
      userId: user._id,
      challengeId,
    });

    // new progress
    if (!progress) {
      progress = await userProgress.create({
        userId: user._id,
        challengeId,
      });
    }

    if (!progress) {
      return NextResponse.json(
        {
          success: false,
          message: "Something went wrong while creating user progress",
        },
        { status: 500 },
      );
    }

    // Check if already solved
    if (progress.isSolved) {
      return NextResponse.json({
        success: false,
        message: "Already solved",
      });
    }

    // Compare flag
    const isCorrect = await bcrypt.compare(flag, challenge.flagHash);

    // Save submission history
    await Submission.create({
      userId: user._id,
      challengeId,
      submittedFlag: flag,
      isCorrect,
    });

    // incorrect flag
    if (!isCorrect) {
      progress.attempts += 1;

      await progress.save();

      return NextResponse.json({
        success: false,
        message: "Incorrect flag",
      });
    }

    // correct flag
    progress.isSolved = true;
    progress.solvedAt = new Date();
    progress.pointAwarded = challenge.points;
    progress.attempts = 0;
    progress.lockedUntil = null;

    await progress.save();

    // Update user score
    await User.findByIdAndUpdate(user._id, {
      $inc: { score: challenge.points },
      $addToSet: { solvedChallenges: challenge._id },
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
