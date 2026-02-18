import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import User from "@/models/user.models";
import { cookies } from "next/headers";

// helper functions

const generateAccessToken = async (userId) => {
  try {
    const user = await User.findById(userId);

    if (!user) {
      throw new ApiError(400, "user not found please register");
    }

    const accessToken = user.generateAccessToken();

    await user.save({ validateBeforeSave: false });

    return accessToken;
  } catch (error) {
    throw new ApiError(
      500,
      "something went wrong while generating access token",
    );
  }
};

export async function POST(request) {
  try {
    await connectDB();

    const body = request.json();

    const { email, password } = body;

    if (!email || !password) {
      return NextResponse.json(
        { success: false, message: "All fields are required" },
        { status: 400 },
      );
    }

    const loggedInUser = await User.findOne({ email });

    if (!loggedInUser) {
      return NextResponse.json(
        { success: false, message: "User does not exist" },
        { status: 400 },
      );
    }

    // validate password
    const isPasswordValid = await loggedInUser.isPasswordCorrect(password);

    if (!isPasswordValid) {
      return NextResponse.json(
        { success: false, message: "Invalid password" },
        { status: 401 },
      );
    }

    const token = await generateAccessToken(loggedInUser._id);

    if (!token) {
      return NextResponse.json(
        { success: false, message: "Failed to generate token" },
        { status: 500 },
      );
    }

    cookies().set("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 60 * 60 * 24 * 7,
      path: "/",
    });

    return NextResponse.json(
      { success: false, message: "Login successful", user: loggedInUser },
      { status: 200 },
    );
  } catch (error) {
    console.log(error);
    return NextResponse.json(
      { success: false, message: "Something went wrong while logging in" },
      { status: 500 },
    );
  }
}
