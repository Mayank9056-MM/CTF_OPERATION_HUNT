/**
 * Fetches the current event status.
 *
 * @returns {Promise<object>} The current event status.
 * @throws {Error} If the request fails.
 */
export const fetchEventStaus = async () => {
  const res = await fetch("/api/event", {
    method: "GET",
    credentials: "include",
  });

  if (!res.ok) {
    throw new Error("Failed to fetch event status");
  }

  const data = await res.json();
  return data;
};
