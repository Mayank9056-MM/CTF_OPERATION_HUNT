export const useHintRequest = async ({ challengeId, hintIndex }) => {
  const res = await fetch("/api/challenges/use-hint", {
    method: "POST",
    body: JSON.stringify({ challengeId, hintIndex }),
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
    },
  });

  const data = await res.json().catch(() => ({}));

  if (!res.ok || !data.success) {
    const err = new Error(data.message || "Failed to use hint");
    err.status = res.status;
    throw err;
  }

  return data;
};
