export const fetchChallenges = async () => {
  const res = await fetch("/api/challenges", {
    method: "GET",
    credentials: "include",
  });

  if (!res.ok) {
    throw new Error("Failed to fetch challenges");
  }

  const data = await res.json();
  return data.challenges;
};
