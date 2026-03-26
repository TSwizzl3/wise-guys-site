import nodemailer from "nodemailer";
import { NextResponse } from "next/server";

type ContactPayload = {
  name?: string;
  phone?: string;
  email?: string;
  timeline?: string;
  job?: string;
};

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;

    const name = body.name?.trim() || "";
    const phone = body.phone?.trim() || "";
    const email = body.email?.trim() || "";
    const timeline = body.timeline?.trim() || "";
    const job = body.job?.trim() || "";

    if (!name || !phone || !email || !job) {
      return NextResponse.json(
        {
          ok: false,
          message: "Name, phone, email, and job description are required.",
        },
        { status: 400 }
      );
    }

    const host = process.env.SMTP_HOST;
    const port = Number(process.env.SMTP_PORT || "587");
    const user = process.env.SMTP_USER;
    const pass = process.env.SMTP_PASS;
    const secure = process.env.SMTP_SECURE === "true";

    if (!host || !user || !pass) {
      return NextResponse.json(
        {
          ok: false,
          message: "Email service is not configured yet. Add your SMTP environment variables.",
        },
        { status: 500 }
      );
    }

    const transporter = nodemailer.createTransport({
      host,
      port,
      secure,
      auth: {
        user,
        pass,
      },
    });

    const subject = `New Wise Guys Website Request from ${name}`;

    const text = [
      `New website contact request`,
      ``,
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Email: ${email}`,
      `Time Frame Needed: ${timeline || "Not provided"}`,
      ``,
      `Job Description:`,
      `${job}`,
    ].join("\n");

    const html = `
      <div style="font-family: Arial, Helvetica, sans-serif; line-height: 1.6; color: #111;">
        <h2>New website contact request</h2>
        <p><strong>Name:</strong> ${escapeHtml(name)}</p>
        <p><strong>Phone:</strong> ${escapeHtml(phone)}</p>
        <p><strong>Email:</strong> ${escapeHtml(email)}</p>
        <p><strong>Time Frame Needed:</strong> ${escapeHtml(timeline || "Not provided")}</p>
        <p><strong>Job Description:</strong></p>
        <p>${escapeHtml(job).replace(/\n/g, "<br />")}</p>
      </div>
    `;

    await transporter.sendMail({
      from: process.env.CONTACT_FROM_EMAIL || user,
      to:
        process.env.CONTACT_TO_EMAILS ||
        "RobertA@wiseguyses.com,brandy@wiseguyses.com",
      replyTo: email,
      subject,
      text,
      html,
    });

    return NextResponse.json({
      ok: true,
      message: "Message sent successfully.",
    });
  } catch (error) {
    console.error("Contact form error:", error);

    return NextResponse.json(
      {
        ok: false,
        message: "Something went wrong while sending your message.",
      },
      { status: 500 }
    );
  }
}

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}