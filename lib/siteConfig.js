const rawSiteUrl = (
  process.env.NEXT_PUBLIC_WEBSITE_URL || "https://ctf-hunt.vercel.app"
)
  .trim()
  .replace(/\/+$/, "");

let normalizedSiteUrl = "https://ctf-hunt.vercel.app";
try {
  const parsed = new URL(rawSiteUrl);
  if (parsed.protocol === "http:" || parsed.protocol === "https:") {
    normalizedSiteUrl = parsed.origin;
  }
} catch {
  // Keep safe fallback if env var is malformed
}

export const SITE_CONFIG = {
  name: "CTF Hunt",
  shortName: "CTF Hunt",
  fullTitle: "CTF Hunt — OSINT Operation Hunt 2026",
  tagline: "OSINT // OPERATION HUNT",
  subtitle: "THE OSAMA BIN LADEN HUNT",
  eventName: "OSINT CTF 2026",
  eventDateLabel: "February 26, 2026",
  eventStartISO: "2026-02-26T09:00:00+05:30",
  eventEndISO: "2026-02-26T12:00:00+05:30",
  eventDurationLabel: "3 Hours",
  challengeCount: 12,
  organizer: "H.V.P.M. College of Engineering",
  location: "Amravati, Maharashtra, India",
  contactEmail: "ctf@hvpm.edu.in",
  url: normalizedSiteUrl,
  ogImage: "/og-image.png",
  description:
    "A story-driven, three-phase Open Source Intelligence (OSINT) Capture The Flag platform by H.V.P.M. College of Engineering. Track digital footprints, inspect forensics artifacts, decode archives, and compete on a live leaderboard.",
  keywords: [
    "CTF Hunt",
    "OSINT CTF",
    "OSINT CTF 2026",
    "Operation Hunt",
    "Capture The Flag",
    "Cybersecurity Competition",
    "Open Source Intelligence",
    "Digital Forensics",
    "GeoINT",
    "Steganography",
    "HVPM College of Engineering",
    "Amravati CTF",
  ],
};
