export async function fetchLeaderboard() {
  const res = await fetch("/api/leaderboard", {
    method: "GET",
    credentials: "include",
  });

  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    const err = new Error(data.message || "Failed to fetch leaderboard");
    err.status = res.status;
    throw err;
  }

  return res.json();
}
