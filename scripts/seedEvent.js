import Event from "../models/event.models.js";
import connectDB from "../lib/db.js";

async function seedEvent() {
  try {
    await connectDB();
    console.log("✅ Connected to DB");

    const existing = await Event.findOne();

    if (existing) {
      console.log("⚠️ Event already exists. Aborting.");
      process.exit(0);
    }

    await Event.create({
      name: "OSINT CTF 2026",
      startTime: new Date("2026-02-26T09:00:00+05:30"),
      endTime: new Date("2026-02-28T09:00:00+05:30"),
      status: "UPCOMING",
      manualOverride: false,
    });

    console.log("🎉 Event seeded successfully!");
    process.exit(0);
  } catch (error) {
    console.error("❌ Seeding failed:", error);
    process.exit(1);
  }
}

seedEvent();
