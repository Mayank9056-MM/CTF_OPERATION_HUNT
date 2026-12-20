import connectDB from "@/lib/db";
import { getEventStatus } from "@/lib/getEventStatus";
import { getUserFromToken } from "@/lib/getUserFromToken";
import { computeChallengeAccess } from "@/lib/challengeAccess";
import { hintRequestSchema, parseJsonBody } from "@/lib/validation";
import { checkRateLimit } from "@/lib/rateLimit";
import Challenge from "@/models/challenge.models";
import userProgress from "@/models/userProgress.models";
import { NextResponse } from "next/server";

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

    const rate = checkRateLimit(`hint:${user._id}`, {
      limit: 15,
      windowMs: 60_000,
    });
    if (!rate.allowed) {
      return NextResponse.json(
        {
          success: false,
          message: `Too many requests. Try again in ${rate.retryAfterSeconds}s`,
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

    const parsed = await parseJsonBody(req, hintRequestSchema);
    if (!parsed.ok) {
      return NextResponse.json(
        { success: false, message: parsed.message },
        { status: 400 },
      );
    }

    const { challengeId, hintIndex } = parsed.data;

    const challenge = await Challenge.findById(challengeId).lean();
    if (
      !challenge ||
      !challenge.isActive ||
      !Array.isArray(challenge.hints) ||
      !challenge.hints[hintIndex]
    ) {
      return NextResponse.json(
        { success: false, message: "Invalid hint" },
        { status: 400 },
      );
    }

    // Verify challenge is unlocked before revealing any hint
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

    // Ensure progress doc exists (atomic upsert safe against races)
    const progress = await userProgress.findOneAndUpdate(
      { userId: user._id, challengeId: challenge._id },
      { $setOnInsert: { userId: user._id, challengeId: challenge._id } },
      { upsert: true, new: true },
    );

    if (progress.isSolved) {
      return NextResponse.json(
        { success: false, message: "Challenge already solved" },
        { status: 400 },
      );
    }

    const hintText = challenge.hints[hintIndex].text;
    const rawPenalty = Math.max(0, Number(challenge.hints[hintIndex].penalty) || 0);

    // Already revealed: return hint without double-charging
    if (progress.hintsUsed.includes(hintIndex)) {
      return NextResponse.json({
        success: true,
        hint: hintText,
        penalty: 0,
        hintsUsed: progress.hintsUsed,
        totalPenalty: progress.totalPenalty || 0,
        alreadyUsed: true,
      });
    }

    if (progress.hintsUsed.length >= 3) {
      return NextResponse.json(
        { success: false, message: "Maximum hints used" },
        { status: 400 },
      );
    }

    // Clamp penalty so a challenge's total penalty never exceeds its base points
    const currentPenalty = Math.max(0, progress.totalPenalty || 0);
    const remainingAwardable = Math.max(0, challenge.points - currentPenalty);
    const appliedPenalty = Math.min(rawPenalty, remainingAwardable);

    // Atomic conditional push prevents concurrent double-charging
    const updated = await userProgress.findOneAndUpdate(
      {
        _id: progress._id,
        isSolved: false,
        hintsUsed: { $ne: hintIndex },
        $expr: { $lt: [{ $size: "$hintsUsed" }, 3] },
      },
      {
        $push: { hintsUsed: hintIndex },
        $inc: { totalPenalty: appliedPenalty },
      },
      { new: true },
    );

    if (!updated) {
      const latest = await userProgress.findById(progress._id).lean();
      if (latest?.hintsUsed?.includes(hintIndex)) {
        return NextResponse.json({
          success: true,
          hint: hintText,
          penalty: 0,
          hintsUsed: latest.hintsUsed,
          totalPenalty: latest.totalPenalty || 0,
          alreadyUsed: true,
        });
      }
      return NextResponse.json(
        { success: false, message: "Unable to unlock hint" },
        { status: 409 },
      );
    }

    return NextResponse.json({
      success: true,
      hint: hintText,
      penalty: appliedPenalty,
      hintsUsed: updated.hintsUsed,
      totalPenalty: updated.totalPenalty,
      alreadyUsed: false,
    });
  } catch (error) {
    console.error("Hint error:", error);
    return NextResponse.json(
      { success: false, message: "Server error" },
      { status: 500 },
    );
  }
}
