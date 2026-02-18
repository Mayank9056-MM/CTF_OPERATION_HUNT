import { NextResponse } from "next/server";
import User from "@/models/user.models";
import connectDB from "@/lib/db";

export async function POST(request) {
  try {
    await connectDB();

    const body = await request.json();

    const { fullName, username, email, password, phone, playerType, teamName } =
      body;

    if (
      [fullName, username, email, password, phone].some(
        (el) => el.trim() === "",
      )
    ) {
      return NextResponse.json(
        { success: false, message: "All fields are required" },
        { status: 400 },
      );
    }

    const userExists = await User.findOne({
      $or: [{ email }, { username }, { phone }],
    });

    if (userExists) {
      return NextResponse.json(
        { success: false, message: "User already exists" },
        { status: 400 },
      );
    }

    const user = await User.create({
      fullName,
      username,
      email,
      password,
      phone,
      playerType: playerType || "single",
      teamName: teamName || "",
    }).select("-password");

    if (!user) {
      return NextResponse.json(
        { success: false, message: "User not created" },
        { status: 400 },
      );
    }

    return NextResponse.json(
      { success: true, message: "User created successfully", user },
      { status: 201 },
    );
  } catch (error) {
    console.log(error);
    return NextResponse.json(
      { success: false, message: "Something went wrong" },
      { status: 500 },
    );
  }
}
