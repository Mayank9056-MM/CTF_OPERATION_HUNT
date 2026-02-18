export async function loginUser(data) {
  const res = await fetch("/api/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  const result = res.json();

  if (res.ok) {
    return result;
  }

  return result;
}
