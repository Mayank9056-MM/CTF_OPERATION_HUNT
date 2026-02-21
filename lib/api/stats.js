export const fetchUserStats = async () => {
  const res = await fetch("/api/stats", {
    method: "GET",
    credentials: "include",
  });

  if (!res.ok) {
    throw new Error("Failed to fetch stats");
  }

  const data = await res.json();

  return data;
};
