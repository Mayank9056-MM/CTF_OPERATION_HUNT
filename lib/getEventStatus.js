import Event from "@/models/event.models";

export const getEventStatus = async () => {
  const event = await Event.findOne();

  if (!event) return "UPCOMING";

  // Manual override logic
  if (event.manualOverride) {
    return event.status;
  }

  const now = Date.now();

  if (now < new Date(event.startTime).getTime()) {
    return "UPCOMING";
  }

  if (now > new Date(event.endTime).getTime()) {
    return "ENDED";
  }

  return "LIVE";
};
