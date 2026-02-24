export async function fetchDashboardData() {
  const res = await fetch("/api/dashboard", {
    method: "GET",
    credentials: "include",
  });


  if (!res.ok) {
    throw new Error("Failed to fetch dashboard data");
  }

  const data = await res.json();

  return data;
}
