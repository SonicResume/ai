import { NextResponse } from "next/server";
import Stripe from "stripe";
import nodemailer from "nodemailer";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const stripeSecretKey = process.env.STRIPE_SECRET_KEY;
const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

const gmailUser = process.env.GMAIL_USER;
const gmailAppPassword = process.env.GMAIL_APP_PASSWORD;
const orderEmail =
  process.env.ORDER_EMAIL || process.env.GMAIL_USER;

if (!stripeSecretKey) {
  throw new Error("STRIPE_SECRET_KEY is missing");
}

const stripe = new Stripe(stripeSecretKey);

function getMetadataChunks(
  metadata: Stripe.Metadata | null,
  name: string
): string {
  if (!metadata) return "";

  const parts: string[] = [];

  for (let i = 0; i < 100; i++) {
    const value = metadata[`${name}_${i}`];

    if (typeof value !== "string") {
      break;
    }

    parts.push(value);
  }

  return parts.join("");
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function createMailer() {
  if (!gmailUser) {
    throw new Error("GMAIL_USER is missing");
  }

  if (!gmailAppPassword) {
    throw new Error(
      "GMAIL_APP_PASSWORD is missing"
    );
  }

  return nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: gmailUser,
      pass: gmailAppPassword,
    },
  });
}

async function sendOrderEmail(
  session: Stripe.Checkout.Session
) {
  if (!orderEmail) {
    throw new Error("ORDER_EMAIL is missing");
  }

  const metadata = session.metadata;

  const service =
    metadata?.service || "Unknown Service";

  const product =
    metadata?.product || "Custom Project";

  const productSrc =
    metadata?.product_src || "";

  const customerName =
    metadata?.customer_name ||
    session.customer_details?.name ||
    "Unknown Customer";

  const customerEmail =
    metadata?.customer_email ||
    session.customer_details?.email ||
    "";

  const projectTitle =
    metadata?.project_title ||
    "Untitled Project";

  const quantity =
    metadata?.quantity || "1";

  const unitPrice =
    metadata?.unit_price || "0.00";

  const total =
    metadata?.total || "0.00";

  const script =
    getMetadataChunks(
      metadata,
      "script"
    );

  const instructions =
    getMetadataChunks(
      metadata,
      "instructions"
    );

  const paymentIntent =
    typeof session.payment_intent === "string"
      ? session.payment_intent
      : "";

  const orderDate =
    new Date().toLocaleString("en-CA", {
      dateStyle: "medium",
      timeStyle: "short",
    });

  const transporter =
    createMailer();

  const subject =
    `PAID ORDER — ${service} — ${projectTitle}`;

  const text = `
PAID CREATIVE STORE ORDER

================================
CUSTOMER
================================

Name:
${customerName}

Email:
${customerEmail}

================================
PROJECT
================================

Project Title:
${projectTitle}

Service:
${service}

Selected Product:
${product}

Reference:
${productSrc}

Quantity:
${quantity}

Unit Price:
$${unitPrice} CAD

TOTAL PAID:
$${total} CAD

================================
SCRIPT / PROJECT DETAILS
================================

${script || "None provided."}

================================
CUSTOMER INSTRUCTIONS
================================

${instructions || "None provided."}

================================
STRIPE
================================

Checkout Session:
${session.id}

Payment Intent:
${paymentIntent}

Payment Status:
${session.payment_status}

Order Received:
${orderDate}

================================
ACTION
================================

PAYMENT HAS BEEN RECEIVED.

This order is ready for production.
`;

  const html = `
<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<title>Paid Creative Store Order</title>
</head>

<body style="
  margin:0;
  padding:30px 15px;
  background:#f4f9fc;
  font-family:Arial,Helvetica,sans-serif;
  color:#173f5b;
">

<div style="
  max-width:760px;
  margin:0 auto;
  background:#ffffff;
  border:1px solid #d8e8f2;
  border-radius:18px;
  overflow:hidden;
">

<div style="
  padding:28px;
  background:linear-gradient(
    135deg,
    #087fe3,
    #23b7ff
  );
  color:white;
">

<div style="
  font-size:11px;
  font-weight:bold;
  letter-spacing:2px;
">
CREATIVE STORE
</div>

<h1 style="
  margin:8px 0 0;
  font-size:28px;
">
PAID ORDER
</h1>

<p style="
  margin:8px 0 0;
  opacity:.9;
">
Ready for production
</p>

</div>

<div style="padding:28px;">

<div style="
  padding:18px;
  margin-bottom:25px;
  background:#eaf8ef;
  border:1px solid #b7e2c4;
  border-radius:12px;
">

<div style="
  font-size:12px;
  font-weight:bold;
  color:#26743c;
">
PAYMENT CONFIRMED
</div>

<div style="
  margin-top:6px;
  font-size:28px;
  font-weight:bold;
  color:#176b35;
">
$${escapeHtml(total)} CAD
</div>

</div>

<h2 style="color:#087fe3;">
Customer
</h2>

<p>
<strong>Name:</strong>
${escapeHtml(customerName)}
</p>

<p>
<strong>Email:</strong>
${escapeHtml(customerEmail)}
</p>

<h2 style="color:#087fe3;">
Order
</h2>

<p>
<strong>Project:</strong>
${escapeHtml(projectTitle)}
</p>

<p>
<strong>Service:</strong>
${escapeHtml(service)}
</p>

<p>
<strong>Selected:</strong>
${escapeHtml(product)}
</p>

<p>
<strong>Quantity:</strong>
${escapeHtml(quantity)}
</p>

<p>
<strong>Unit Price:</strong>
$${escapeHtml(unitPrice)} CAD
</p>

${
  productSrc
    ? `
<h2 style="color:#087fe3;">
Selected Reference
</h2>

<div style="
  padding:15px;
  background:#eef8ff;
  border-radius:10px;
  word-break:break-all;
">
${escapeHtml(productSrc)}
</div>
`
    : ""
}

<h2 style="color:#087fe3;">
Script / Project Details
</h2>

<div style="
  padding:18px;
  background:#f7fbfd;
  border:1px solid #dcecf5;
  border-radius:12px;
  white-space:pre-wrap;
  line-height:1.6;
">
${escapeHtml(
  script || "None provided."
)}
</div>

<h2 style="color:#087fe3;">
Customer Instructions
</h2>

<div style="
  padding:18px;
  background:#f7fbfd;
  border:1px solid #dcecf5;
  border-radius:12px;
  white-space:pre-wrap;
  line-height:1.6;
">
${escapeHtml(
  instructions || "None provided."
)}
</div>

<hr style="
  margin:28px 0;
  border:0;
  border-top:1px solid #dcecf5;
">

<div style="
  font-size:12px;
  color:#69879b;
  line-height:1.7;
">

<strong>Stripe Checkout Session:</strong><br>
${escapeHtml(session.id)}

<br><br>

<strong>Payment Intent:</strong><br>
${escapeHtml(paymentIntent || "N/A")}

<br><br>

<strong>Payment Status:</strong><br>
${escapeHtml(session.payment_status)}

<br><br>

<strong>Order Received:</strong><br>
${escapeHtml(orderDate)}

</div>

</div>
</div>

</body>
</html>
`;

  await transporter.sendMail({
    from: `"Creative Store Orders" <${gmailUser}>`,
    to: orderEmail,
    replyTo: customerEmail || gmailUser,
    subject,
    text,
    html,
  });
}

