import path from "path";
import fs from "fs/promises";
import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import { getUserFromToken } from "@/lib/getUserFromToken";
import { getEventStatus } from "@/lib/getEventStatus";
import Challenge from "@/models/challenge.models";
import userProgress from "@/models/userProgress.models";
import { computeChallengeAccess } from "@/lib/challengeAccess";

export const runtime = "nodejs";

const UPLOADS_DIR = path.resolve(process.cwd(), "private", "uploads");

const MIME_TYPES = {
  ".pdf": "application/pdf",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".zip": "application/zip",
  ".txt": "text/plain; charset=utf-8",
};

// Handle known filename alias in seedChallenges.js without altering asset bytes
const FILENAME_ALIASES = {
  "courier_travel_log.jpeg": "courier_travel_log .jpeg",
};

function sanitizeFilename(raw) {
  if (typeof raw !== "string" || !raw.length) return null;
  let decoded;
  try {
    decoded = decodeURIComponent(raw);
  } catch {
    return null;
  }
  if (
    decoded.includes("\0") ||
    decoded.includes("/") ||
    decoded.includes("\\") ||
    decoded.includes("..")
  ) {
    return null;
  }
  const base = path.basename(decoded);
  if (base !== decoded || !/^[a-zA-Z0-9._ -]+$/.test(base)) {
    return null;
  }
  return base;
}

export async function GET(req, context) {
  try {
    const params = await context.params;
    const requestedName = sanitizeFilename(params?.filename);

    if (!requestedName) {
      return NextResponse.json(
        { success: false, message: "Invalid file path" },
        { status: 400 },
      );
    }

    await connectDB();

    const user = await getUserFromToken(req);
    if (!user) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 },
      );
    }

    const isAdmin = user.role === "admin";
    if (!isAdmin) {
      const status = await getEventStatus();
      if (status !== "LIVE") {
        return NextResponse.json(
          { success: false, message: "Event not live" },
          { status: 403 },
        );
      }

      const allChallenges = await Challenge.find({ isActive: true })
        .select("section sectionOrder unlockType imageUrl pdfUrl files")
        .lean();

      const aliasName = FILENAME_ALIASES[requestedName];
      const candidateUrls = new Set([`/uploads/${requestedName}`]);
      if (aliasName) {
        candidateUrls.add(`/uploads/${aliasName}`);
      }
      // Also match trimmed/spaced variant if DB points to the spaced name
      const reverseEntry = Object.entries(FILENAME_ALIASES).find(
        ([, val]) => val === requestedName,
      );
      if (reverseEntry) {
        candidateUrls.add(`/uploads/${reverseEntry[0]}`);
      }

      const ownerChallenge = allChallenges.find((c) => {
        const urls = [
          ...(Array.isArray(c.imageUrl) ? c.imageUrl : []),
          ...(c.pdfUrl ? [c.pdfUrl] : []),
          ...(Array.isArray(c.files) ? c.files.map((f) => f?.url) : []),
        ].filter(Boolean);
        return urls.some((u) => candidateUrls.has(u));
      });

      if (!ownerChallenge) {
        return NextResponse.json(
          { success: false, message: "File not found" },
          { status: 404 },
        );
      }

      const progressList = await userProgress
        .find({ userId: user._id })
        .lean();
      const { unlockedIds } = computeChallengeAccess(
        allChallenges,
        progressList,
      );

      if (!unlockedIds.has(ownerChallenge._id.toString())) {
        return NextResponse.json(
          { success: false, message: "Challenge is locked" },
          { status: 403 },
        );
      }
    }

    // Resolve real file path inside private/uploads
    const diskCandidates = [
      requestedName,
      ...(FILENAME_ALIASES[requestedName]
        ? [FILENAME_ALIASES[requestedName]]
        : []),
    ];

    let resolvedPath = null;
    let resolvedName = null;
    for (const candidate of diskCandidates) {
      const fullPath = path.resolve(UPLOADS_DIR, candidate);
      if (!fullPath.startsWith(UPLOADS_DIR + path.sep)) {
        continue;
      }
      try {
        await fs.access(fullPath);
        resolvedPath = fullPath;
        resolvedName = candidate;
        break;
      } catch {
        // try next candidate
      }
    }

    if (!resolvedPath || !resolvedName) {
      return NextResponse.json(
        { success: false, message: "File not found" },
        { status: 404 },
      );
    }

    const buffer = await fs.readFile(resolvedPath);
    const ext = path.extname(resolvedName).toLowerCase();
    const contentType = MIME_TYPES[ext] || "application/octet-stream";
    const disposition = ext === ".zip" ? "attachment" : "inline";
    const downloadName = resolvedName.replace(/\s+\./g, ".");

    return new NextResponse(buffer, {
      status: 200,
      headers: {
        "Content-Type": contentType,
        "Content-Length": String(buffer.byteLength),
        "Content-Disposition": `${disposition}; filename="${downloadName}"`,
        "Cache-Control": "private, no-store, max-age=0",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch (error) {
    console.error("File serve error:", error);
    return NextResponse.json(
      { success: false, message: "Server error" },
      { status: 500 },
    );
  }
}
