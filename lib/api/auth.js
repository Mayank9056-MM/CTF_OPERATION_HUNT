import { toast } from "sonner";

export async function loginUser(data) {
  const res = await fetch("/api/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
    credentials: "include",
  });

  const result = await res.json();

  if (!res.ok) {
    throw new Error(
      result.message || "Something went wrong while logging in user",
    );
  }

  return result;
}

export async function registerUser(data) {
  const res = await fetch("/api/auth/register", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
    credentials: "include",
  });

  const result = await res.json();

  if (!res.ok) {
    throw new Error(
      result.message || "Something went wrong while reigistering user",
    );
  }

  return result;
}

export async function getCurrentUser() {
  const res = await fetch("/api/auth/me", {
    method: "GET",
    credentials: "include",
  });

  if (res.status === 401) {
    return null; // not logged in
  }

  const data = await res.json();
  return data.user;
}

export async function logout() {
  const res = await fetch("/api/auth/logout", {
    method: "POST",
    credentials: "include",
  });

  if (!res.ok) {
    throw new Error("Failed to logout");
  }

  toast.success("Logged out successfully");

  return true;
}
