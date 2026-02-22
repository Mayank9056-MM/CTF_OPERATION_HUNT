import mongoose from "mongoose";

const eventSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      default: "OSINT CTF 2026",
    },
    status: {
      type: String,
      enum: ["UPCOMING", "LIVE", "ENDED"],
      default: "UPCOMING",
    },
    startTime: Date,
    endTime: Date,

    manualOverride: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  },
);

export default mongoose.models.Event || mongoose.model("Event", eventSchema);
