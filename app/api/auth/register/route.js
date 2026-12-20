import { NextResponse } from "next/server";
import User from "@/models/user.models";
import connectDB from "@/lib/db";
import { sendWelcomeEmail } from "@/lib/sendEmail";
import { parseJsonBody, registerSchema } from "@/lib/validation";
import { checkRateLimit, getClientIp } from "@/lib/rateLimit";
import { SITE_CONFIG } from "@/lib/siteConfig";

export async function POST(request) {
  try {
    const ip = getClientIp(request);
    const limit = checkRateLimit(`register:${ip}`, {
      limit: 5,
      windowMs: 60_000,
    });
    if (!limit.allowed) {
      return NextResponse.json(
        {
          success: false,
          message: `Too many registration attempts. Try again in ${limit.retryAfterSeconds}s`,
        },
        {
          status: 429,
          headers: { "Retry-After": String(limit.retryAfterSeconds) },
        },
      );
    }

    const parsed = await parseJsonBody(request, registerSchema);
    if (!parsed.ok) {
      return NextResponse.json(
        { success: false, message: parsed.message },
        { status: 400 },
      );
    }

    const { fullName, username, email, password, playerType, teamName } =
      parsed.data;

    await connectDB();

    const userExists = await User.findOne({
      $or: [{ email }, { username }],
    }).select("_id");

    if (userExists) {
      return NextResponse.json(
        {
          success: false,
          message: "An account with this email or username already exists",
        },
        { status: 409 },
      );
    }

    const createdUser = await User.create({
      fullName,
      username,
      email,
      password,
      playerType,
      teamName: playerType === "team" ? teamName || "" : "",
    });

    const safeUser = {
      id: createdUser._id,
      fullName: createdUser.fullName,
      username: createdUser.username,
      email: createdUser.email,
      role: createdUser.role,
      playerType: createdUser.playerType,
      teamName: createdUser.teamName,
      score: createdUser.score,
    };

    try {
      await sendWelcomeEmail(
        email,
        fullName.split(" ")[0],
        username,
        email,
        playerType,
        safeUser.teamName,
        SITE_CONFIG.url,
      );
    } catch (emailError) {
      console.error("Email sending error:", emailError?.message || emailError);
    }

    return NextResponse.json(
      {
        success: true,
        message:
          "User created successfully. Check your email for confirmation.",
        user: safeUser,
      },
      { status: 201 },
    );
  } catch (error) {
    if (error?.code === 11000) {
      return NextResponse.json(
        {
          success: false,
          message: "An account with this email or username already exists",
        },
        { status: 409 },
      );
    }
    console.error("Register error:", error);
    return NextResponse.json(
      { success: false, message: "Something went wrong" },
      { status: 500 },
    );
  }
}
