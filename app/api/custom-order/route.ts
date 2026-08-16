import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const name = String(body.name || "").trim();
    const email = String(body.email || "").trim();
    const phone = String(body.phone || "").trim();
    const service = String(body.service || "").trim();
    const details = String(body.details || "").trim();
    const instructions = String(body.instructions || "").trim();
    const quantity = Number(body.quantity || 1);

    if (!name || !email || !service) {
      return NextResponse.json(
        {
          success: false,
          error: "Please complete your name, email, and service.",
        },
        { status: 400 }
      );
    }

    const gmailUser = process.env.EMAIL_USER;
    const gmailPassword = process.env.EMAIL_PASS;

    if (!gmailUser || !gmailPassword) {
      console.error("EMAIL_USER or EMAIL_PASS is missing.");
      return NextResponse.json(
        {
          success: false,
          error: "Gmail is not configured.",
        },
        { status: 500 }
      );
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: gmailUser,
        pass: gmailPassword,
      },
    });

    await transporter.sendMail({
      from: gmailUser,
      to: gmailUser,
      replyTo: email,
      subject: `CUSTOM ORDER - ${service}`,

      text: `
NEW CUSTOM ORDER
==============================

SERVICE:
${service}

CUSTOMER:
${name}

EMAIL:
${email}

PHONE:
${phone || "Not provided"}

QUANTITY:
${quantity}

DETAILS:
${details || "None provided"}

SPECIAL INSTRUCTIONS:
${instructions || "None provided"}

==============================
`,
    });

    return NextResponse.json({
      success: true,
    });
  } catch (error) {
    console.error("CUSTOM ORDER ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        error: "Unable to send the custom order.",
      },
      { status: 500 }
    );
  }
}