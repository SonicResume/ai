import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const service = String(body.service || "").trim();
    const price = Number(body.price || 0);
    const quantity = Number(body.quantity || 1);
    const name = String(body.name || "").trim();
    const email = String(body.email || "").trim();
    const phone = String(body.phone || "").trim();
    const notes = String(body.notes || "").trim();

    if (!service || !price || !name || !email) {
      return NextResponse.json(
        {
          success: false,
          error:
            "Please enter your name and email and make sure an order is selected.",
        },
        { status: 400 }
      );
    }

    // USE YOUR EXISTING .env VARIABLES
    const emailUser = process.env.EMAIL_USER;
    const emailPass = process.env.EMAIL_PASS;

    if (!emailUser || !emailPass) {
      console.error("EMAIL_USER or EMAIL_PASS is missing.");

      return NextResponse.json(
        {
          success: false,
          error: "Email is not configured on the server.",
        },
        { status: 500 }
      );
    }

    const total = price * quantity;

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: emailUser,
        pass: emailPass,
      },
    });

    await transporter.sendMail({
      from: emailUser,
      to: emailUser,
      replyTo: email,

      subject: `NEW ORDER - ${service} - $${total.toFixed(2)}`,

      text: `
NEW ORDER
==============================

SERVICE:
${service}

UNIT PRICE:
$${price.toFixed(2)}

QUANTITY:
${quantity}

TOTAL:
$${total.toFixed(2)}

CUSTOMER:
${name}

CUSTOMER EMAIL:
${email}

PHONE:
${phone || "Not provided"}

NOTES:
${notes || "None"}

==============================
`,
    });

    return NextResponse.json({
      success: true,
      message: "Order sent successfully.",
    });
  } catch (error) {
    console.error("ORDER ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        error: "Unable to send the order.",
      },
      { status: 500 }
    );
  }
}