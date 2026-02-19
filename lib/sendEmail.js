import nodemailer from "nodemailer";

export async function sendWelcomeEmail(
  to,
  firstName,
  username,
  email,
  playerType,
  teamName,
  websiteUrl,
) {
  try {
    const teamSection = teamName
      ? `
    <div class="detail-row">
      <span class="detail-label">Team Name:</span>
      <span class="detail-value">${teamName}</span>
    </div>
  `
      : "";

    const playerTypeText = playerType === "team" ? "👥 Team" : "👤 Individual";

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
}
.header {
  text-align: center;
  padding: 20px;
  border-bottom: 2px solid #22c55e;
}
.logo {
  font-size: 32px;
  font-weight: bold;
  color: #22c55e;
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
}
.button {
  display: inline-block;
  padding: 10px 20px;
  background: #22c55e;
  color: #000;
  text-decoration: none;
  font-weight: bold;
  margin: 10px 5px;
}
.footer {
  text-align: center;
  font-size: 12px;
  margin-top: 20px;
  color: #999;
}
</style>
</head>

<body>
<div class="container">

<div class="header">
  <div class="logo">OSINT CTF</div>
</div>

<div class="content">

<h2>Welcome ${firstName}! 🎉</h2>

<p>You have successfully registered for OSINT CTF 2025.</p>

<div class="info-box">
  <div class="detail-row">
    <span>Name:</span>
    <span>${firstName}</span>
  </div>
  <div class="detail-row">
    <span>Username:</span>
    <span>${username}</span>
  </div>
  <div class="detail-row">
    <span>Email:</span>
    <span>${email}</span>
  </div>
  <div class="detail-row">
    <span>Player Type:</span>
    <span>${playerTypeText}</span>
  </div>
  ${teamSection}
</div>

<p><strong>Event Date:</strong> February 26, 2025</p>
<p><strong>Start Time:</strong> 9:00 AM IST</p>
<p><strong>Duration:</strong> 48 Hours</p>

<div style="text-align:center;">
  <a href="${websiteUrl}/login" class="button">Login</a>
  <a href="${websiteUrl}/rules" class="button">View Rules</a>
</div>

<div class="footer">
  H.V.P.M College of Engineering<br/>
  OSINT CTF 2025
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
      from: `"OSINT CTF" <${process.env.EMAIL_USER}>`,
      to,
      subject: "Welcome to OSINT CTF 🕵️‍♂️",
      html: htmlContent,
    });

    console.log("Email sent successfully");
  } catch (error) {
    console.log("Email error:", error);
  }
}
