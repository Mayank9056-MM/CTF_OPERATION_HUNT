import { CTFRegistrationEmail } from "@/components/email-template";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request) {
  try {
    const body = await request.json();
    const { firstName, username, email, playerType, teamName } = body;

    // Validate required fields
    if (!firstName || !username || !email) {
      return Response.json(
        { error: "Missing required fields" },
        { status: 400 },
      );
    }

    // Get website URL from environment variable
    const websiteUrl =
      process.env.NEXT_PUBLIC_WEBSITE_URL || "http://localhost:3000";

    // Send email
    const { data, error } = await resend.emails.send({
      from: "OSINT CTF <onboarding@resend.dev>",
      to: [email],
      subject:
        "✓ Registration Confirmed - OSINT CTF 2025 | The Osama Bin Laden Hunt",
      react: CTFRegistrationEmail({
        firstName,
        username,
        email,
        playerType: playerType || "player",
        teamName: teamName || null,
        websiteUrl,
      }),
    });

    if (error) {
      console.error("Resend error:", error);
      return Response.json({ error }, { status: 500 });
    }

    return Response.json(
      {
        success: true,
        message: "Registration email sent successfully",
        data,
      },
      { status: 200 },
    );
  } catch (error) {
    console.error("Email send error:", error);
    return Response.json({ error: "Failed to send email" }, { status: 500 });
  }
}