export async function POST(
  request: Request
) {
  if (!webhookSecret) {
    console.error(
      "STRIPE_WEBHOOK_SECRET is missing"
    );

    return NextResponse.json(
      {
        ok: false,
        error:
          "STRIPE_WEBHOOK_SECRET is missing",
      },
      { status: 500 }
    );
  }

  const signature =
    request.headers.get(
      "stripe-signature"
    );

  if (!signature) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Missing Stripe signature",
      },
      { status: 400 }
    );
  }

  const rawBody =
    await request.text();

  let event: Stripe.Event;

  try {
    event =
      stripe.webhooks.constructEvent(
        rawBody,
        signature,
        webhookSecret
      );
  } catch (error) {
    console.error(
      "STRIPE WEBHOOK SIGNATURE ERROR:",
      error
    );

    return NextResponse.json(
      {
        ok: false,
        error:
          "Invalid Stripe webhook signature",
      },
      { status: 400 }
    );
  }

  console.log(
    "STRIPE WEBHOOK:",
    event.type
  );

  if (
    event.type ===
    "checkout.session.completed"
  ) {
    const session =
      event.data.object as Stripe.Checkout.Session;

    console.log(
      "CHECKOUT SESSION:",
      session.id
    );

    if (
      session.payment_status !==
      "paid"
    ) {
      console.log(
        "Payment not completed:",
        session.payment_status
      );

      return NextResponse.json({
        ok: true,
        paid: false,
      });
    }

    try {
      await sendOrderEmail(
        session
      );

      console.log(
        "ORDER EMAIL SENT:",
        session.id
      );
    } catch (error) {
      console.error(
        "ORDER EMAIL ERROR:",
        error
      );

      return NextResponse.json(
        {
          ok: false,
          error:
            "Payment received but Gmail notification failed.",
        },
        { status: 500 }
      );
    }
  }

  return NextResponse.json({
    ok: true,
    received: true,
  });
}
