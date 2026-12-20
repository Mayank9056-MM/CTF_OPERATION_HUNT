export const fetchChallenges = async () => {
  const res = await fetch("/api/challenges", {
    method: "GET",
    credentials: "include",
  });

  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    const err = new Error(data.message || "Failed to fetch challenges");
    err.status = res.status;
    throw err;
  }

  const data = await res.json();
  return data.challenges;
};
