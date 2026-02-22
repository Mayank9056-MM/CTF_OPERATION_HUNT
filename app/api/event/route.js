import connectDB from "@/lib/db";
import { getUserFromToken } from "@/lib/getUserFromToken";
import { NextResponse } from "next/server";
import Event from "@/models/event.models";
import { getEventStatus } from "@/lib/getEventStatus";

export async function GET(req) {
  await connectDB();

  // const user = await getUserFromToken(req);
  // if (!user) {
  //   return NextResponse.json(
  //     { success: false, message: "Unauthorized" },
  //     { status: 401 },
  //   );
  // }

  const event = await Event.findOne();

  if (!event) {
    return NextResponse.json(
      { success: false, message: "Event not found" },
      { status: 404 },
    );
  }

  const status = await getEventStatus();

  return NextResponse.json(
    {
      success: true,
      event,
      status,
    },
    {
      status: 200,
    },
  );
}
