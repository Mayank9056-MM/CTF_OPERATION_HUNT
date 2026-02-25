import connectDB from "@/lib/db";
import { getUserFromToken } from "@/lib/getUserFromToken";
import Challenge from "@/models/challenge.models";
import userProgress from "@/models/userProgress.models";
import { NextResponse } from "next/server";
import User from "@/models/user.models";

export async function POST(req) {
    try {
        await connectDB();

        const user = await getUserFromToken(req);
        if (!user) {
            return NextResponse.json({ success: false }, { status: 401 });
        }

        const { challengeId, hintIndex } = await req.json();

        const challenge = await Challenge.findById(challengeId);
        if (!challenge || !challenge.hints[hintIndex]) {
            return NextResponse.json(
                { success: false, message: "Invalid hint" },
                { status: 400 }
            );
        }

        let progress = await userProgress.findOne({
            userId: user._id,
            challengeId,
        });

        if (!progress) {
            progress = await userProgress.create({
                userId: user._id,
                challengeId,
            });
        }

        // ❌ Already solved
        if (progress.isSolved) {
            return NextResponse.json({
                success: false,
                message: "Challenge already solved",
            });
        }

        // ❌ Already used this hint
        if (progress.hintsUsed.includes(hintIndex)) {
            return NextResponse.json({
                success: true,
                hint: challenge.hints[hintIndex].text,
            });
        }

        // Limit to max 3 hints
        if (progress.hintsUsed.length >= 3) {
            return NextResponse.json(
                { success: false, message: "Maximum hints used" },
                { status: 400 }
            );
        }

        const penalty = challenge.hints[hintIndex].penalty;

        const userDoc = await User.findById(user._id);

        const deduction = Math.min(penalty, userDoc.score);

        await User.findByIdAndUpdate(user._id, {
            $inc: { score: -deduction },
        });

        // Deduct points immediately
        await User.findByIdAndUpdate(user._id, {
            $inc: { score: -deduction },
        });

        progress.hintsUsed.push(hintIndex);
        progress.totalPenalty += deduction;

        await progress.save();

        return NextResponse.json({
            success: true,
            hint: challenge.hints[hintIndex].text,
            penalty,
        });
    } catch (error) {
        console.error("Hint error:", error);
        return NextResponse.json(
            { success: false, message: "Server error" },
            { status: 500 }
        );
    }
}