import { NextResponse } from "next/server";
import Stripe from "stripe";

export const runtime = "nodejs";

const stripeKey = process.env.STRIPE_SECRET_KEY;

if (!stripeKey) {
  throw new Error("STRIPE_SECRET_KEY is missing");
}

const stripe = new Stripe(stripeKey);

type Service =
  | "Voice"
  | "Video"
  | "Music"
  | "SFX"
  | "Images"
  | "3D"
  | "Production"
  | "Content"
  | "Design";

const fixedPrices: Record<Service, number> = {
  Voice: 19.99,
  Video: 59.99,
  Music: 29.99,
  SFX: 19.99,
  Images: 29.99,
  "3D": 79.99,
  Production: 99.99,
  Content: 39.99,
  Design: 44.99,
};

const validServices: Service[] = [
  "Voice",
  "Video",
  "Music",
  "SFX",
  "Images",
  "3D",
  "Production",
  "Content",
  "Design",
];

const validQuantities = [1, 2, 3, 5, 10];

function fail(message: string, status = 400) {
  return NextResponse.json(
    {
      ok: false,
      error: message,
    },
    { status }
  );
}

function voicePrice(script: string) {
  const words = script.trim()
    ? script.trim().split(/\s+/).length
    : 0;

  const minutes = Math.max(
    1,
    Math.ceil(words / 150)
  );

  if (minutes <= 1) return 19.99;
  if (minutes <= 3) return 29.99;
  if (minutes <= 5) return 39.99;
  if (minutes <= 10) return 59.99;
  if (minutes <= 15) return 79.99;
  if (minutes <= 30) return 119.99;

  return 179.99;
}

function addMetadataChunks(
  metadata: Record<string, string>,
  name: string,
  value: string
) {
  const chunkSize = 450;

  if (!value) {
    metadata[`${name}_0`] = "";
    return;
  }

  let index = 0;

  for (
    let position = 0;
    position < value.length;
    position += chunkSize
  ) {
    metadata[`${name}_${index}`] =
      value.slice(
        position,
        position + chunkSize
      );

    index++;
  }
}

