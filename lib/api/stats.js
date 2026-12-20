export const fetchUserStats = async () => {
  const res = await fetch("/api/stats", {
    method: "GET",
    credentials: "include",
  });

  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    const err = new Error(data.message || "Failed to fetch stats");
    err.status = res.status;
    throw err;
  }

  return res.json();
};
