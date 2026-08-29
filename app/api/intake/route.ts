import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);
const OWNER_EMAIL = process.env.CONTACT_EMAIL || "baptistesteffon@gmail.com";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { fullName, phone, email, cityState, knowsScore, scoreRange, issues, otherIssue, primaryGoal } = body;

    if (!fullName || !email || !phone || !cityState) {
      return NextResponse.json(
        { error: "Name, email, phone, and city/state are required." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    const issueList = issues?.length
      ? [...issues, ...(otherIssue ? [`Other: ${otherIssue}`] : [])].join(", ")
      : "None selected";

    const ownerHtml = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #1e40af; margin-bottom: 8px;">New Client Intake</h2>
        <p style="color: #64748b; margin-bottom: 24px;">Submitted via the New Life Consulting intake form</p>

        <table style="width: 100%; border-collapse: collapse; margin-bottom: 24px;">
          <tr>
            <td style="padding: 12px 0; border-bottom: 1px solid #e2e8f0; color: #64748b; width: 160px;">Full Name</td>
            <td style="padding: 12px 0; border-bottom: 1px solid #e2e8f0; color: #1e293b; font-weight: 600;">${fullName}</td>
          </tr>
          <tr>
            <td style="padding: 12px 0; border-bottom: 1px solid #e2e8f0; color: #64748b;">Email</td>
            <td style="padding: 12px 0; border-bottom: 1px solid #e2e8f0; color: #1e293b;"><a href="mailto:${email}" style="color: #1e40af;">${email}</a></td>
          </tr>
          <tr>
            <td style="padding: 12px 0; border-bottom: 1px solid #e2e8f0; color: #64748b;">Phone</td>
            <td style="padding: 12px 0; border-bottom: 1px solid #e2e8f0; color: #1e293b;">${phone}</td>
          </tr>
          <tr>
            <td style="padding: 12px 0; border-bottom: 1px solid #e2e8f0; color: #64748b;">City & State</td>
            <td style="padding: 12px 0; border-bottom: 1px solid #e2e8f0; color: #1e293b;">${cityState}</td>
          </tr>
          <tr>
            <td style="padding: 12px 0; border-bottom: 1px solid #e2e8f0; color: #64748b;">Knows Credit Score</td>
            <td style="padding: 12px 0; border-bottom: 1px solid #e2e8f0; color: #1e293b;">${knowsScore || "Not specified"}</td>
          </tr>
          <tr>
            <td style="padding: 12px 0; border-bottom: 1px solid #e2e8f0; color: #64748b;">Score Range</td>
            <td style="padding: 12px 0; border-bottom: 1px solid #e2e8f0; color: #1e293b; font-weight: 600;">${scoreRange || "Not specified"}</td>
          </tr>
          <tr>
            <td style="padding: 12px 0; border-bottom: 1px solid #e2e8f0; color: #64748b;">Current Issues</td>
            <td style="padding: 12px 0; border-bottom: 1px solid #e2e8f0; color: #1e293b;">${issueList}</td>
          </tr>
          <tr>
            <td style="padding: 12px 0; color: #64748b;">Primary Goal</td>
            <td style="padding: 12px 0; color: #1e293b; font-weight: 600;">${primaryGoal || "Not specified"}</td>
          </tr>
        </table>
      </div>
    `;

    const clientHtml = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #1e40af; margin-bottom: 8px;">We Received Your Intake Form</h2>
        <p style="color: #64748b; margin-bottom: 24px;">Hi ${fullName.split(" ")[0]}, thank you for completing your client intake form with New Life Consulting.</p>

        <div style="background: #f8fafc; border-radius: 12px; padding: 20px; border: 1px solid #e2e8f0; margin-bottom: 24px;">
          <p style="color: #64748b; margin: 0 0 8px 0; font-size: 13px; text-transform: uppercase; letter-spacing: 0.05em;">What happens next</p>
          <p style="color: #1e293b; margin: 0; line-height: 1.6;">We&apos;ll review your information and reach out within 24 hours to discuss your credit situation and next steps.</p>
        </div>

        <div style="background: #f8fafc; border-radius: 12px; padding: 20px; border: 1px solid #e2e8f0; margin-bottom: 24px;">
          <p style="color: #64748b; margin: 0 0 8px 0; font-size: 13px; text-transform: uppercase; letter-spacing: 0.05em;">Your Summary</p>
          <table style="width: 100%; border-collapse: collapse;">
            <tr>
              <td style="padding: 6px 0; color: #64748b; width: 140px;">Score Range</td>
              <td style="padding: 6px 0; color: #1e293b; font-weight: 600;">${scoreRange || "Not specified"}</td>
            </tr>
            <tr>
              <td style="padding: 6px 0; color: #64748b;">Issues</td>
              <td style="padding: 6px 0; color: #1e293b;">${issueList}</td>
            </tr>
            <tr>
              <td style="padding: 6px 0; color: #64748b;">Primary Goal</td>
              <td style="padding: 6px 0; color: #1e293b; font-weight: 600;">${primaryGoal || "Not specified"}</td>
            </tr>
          </table>
        </div>

        <p style="color: #94a3b8; font-size: 13px; margin: 0;">New Life Consulting &mdash; Rebuild Your Credit. Reclaim Your Future.</p>
      </div>
    `;

    // Send to owner
    await resend.emails.send({
      from: "New Life Consulting <noreply@newlifeconsulting.com>",
      to: OWNER_EMAIL,
      replyTo: email,
      subject: `New Client Intake: ${fullName} — ${scoreRange || "Score N/A"} — ${primaryGoal || "Goal N/A"}`,
      html: ownerHtml,
    });

    // Send confirmation to client
    await resend.emails.send({
      from: "New Life Consulting <noreply@newlifeconsulting.com>",
      to: email,
      subject: "We Received Your Intake Form — New Life Consulting",
      html: clientHtml,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Intake form error:", error);
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
