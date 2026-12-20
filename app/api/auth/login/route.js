import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import User from "@/models/user.models";
import { loginSchema, parseJsonBody } from "@/lib/validation";
import { checkRateLimit, getClientIp } from "@/lib/rateLimit";

export async function POST(request) {
  try {
    const ip = getClientIp(request);
    const limit = checkRateLimit(`login:${ip}`, {
      limit: 10,
      windowMs: 60_000,
    });
    if (!limit.allowed) {
      return NextResponse.json(
        {
          success: false,
          message: `Too many login attempts. Try again in ${limit.retryAfterSeconds}s`,
        },
        {
          status: 429,
          headers: { "Retry-After": String(limit.retryAfterSeconds) },
        },
      );
    }

    const parsed = await parseJsonBody(request, loginSchema);
    if (!parsed.ok) {
      return NextResponse.json(
        { success: false, message: parsed.message },
        { status: 400 },
      );
    }

    const { email, password } = parsed.data;

    await connectDB();

    const loggedInUser = await User.findOne({ email });
    if (!loggedInUser) {
      return NextResponse.json(
        { success: false, message: "Invalid email or password" },
        { status: 401 },
      );
    }

    const isPasswordValid = await loggedInUser.isPasswordCorrect(password);
    if (!isPasswordValid) {
      return NextResponse.json(
        { success: false, message: "Invalid email or password" },
        { status: 401 },
      );
    }

    if (!process.env.ACCESS_TOKEN_SECRET) {
      console.error("Missing ACCESS_TOKEN_SECRET");
      return NextResponse.json(
        { success: false, message: "Server configuration error" },
        { status: 500 },
      );
    }

    const token = loggedInUser.generateAccessToken();

    const user = await User.findByIdAndUpdate(
      loggedInUser._id,
      { $set: { lastActive: new Date() } },
      { new: true },
    ).select("-password");

    const response = NextResponse.json(
      { success: true, message: "Login successful", user },
      { status: 200 },
    );

    response.cookies.set("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 7,
      path: "/",
    });

    return response;
  } catch (error) {
    console.error("Login error:", error);
    return NextResponse.json(
      { success: false, message: "Something went wrong while logging in" },
      { status: 500 },
    );
  }
}
