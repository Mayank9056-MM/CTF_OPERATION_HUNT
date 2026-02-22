import connectDB from "@/lib/db";
import { getEventStatus } from "@/lib/getEventStatus";
import { getUserFromToken } from "@/lib/getUserFromToken";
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
      .select("-flagHash -subQuestions.question.flagHash")
      .populate("subQuestions")
      .sort({ section: 1, sectionOrder: 1 })
      .lean();

    console.log("challenges", challenges);

    const progressList = await userProgress.find({
      userId: user._id,
    });

    console.log("progressList", progressList);

    const progressMap = {};
    progressList.forEach((progress) => {
      progressMap[progress.challengeId.toString()] = progress;
    });

    console.log("progressMap", progressMap);

    // get section A completion
    const sectionAIds = challenges
      .filter((c) => c.section === "A")
      .map((c) => c._id.toString());

    console.log("sectionAIds", sectionAIds);

    const solvedSectionA = progressList.filter(
      (p) => p.isSolved && sectionAIds.includes(p.challengeId.toString()),
    ).length;

    console.log("solvedSectionA", solvedSectionA);

    const sectionAComplete = solvedSectionA === sectionAIds.length;

    console.log("sectionAComplete", sectionAComplete);

    // SECTION B COMPLETE
    const sectionBIds = challenges
      .filter((c) => c.section === "B")
      .map((c) => c._id.toString());

    const solvedSectionB = progressList.filter(
      (p) => p.isSolved && sectionBIds.includes(p.challengeId.toString()),
    ).length;

    const sectionBComplete = solvedSectionB === sectionBIds.length;

    const formatted = challenges.map((challenge) => {
      const p = progressMap[challenge._id.toString()];
      let isUnlocked = true;

      // Section B unlock condition
      if (challenge.section === "B" && !sectionAComplete) {
        isUnlocked = false;
      }

      // Section C unlock condition
      if (challenge.section === "C" && !sectionBComplete) {
        isUnlocked = false;
      }

      // Sequential unlock
      if (challenge.unlockType === "SEQUENTIAL") {
        const previous = challenges.find(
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

      return {
        ...challenge,
        isSolved: p?.isSolved || false,
        isUnlocked,
      };
    });

    console.log(formatted, "formatted");
    return NextResponse.json({
      challenges: formatted,
    });
  } catch (error) {
    console.error("Fetch challenges error:", error);

    return NextResponse.json(
      { success: false, message: "Server error" },
      { status: 500 },
    );
  }
}
