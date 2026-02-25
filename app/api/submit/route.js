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

    // 🚨 RATE LIMIT CHECK
    if (progress.lockedUntil && progress.lockedUntil > new Date()) {
      const secondsLeft = Math.ceil(
        (progress.lockedUntil - new Date()) / 1000
      );

      return NextResponse.json(
        {
          success: false,
          message: `Too many attempts. Try again in ${secondsLeft}s`,
        },
        { status: 429 }
      );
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

    // -------- UNLOCK VALIDATION --------

    const allChallenges = await Challenge.find({ isActive: true });

    const progressList = await userProgress.find({
      userId: user._id,
    });

    const progressMap = {};
    progressList.forEach((p) => {
      progressMap[p.challengeId.toString()] = p;
    });

    // SECTION A COMPLETE?
    const sectionAIds = allChallenges
      .filter((c) => c.section === "A")
      .map((c) => c._id.toString());

    const solvedSectionA = progressList.filter(
      (p) => p.isSolved && sectionAIds.includes(p.challengeId.toString()),
    ).length;

    const sectionAComplete = solvedSectionA === sectionAIds.length;

    // SECTION B COMPLETE?
    const sectionBIds = allChallenges
      .filter((c) => c.section === "B")
      .map((c) => c._id.toString());

    const solvedSectionB = progressList.filter(
      (p) => p.isSolved && sectionBIds.includes(p.challengeId.toString()),
    ).length;

    const sectionBComplete = solvedSectionB === sectionBIds.length;

    let isUnlocked = true;

    // B locked until A complete
    if (challenge.section === "B" && !sectionAComplete) {
      isUnlocked = false;
    }

    // C locked until B complete
    if (challenge.section === "C" && !sectionBComplete) {
      isUnlocked = false;
    }

    // Sequential lock
    if (challenge.unlockType === "SEQUENTIAL") {
      const previous = allChallenges.find(
        (c) =>
          c.section === challenge.section &&
          c.sectionOrder === challenge.sectionOrder - 1,
      );

      if (previous) {
        const prevProgress = progressMap[previous._id.toString()];
        if (!prevProgress?.isSolved) {
          isUnlocked = false;
        }
      }
    }

    if (!isUnlocked) {
      return NextResponse.json(
        { success: false, message: "Challenge is locked" },
        { status: 403 },
      );
    }

    // -------- END UNLOCK VALIDATION --------

    let isCorrect = false;

    if (challenge.subQuestions && challenge.subQuestions.length > 0) {

      console.log("FLAG", flag);

      // split flag
      const submittedFlags = flag.split("|");

      console.log("SUBMITTED FLAGS", submittedFlags);

      if (submittedFlags.length !== challenge.subQuestions.length) {
        return NextResponse.json({
          success: false,
          message: "Incomplete answers",
        });
      }
      let allCorrect = true;

      for (let i = 0; i < challenge.subQuestions.length; i++) {
        const sub = challenge.subQuestions[i];

        const match = await bcrypt.compare(
          submittedFlags[i].trim(),
          sub.question.flagHash,
        );

        console.log("MATCH", match);

        if (!match) {
          allCorrect = false;
          break;
        }
      }
      isCorrect = allCorrect;
    } else {
      // Normal challenge
      isCorrect = await bcrypt.compare(flag, challenge.flagHash);
    }

    // Save submission history
    await Submission.create({
      userId: user._id,
      challengeId,
      submittedFlag: flag,
      isCorrect,
    });

    // incorrect flag
    if (!isCorrect) {

      const newAttempts = progress.attempts + 1;

      let updateData = {
        attempts: newAttempts,
      };

      // 🚨 If 5 failed attempts → lock for 60 seconds
      if (newAttempts >= 5) {
        updateData.lockedUntil = new Date(Date.now() + 60 * 1000); // 60 sec lock
        updateData.attempts = 0; // reset counter after lock
      }

      await userProgress.updateOne(
        { _id: progress._id },
        { $set: updateData }
      );

      // Delay response to mitigate brute-force
      await new Promise((resolve) => setTimeout(resolve, 2000));

      return NextResponse.json({
        success: false,
        message:
          newAttempts >= 5
            ? "Too many attempts. Locked for 60 seconds."
            : "Incorrect flag",
      });
    }

    // correct flag
    progress.isSolved = true;
    progress.solvedAt = new Date();
    const finalPoints = challenge.points - progress.totalPenalty;
    progress.pointsAwarded = finalPoints;
    progress.attempts = 0;
    progress.lockedUntil = null;

    await progress.save();

    // Update user score
    await User.findByIdAndUpdate(user._id, {
      $inc: { score: finalPoints },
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
