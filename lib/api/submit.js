export const submitFlag = async ({ challengeId, flag }) => {
  const res = await fetch("/api/submit", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ challengeId, flag }),
    credentials: "include",
  });

  const data = await res.json();

  if (!res.ok || !data.success) {
    throw new Error(data.message || "Submission failed");
  }

  console.log(data);

  return data;
};
