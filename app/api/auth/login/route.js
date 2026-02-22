import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import User from "@/models/user.models";
import { cookies } from "next/headers";

// helper functions

const generateAccessToken = async (userId) => {
  try {
    const user = await User.findById(userId);

    if (!user) {
      return NextResponse.json(
        {
          success: false,
          message: "User does not exist",
        },
        { status: 400 },
      );
    }

    const accessToken = user.generateAccessToken();

    await user.save({ validateBeforeSave: false });

    return accessToken;
  } catch (error) {
    console.log(error);
    return NextResponse.json(
      {
        success: false,
        message: "something went wrong while generating access token",
      },
      {
        status: 500,
      },
    );
  }
};

export async function POST(request) {
  try {
    await connectDB();

    const body = await request.json();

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

    const user = await User.findById(loggedInUser._id).select("-password");

    if (!user) {
      return NextResponse.json(
        { success: false, message: "User does not exist" },
        { status: 400 },
      );
    }

    // Update last active
    await User.findByIdAndUpdate(user._id, {
      lastActive: new Date(),
    });

    const response = NextResponse.json(
      { success: true, message: "Login successful", user },
      { status: 200 },
    );

    response.cookies.set("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 60 * 60 * 24 * 7,
      path: "/",
    });

    return response;
  } catch (error) {
    console.log(error);
    return NextResponse.json(
      { success: false, message: "Something went wrong while logging in" },
      { status: 500 },
    );
  }
}
