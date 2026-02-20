export async function fetchLeaderboard() {
  const res = await fetch("/api/leaderboard", {
    method: "GET",
    credentials: "include",
  });

  if (!res.ok) {
    throw new Error("Failed to fetch leaderboard");
  }

  return res.json();
}