export async function POST(request: Request) {
  try {
    let body: any;

    try {
      body = await request.json();
    } catch {
      return fail(
        "Invalid checkout request."
      );
    }

    const {
      service,
      product,
      productSrc,
      customerName,
      customerEmail,
      projectTitle,
      script,
      instructions,
      quantity,
    } = body;

    // -----------------------------------------
    // SERVICE
    // -----------------------------------------

    if (
      typeof service !== "string" ||
      !validServices.includes(
        service as Service
      )
    ) {
      return fail(
        "Please select a valid service."
      );
    }

    const selectedService =
      service as Service;

    // -----------------------------------------
    // CUSTOMER
    // -----------------------------------------

    if (
      typeof customerName !== "string" ||
      !customerName.trim()
    ) {
      return fail(
        "Please enter your name."
      );
    }

    if (
      typeof customerEmail !== "string" ||
      !customerEmail.trim() ||
      !customerEmail.includes("@")
    ) {
      return fail(
        "Please enter a valid email address."
      );
    }

    if (
      typeof projectTitle !== "string" ||
      !projectTitle.trim()
    ) {
      return fail(
        "Please enter a project title."
      );
    }

    if (
      typeof instructions !== "string" ||
      !instructions.trim()
    ) {
      return fail(
        "Please enter your instructions."
      );
    }

    // -----------------------------------------
    // QUANTITY
    // -----------------------------------------

    const safeQuantity = Number(quantity);

    if (
      !validQuantities.includes(
        safeQuantity
      )
    ) {
      return fail(
        "Invalid quantity."
      );
    }

    // -----------------------------------------
    // SELECTED PRODUCT / REFERENCE
    // -----------------------------------------

    const servicesRequiringSelection = [
      "Voice",
      "Video",
      "Music",
      "SFX",
      "Images",
    ];

    if (
      servicesRequiringSelection.includes(
        selectedService
      )
    ) {
      if (
        typeof product !== "string" ||
        !product.trim()
      ) {
        return fail(
          `Please select a ${selectedService}.`
        );
      }

      if (
        typeof productSrc !== "string" ||
        !productSrc.trim()
      ) {
        return fail(
          `Please select a ${selectedService}.`
        );
      }
    }

    // -----------------------------------------
    // VOICE SCRIPT
    // -----------------------------------------

    if (
      selectedService === "Voice"
    ) {
      if (
        typeof script !== "string" ||
        !script.trim()
      ) {
        return fail(
          "Please enter what you want the selected voice to say."
        );
      }
    }

    // -----------------------------------------
    // SERVER-SIDE PRICE
    // -----------------------------------------
    // NEVER trust the price sent by the browser.

    let unitPrice: number;

    if (
      selectedService === "Voice"
    ) {
      unitPrice = voicePrice(
        typeof script === "string"
          ? script
          : ""
      );
    } else {
      unitPrice =
        fixedPrices[selectedService];
    }

    const total =
      Math.round(
        unitPrice *
          safeQuantity *
          100
      ) / 100;

    // -----------------------------------------
    // STRIPE METADATA
    // -----------------------------------------

    const metadata: Record<
      string,
      string
    > = {
      order_type:
        "creative_production",

      service:
        selectedService,

      product:
        typeof product === "string"
          ? product
          : "",

      product_src:
        typeof productSrc === "string"
          ? productSrc
          : "",

      customer_name:
        customerName.trim(),

      customer_email:
        customerEmail
          .trim()
          .toLowerCase(),

      project_title:
        projectTitle.trim(),

      quantity:
        String(safeQuantity),

      unit_price:
        unitPrice.toFixed(2),

      total:
        total.toFixed(2),
    };

    addMetadataChunks(
      metadata,
      "script",
      typeof script === "string"
        ? script
        : ""
    );

    addMetadataChunks(
      metadata,
      "instructions",
      instructions
    );

    // -----------------------------------------
    // WEBSITE URL
    // -----------------------------------------

    const origin =
      request.headers.get("origin") ||
      process.env.NEXT_PUBLIC_SITE_URL ||
      "http://localhost:3000";

    // -----------------------------------------
    // STRIPE CHECKOUT
    // -----------------------------------------

    const session =
      await stripe.checkout.sessions.create(
        {
          mode: "payment",

          currency: undefined,

          customer_email:
            customerEmail
              .trim()
              .toLowerCase(),

          client_reference_id:
            `creative-${Date.now()}`,

          metadata,

          line_items: [
            {
              price_data: {
                currency: "cad",

                unit_amount:
                  Math.round(
                    unitPrice * 100
                  ),

                product_data: {
                  name:
                    `${selectedService} Production`,

                  description:
                    product
                      ? `${product} — custom production order`
                      : `Custom ${selectedService} production`,
                },
              },

              quantity:
                safeQuantity,
            },
          ],

          success_url:
            `${origin}/success?session_id={CHECKOUT_SESSION_ID}`,

          cancel_url:
            `${origin}/?checkout=cancelled`,

          billing_address_collection:
            "auto",

          allow_promotion_codes:
            true,

          submit_type: "pay",

          custom_text: {
            submit: {
              message:
                "Your order will be produced according to your instructions after payment.",
            },
          },
        }
      );

    // -----------------------------------------
    // RETURN JSON
    // -----------------------------------------

    if (!session.url) {
      return fail(
        "Stripe did not return a checkout URL.",
        500
      );
    }

    return NextResponse.json({
      ok: true,
      url: session.url,
      sessionId: session.id,
    });
  } catch (error) {
    console.error(
      "CHECKOUT ERROR:",
      error
    );

    return NextResponse.json(
      {
        ok: false,
        error:
          error instanceof Error
            ? error.message
            : "Checkout failed.",
      },
      { status: 500 }
    );
  }
}
