import connectDB from "@/lib/db";
import { getEventStatus } from "@/lib/getEventStatus";
import { getUserFromToken } from "@/lib/getUserFromToken";
import { computeChallengeAccess } from "@/lib/challengeAccess";
import Challenge from "@/models/challenge.models";
import userProgress from "@/models/userProgress.models";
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

    const user = await getUserFromToken(req);
    if (!user) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 },
      );
    }

    const challenges = await Challenge.find({ isActive: true })
      .select("-flagHash -subQuestions.question.flagHash")
      .sort({ section: 1, sectionOrder: 1 })
      .lean();

    const progressList = await userProgress
      .find({ userId: user._id })
      .lean();

    const { progressMap, unlockedIds } = computeChallengeAccess(
      challenges,
      progressList,
    );

    const formatted = challenges.map((challenge) => {
      const id = challenge._id.toString();
      const p = progressMap.get(id);
      const isUnlocked = unlockedIds.has(id);
      const isSolved = Boolean(p?.isSolved);
      const hintsUsed = Array.isArray(p?.hintsUsed) ? p.hintsUsed : [];
      const inferredType =
        challenge.type ||
        (challenge.hasImage ||
        challenge.hasPdf ||
        (Array.isArray(challenge.files) && challenge.files.length > 0)
          ? "TASK"
          : "QUESTION");

      if (!isUnlocked) {
        return {
          _id: challenge._id,
          title: challenge.title,
          description:
            "Locked. Complete the required previous challenges to access this mission dossier.",
          category: challenge.category,
          difficulty: challenge.difficulty,
          points: challenge.points,
          section: challenge.section,
          sectionOrder: challenge.sectionOrder,
          unlockType: challenge.unlockType,
          type: inferredType,
          hasImage: false,
          imageUrl: [],
          hasPdf: false,
          pdfUrl: null,
          hasSubQuestions: false,
          subQuestions: [],
          hints: [],
          hintsUsed: [],
          totalPenalty: 0,
          files: [],
          solves: challenge.solves || 0,
          isSolved,
          isUnlocked: false,
          pointsAwarded: 0,
        };
      }

      // Redact unrevealed hint text so players cannot read hints for free via DevTools
      const safeHints = (Array.isArray(challenge.hints) ? challenge.hints : []).map(
        (hint, index) => {
          const isUsed = hintsUsed.includes(index);
          return {
            index,
            penalty: hint.penalty,
            isUsed,
            ...(isUsed ? { text: hint.text } : {}),
          };
        },
      );

      const safeSubQuestions = (
        Array.isArray(challenge.subQuestions) ? challenge.subQuestions : []
      ).map((sub) => ({
        _id: sub._id,
        order: sub.order,
        question: {
          title: sub.question?.title || "",
          description: sub.question?.description || "",
        },
      }));

      return {
        ...challenge,
        type: inferredType,
        hints: safeHints,
        hintsUsed,
        totalPenalty: p?.totalPenalty || 0,
        pointsAwarded: isSolved ? (p?.pointsAwarded ?? challenge.points) : 0,
        subQuestions: safeSubQuestions,
        hasSubQuestions: safeSubQuestions.length > 0,
        isSolved,
        isUnlocked: true,
      };
    });

    return NextResponse.json({ challenges: formatted });
  } catch (error) {
    console.error("Fetch challenges error:", error);
    return NextResponse.json(
      { success: false, message: "Server error" },
      { status: 500 },
    );
  }
}
