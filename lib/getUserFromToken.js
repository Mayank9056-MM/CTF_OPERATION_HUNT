import jwt from "jsonwebtoken";
import User from "@/models/user.models";
import connectDB from "./db";

export async function getUserFromToken(request) {
  try {
    const token = request.cookies.get("token")?.value;

    if (!token) return null;

    const decoded = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);

    await connectDB();

    const user = await User.findById(decoded._id).select("-password");

    return user;
  } catch (error) {
    console.log("Error in getUserFromToken:", error);
    return null;
  }
}
