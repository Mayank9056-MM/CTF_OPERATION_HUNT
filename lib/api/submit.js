export const submitFlag = async ({ challengeId, flag }) => {
  const res = await fetch("/api/submit", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ challengeId, flag }),
    credentials: "include",
  });

  const data = await res.json().catch(() => ({}));

  if (!res.ok || !data.success) {
    const err = new Error(data.message || "Submission failed");
    err.status = res.status;
    throw err;
  }

  return data;
};
