import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { getUserFromToken } from "@/lib/getUserFromToken";
import User from "@/models/user.models";
import Challenge from "@/models/challenge.models";
import Submission from "@/models/submission.models";
import connectDB from "@/lib/db";
import { getEventStatus } from "@/lib/getEventStatus";
import { computeChallengeAccess } from "@/lib/challengeAccess";
import { parseJsonBody, submitFlagSchema } from "@/lib/validation";
import { checkRateLimit } from "@/lib/rateLimit";
import userProgress from "@/models/userProgress.models";

const MAX_FAILED_ATTEMPTS = 5;
const LOCK_DURATION_MS = 60 * 1000;

export async function POST(req) {
  try {
    await connectDB();

    const user = await getUserFromToken(req);
    if (!user) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 },
      );
    }

    const rate = checkRateLimit(`submit:${user._id}`, {
      limit: 12,
      windowMs: 60_000,
    });
    if (!rate.allowed) {
      return NextResponse.json(
        {
          success: false,
          message: `Too many attempts. Try again in ${rate.retryAfterSeconds}s`,
        },
        {
          status: 429,
          headers: { "Retry-After": String(rate.retryAfterSeconds) },
        },
      );
    }

    const status = await getEventStatus();
    if (status !== "LIVE") {
      return NextResponse.json(
        { success: false, message: "Event not live" },
        { status: 403 },
      );
    }

    const parsed = await parseJsonBody(req, submitFlagSchema);
    if (!parsed.ok) {
      return NextResponse.json(
        { success: false, message: parsed.message },
        { status: 400 },
      );
    }

    const { challengeId, flag } = parsed.data;

    const challenge = await Challenge.findById(challengeId).lean();
    if (!challenge || !challenge.isActive) {
      return NextResponse.json(
        { success: false, message: "Challenge not found" },
        { status: 404 },
      );
    }

    // Atomic upsert prevents duplicate progress records on concurrent requests
    const progress = await userProgress.findOneAndUpdate(
      { userId: user._id, challengeId: challenge._id },
      { $setOnInsert: { userId: user._id, challengeId: challenge._id } },
      { upsert: true, new: true },
    );

    const now = new Date();
    if (progress.lockedUntil && progress.lockedUntil > now) {
      const secondsLeft = Math.ceil((progress.lockedUntil - now) / 1000);
      return NextResponse.json(
        {
          success: false,
          message: `Too many attempts. Try again in ${secondsLeft}s`,
        },
        { status: 429, headers: { "Retry-After": String(secondsLeft) } },
      );
    }

    if (progress.isSolved) {
      return NextResponse.json(
        { success: false, message: "Already solved" },
        { status: 400 },
      );
    }

    // Unlock validation via shared helper
    const [allChallenges, progressList] = await Promise.all([
      Challenge.find({ isActive: true })
        .select("section sectionOrder unlockType")
        .lean(),
      userProgress.find({ userId: user._id }).lean(),
    ]);

    const { unlockedIds } = computeChallengeAccess(allChallenges, progressList);
    if (!unlockedIds.has(challenge._id.toString())) {
      return NextResponse.json(
        { success: false, message: "Challenge is locked" },
        { status: 403 },
      );
    }

    // Validate flag (preserving exact case sensitivity)
    let isCorrect = false;
    if (Array.isArray(challenge.subQuestions) && challenge.subQuestions.length > 0) {
      const submittedFlags = flag.split("|");
      if (submittedFlags.length !== challenge.subQuestions.length) {
        return NextResponse.json(
          { success: false, message: "Incomplete answers" },
          { status: 400 },
        );
      }

      let allCorrect = true;
      for (let i = 0; i < challenge.subQuestions.length; i++) {
        const subHash = challenge.subQuestions[i]?.question?.flagHash;
        if (!subHash) {
          allCorrect = false;
          break;
        }
        const match = await bcrypt.compare(submittedFlags[i].trim(), subHash);
        if (!match) {
          allCorrect = false;
          break;
        }
      }
      isCorrect = allCorrect;
    } else if (challenge.flagHash) {
      isCorrect = await bcrypt.compare(flag, challenge.flagHash);
    } else {
      return NextResponse.json(
        { success: false, message: "Challenge configuration error" },
        { status: 500 },
      );
    }

    // Incorrect submission: record attempt atomically (no blocking sleep)
    if (!isCorrect) {
      await Submission.create({
        userId: user._id,
        challengeId: challenge._id,
        submittedFlag: flag,
        isCorrect: false,
      });

      const updatedProgress = await userProgress.findOneAndUpdate(
        { _id: progress._id, isSolved: false },
        { $inc: { attempts: 1 } },
        { new: true },
      );

      const attemptCount = updatedProgress?.attempts || 1;
      if (attemptCount >= MAX_FAILED_ATTEMPTS) {
        await userProgress.updateOne(
          { _id: progress._id },
          {
            $set: {
              attempts: 0,
              lockedUntil: new Date(Date.now() + LOCK_DURATION_MS),
            },
          },
        );
        return NextResponse.json(
          {
            success: false,
            message: "Too many attempts. Locked for 60 seconds.",
          },
          { status: 429, headers: { "Retry-After": "60" } },
        );
      }

      return NextResponse.json({
        success: false,
        message: "Incorrect flag",
      });
    }

    // Correct submission: atomically claim solve to prevent double-scoring races
    const solvedAt = new Date();
    const totalPenalty = Math.max(0, progress.totalPenalty || 0);
    const finalPoints = Math.max(0, challenge.points - totalPenalty);

    const claimed = await userProgress.findOneAndUpdate(
      { _id: progress._id, isSolved: false },
      {
        $set: {
          isSolved: true,
          solvedAt,
          pointsAwarded: finalPoints,
          attempts: 0,
          lockedUntil: null,
        },
      },
      { new: true },
    );

    if (!claimed) {
      return NextResponse.json(
        { success: false, message: "Already solved" },
        { status: 400 },
      );
    }

    try {
      await Submission.create({
        userId: user._id,
        challengeId: challenge._id,
        submittedFlag: flag,
        isCorrect: true,
        submittedAt: solvedAt,
      });

      await Promise.all([
        User.findByIdAndUpdate(user._id, {
          $inc: { score: finalPoints },
          $addToSet: { solvedChallenges: challenge._id },
          $set: { lastSolveAt: solvedAt, lastActive: solvedAt },
        }),
        Challenge.findByIdAndUpdate(challenge._id, {
          $inc: { solves: 1 },
        }),
      ]);
    } catch (writeError) {
      // Roll back solve claim so player can retry cleanly on transient failure
      if (writeError?.code !== 11000) {
        await userProgress.updateOne(
          { _id: progress._id },
          {
            $set: {
              isSolved: false,
              solvedAt: null,
              pointsAwarded: 0,
            },
          },
        );
      }
      throw writeError;
    }

    return NextResponse.json({
      success: true,
      message: "Correct flag!",
      points: finalPoints,
      basePoints: challenge.points,
      penalty: totalPenalty,
    });
  } catch (error) {
    console.error("Submit error:", error);
    return NextResponse.json(
      { success: false, message: "Server error" },
      { status: 500 },
    );
  }
}
