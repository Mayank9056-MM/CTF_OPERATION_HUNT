import { z } from "zod";
import mongoose from "mongoose";

const emailSchema = z
  .string()
  .trim()
  .toLowerCase()
  .regex(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Invalid email address")
  .max(254, "Email is too long");

const passwordSchema = z
  .string()
  .min(8, "Password must be at least 8 characters")
  .max(128, "Password is too long")
  .regex(/[A-Z]/, "Password must contain an uppercase letter")
  .regex(/[a-z]/, "Password must contain a lowercase letter")
  .regex(/[0-9]/, "Password must contain a number")
  .regex(/[!@#$%^&*]/, "Password must contain a special character (!@#$%^&*)");

export const registerSchema = z
  .object({
    fullName: z
      .string()
      .trim()
      .min(3, "Full name must be at least 3 characters")
      .max(100, "Full name is too long"),
    username: z
      .string()
      .trim()
      .toLowerCase()
      .regex(
        /^[a-z0-9_]{3,20}$/,
        "Username must be 3-20 chars (letters, numbers, underscore only)",
      ),
    email: emailSchema,
    password: passwordSchema,
    playerType: z.enum(["single", "team"]).default("single"),
    teamName: z.string().trim().max(60, "Team name is too long").optional(),
  })
  .superRefine((data, ctx) => {
    if (data.playerType === "team" && !data.teamName?.trim()) {
      ctx.addIssue({
        code: "custom",
        path: ["teamName"],
        message: "Team name is required for team participation",
      });
    }
  });

export const loginSchema = z.object({
  email: emailSchema,
  password: z.string().min(1, "Password is required").max(128),
});

export const objectIdSchema = z
  .string()
  .refine((val) => mongoose.Types.ObjectId.isValid(val), "Invalid identifier");

export const submitFlagSchema = z.object({
  challengeId: objectIdSchema,
  flag: z
    .string()
    .trim()
    .min(1, "Flag is required")
    .max(500, "Flag is too long"),
});

export const hintRequestSchema = z.object({
  challengeId: objectIdSchema,
  hintIndex: z.number().int().min(0).max(2),
});

export const extraLoginSchema = z.object({
  username: z.string().trim().min(1, "Operative ID is required").max(100),
  password: z.string().min(1, "Passphrase is required").max(128),
});

export async function parseJsonBody(req, schema) {
  let body;
  try {
    body = await req.json();
  } catch {
    return { ok: false, message: "Invalid JSON payload" };
  }

  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    const firstIssue = parsed.error.issues?.[0];
    return {
      ok: false,
      message: firstIssue?.message || "Invalid input",
    };
  }

  return { ok: true, data: parsed.data };
}
