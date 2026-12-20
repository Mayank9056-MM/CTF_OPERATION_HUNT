import nodemailer from "nodemailer";
import { SITE_CONFIG } from "./siteConfig";

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function safeBaseUrl(rawUrl) {
  try {
    const parsed = new URL(rawUrl || SITE_CONFIG.url);
    if (parsed.protocol === "http:" || parsed.protocol === "https:") {
      return parsed.origin;
    }
  } catch {
    // ignore malformed URL
  }
  return SITE_CONFIG.url;
}

export async function sendWelcomeEmail(
  to,
  firstName,
  username,
  email,
  playerType,
  teamName,
  websiteUrl,
) {
  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
    return;
  }

  try {
    const safeFirstName = escapeHtml(firstName);
    const safeUsername = escapeHtml(username);
    const safeEmail = escapeHtml(email);
    const safeTeamName = teamName ? escapeHtml(teamName) : "";
    const safeUrl = safeBaseUrl(websiteUrl);

    const teamSection = safeTeamName
      ? `
    <div class="detail-row">
      <span class="detail-label">Team Name:</span>
      <span class="detail-value">${safeTeamName}</span>
    </div>
  `
      : "";

    const playerTypeText = playerType === "team" ? "Team" : "Individual";

    const htmlContent = `
<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8" />
<style>
body {
  margin: 0;
  padding: 0;
  font-family: monospace;
  background-color: #020617;
}
.container {
  max-width: 600px;
  margin: 0 auto;
  background-color: #0a0a0a;
  padding: 20px;
  border: 1px solid #14532d;
}
.header {
  text-align: center;
  padding: 20px;
  border-bottom: 2px solid #22c55e;
}
.logo {
  font-size: 28px;
  font-weight: bold;
  letter-spacing: 6px;
  color: #f8fafc;
}
.sub {
  font-size: 12px;
  letter-spacing: 3px;
  color: #22c55e;
  margin-top: 6px;
}
.content {
  padding: 20px;
  color: #86efac;
}
.info-box {
  border: 1px solid #22c55e;
  padding: 15px;
  margin: 15px 0;
}
.detail-row {
  display: flex;
  justify-content: space-between;
  padding: 5px 0;
  gap: 12px;
}
.button {
  display: inline-block;
  padding: 10px 20px;
  background: #22c55e;
  color: #020617;
  text-decoration: none;
  font-weight: bold;
  margin: 10px 5px;
}
.button-alt {
  background: #f97316;
}
.footer {
  text-align: center;
  font-size: 12px;
  margin-top: 20px;
  color: #94a3b8;
}
</style>
</head>

<body>
<div class="container">

<div class="header">
  <div class="logo">CTF HUNT</div>
  <div class="sub">OSINT // OPERATION HUNT</div>
</div>

<div class="content">

<h2>Welcome ${safeFirstName}!</h2>

<p>You have successfully registered for ${escapeHtml(SITE_CONFIG.eventName)}.</p>

<div class="info-box">
  <div class="detail-row">
    <span>Name:</span>
    <span>${safeFirstName}</span>
  </div>
  <div class="detail-row">
    <span>Username:</span>
    <span>${safeUsername}</span>
  </div>
  <div class="detail-row">
    <span>Email:</span>
    <span>${safeEmail}</span>
  </div>
  <div class="detail-row">
    <span>Player Type:</span>
    <span>${playerTypeText}</span>
  </div>
  ${teamSection}
</div>

<p><strong>Event Date:</strong> ${escapeHtml(SITE_CONFIG.eventDateLabel)}</p>
<p><strong>Start Time:</strong> 9:00 AM IST</p>
<p><strong>Duration:</strong> ${escapeHtml(SITE_CONFIG.eventDurationLabel)}</p>

<div style="text-align:center;">
  <a href="${safeUrl}/login" class="button">Login</a>
  <a href="${safeUrl}/rules" class="button button-alt">View Rules</a>
</div>

<div class="footer">
  ${escapeHtml(SITE_CONFIG.organizer)}<br/>
  ${escapeHtml(SITE_CONFIG.eventName)}
</div>

</div>
</div>
</body>
</html>
`;

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    await transporter.sendMail({
      from: `"${SITE_CONFIG.name}" <${process.env.EMAIL_USER}>`,
      to,
      subject: `Welcome to ${SITE_CONFIG.fullTitle}`,
      html: htmlContent,
    });
  } catch (error) {
    console.error("Email error:", error?.message || error);
  }
}
