import connectDB from "@/lib/db";
import { NextResponse } from "next/server";
import Event from "@/models/event.models";
import { getEventStatus } from "@/lib/getEventStatus";

export async function GET() {
  try {
    await connectDB();

    const event = await Event.findOne()
      .select("name status startTime endTime")
      .lean();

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
        event: {
          name: event.name,
          status,
          startTime: event.startTime,
          endTime: event.endTime,
        },
        status,
      },
      { status: 200 },
    );
  } catch (error) {
    console.error("Event fetch error:", error);
    return NextResponse.json(
      { success: false, message: "Server error" },
      { status: 500 },
    );
  }
}
