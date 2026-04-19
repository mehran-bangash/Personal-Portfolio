import { NextRequest, NextResponse } from "next/server";
// ============================================================
// CONTACT FORM API ROUTE
// ============================================================
// ANSWER TO YOUR QUESTION (#4):
// When someone fills the contact form and clicks "Send Message",
// this API route runs on the server. It sends the message as an
// EMAIL directly to: mehranbangash46@gmail.com
//
// HOW TO ACTIVATE EMAIL SENDING:
// 1. Run: npm install nodemailer @types/nodemailer
// 2. Create a .env.local file with:
//    EMAIL_USER=your.gmail@gmail.com
//    EMAIL_PASS=your_gmail_app_password   ← NOT your real password
//    (Get App Password: Google Account → Security → 2-Step → App Passwords)
// 3. Uncomment the nodemailer block below and delete the mock block
// ============================================================

import nodemailer from "nodemailer";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, email, subject, message } = body;

    if (!name || !email || !subject || !message) {
      return NextResponse.json({ error: "All fields are required." }, { status: 400 });
    }

    //── UNCOMMENT THIS BLOCK TO ACTIVATE REAL EMAIL ──────────
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });
    
    await transporter.sendMail({
      from: `"Portfolio Contact" <${process.env.EMAIL_USER}>`,
      to: "mehranbangash46@gmail.com",
      replyTo: email,
      subject: `[Portfolio] ${subject}`,
      html: `
        <div style="font-family:sans-serif;max-width:600px;margin:auto;padding:24px">
          <h2 style="color:#06b6d4">New message from your portfolio</h2>
          <table style="width:100%;border-collapse:collapse">
            <tr><td style="padding:8px;font-weight:bold;color:#64748b">Name</td><td style="padding:8px">${name}</td></tr>
            <tr><td style="padding:8px;font-weight:bold;color:#64748b">Email</td><td style="padding:8px">${email}</td></tr>
            <tr><td style="padding:8px;font-weight:bold;color:#64748b">Subject</td><td style="padding:8px">${subject}</td></tr>
          </table>
          <div style="margin-top:16px;padding:16px;background:#f8fafc;border-radius:8px">
            <p style="font-weight:bold;color:#64748b;margin-bottom:8px">Message:</p>
            <p style="white-space:pre-wrap">${message}</p>
          </div>
        </div>
      `,
    });
   

    // Mock success (remove once nodemailer is set up)
    console.log("📧 Contact form submission:", { name, email, subject, message });

    return NextResponse.json({
      success: true,
      message: "Message received! I'll get back to you within 24 hours.",
    });
  } catch (error) {
    console.error("Contact API error:", error);
    return NextResponse.json({ error: "Something went wrong. Please try again." }, { status: 500 });
  }
}
