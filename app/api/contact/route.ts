import { NextResponse } from "next/server";
import { transporter } from "@/lib/mailer";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const { name, email, message } = body;

    if (!email || !message) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: "lubeliafrag@gmail.com",
      subject: `New Contact Message${name ? ` from ${name}` : ""}`,
      text: `
Name: ${name || "N/A"}
Email: ${email}

Message:
${message}
      `,
    });

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Email error:", err);

    return NextResponse.json(
      { error: "Failed to send email" },
      { status: 500 }
    );
  }
}
