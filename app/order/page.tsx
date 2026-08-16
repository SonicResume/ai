"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

function OrderPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const service = searchParams.get("service") || "";
  const price = Number(searchParams.get("price") || "0");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [notes, setNotes] = useState("");

  const [sending, setSending] = useState(false);
  const [message, setMessage] = useState("");

  const total = useMemo(
    () => price * quantity,
    [price, quantity]
  );

  useEffect(() => {
    if (!service || !price) {
      router.replace("/pricing");
    }
  }, [service, price, router]);

  async function submitOrder(e: React.FormEvent) {
    e.preventDefault();

    setSending(true);
    setMessage("");

    try {
      const response = await fetch("/api/order", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          service,
          price,
          quantity,
          total,
          name,
          email,
          phone,
          notes,
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.error || "Order could not be sent."
        );
      }

      setMessage(
        "Order received. We will contact you shortly."
      );

      setName("");
      setEmail("");
      setPhone("");
      setNotes("");
      setQuantity(1);
    } catch (error) {
      console.error(error);

      setMessage(
        "The order could not be sent. Please try again."
      );
    } finally {
      setSending(false);
    }
  }

  return (
    <main
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(180deg,#031a31 0%,#07385f 45%,#f5fbff 100%)",
        padding: "70px 20px",
        color: "#102f49",
      }}
    >
      <div
        style={{
          maxWidth: 760,
          margin: "0 auto",
        }}
      >
        <button
          type="button"
          onClick={() => router.back()}
          style={{
            border: 0,
            background: "transparent",
            color: "#fff",
            fontWeight: 800,
            cursor: "pointer",
            marginBottom: 18,
          }}
        >
          ← Back
        </button>

        <div
          style={{
            background: "#fff",
            borderRadius: 24,
            padding: "30px",
            boxShadow:
              "0 25px 70px rgba(0,0,0,.25)",
          }}
        >
          <div
            style={{
              color: "#087fe3",
              fontSize: 11,
              fontWeight: 900,
              letterSpacing: 2,
            }}
          >
            PLACE YOUR ORDER
          </div>

          <h1
            style={{
              margin: "8px 0 5px",
              fontSize: 38,
            }}
          >
            Order Details
          </h1>

          <p
            style={{
              color: "#6d8798",
              marginBottom: 28,
            }}
          >
            Complete the form below and submit
            your order. The selected service and
            price are already attached.
          </p>

          <div
            style={{
              background: "#f1f8fd",
              border: "1px solid #d7eaf5",
              borderRadius: 16,
              padding: 20,
              marginBottom: 25,
            }}
          >
            <div
              style={{
                color: "#71899a",
                fontSize: 11,
                fontWeight: 900,
                letterSpacing: 1,
              }}
            >
              SELECTED SERVICE
            </div>

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                gap: 15,
                marginTop: 8,
                flexWrap: "wrap",
              }}
            >
              <strong style={{ fontSize: 21 }}>
                {service}
              </strong>

              <strong
                style={{
                  color: "#087fe3",
                  fontSize: 24,
                }}
              >
                ${price.toFixed(2)}
              </strong>
            </div>
          </div>

          <form onSubmit={submitOrder}>
            <label style={labelStyle}>
              Full Name
            </label>

            <input
              required
              value={name}
              onChange={(e) =>
                setName(e.target.value)
              }
              placeholder="Your full name"
              style={inputStyle}
            />

            <label style={labelStyle}>
              Email
            </label>

            <input
              required
              type="email"
              value={email}
              onChange={(e) =>
                setEmail(e.target.value)
              }
              placeholder="you@example.com"
              style={inputStyle}
            />

            <label style={labelStyle}>
              Phone
            </label>

            <input
              value={phone}
              onChange={(e) =>
                setPhone(e.target.value)
              }
              placeholder="Phone number"
              style={inputStyle}
            />

            <label style={labelStyle}>
              Quantity
            </label>

            <select
              value={quantity}
              onChange={(e) =>
                setQuantity(Number(e.target.value))
              }
              style={inputStyle}
            >
              <option value={1}>1</option>
              <option value={2}>2</option>
              <option value={3}>3</option>
              <option value={4}>4</option>
              <option value={5}>5</option>
            </select>

            <label style={labelStyle}>
              Order Notes
            </label>

            <textarea
              value={notes}
              onChange={(e) =>
                setNotes(e.target.value)
              }
              placeholder="Anything we should know about this order?"
              rows={5}
              style={{
                ...inputStyle,
                resize: "vertical",
              }}
            />

            <div
              style={{
                marginTop: 25,
                padding: 20,
                borderRadius: 16,
                background: "#082f4f",
                color: "#fff",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <span style={{ fontWeight: 800 }}>
                Order Total
              </span>

              <strong style={{ fontSize: 30 }}>
                ${total.toFixed(2)}
              </strong>
            </div>

            <button
              type="submit"
              disabled={sending}
              style={{
                width: "100%",
                marginTop: 18,
                padding: 16,
                border: 0,
                borderRadius: 13,
                background: sending
                  ? "#9ab4c5"
                  : "#087fe3",
                color: "#fff",
                fontSize: 16,
                fontWeight: 900,
                cursor: sending
                  ? "not-allowed"
                  : "pointer",
              }}
            >
              {sending
                ? "Sending Order..."
                : "Submit Order"}
            </button>

            {message && (
              <div
                style={{
                  marginTop: 18,
                  padding: 14,
                  borderRadius: 12,
                  background: "#edf8ff",
                  color: "#174866",
                  textAlign: "center",
                  fontWeight: 700,
                }}
              >
                {message}
              </div>
            )}
          </form>
        </div>
      </div>
    </main>
  );
}

export default function OrderPage() {
  return (
    <Suspense
      fallback={
        <main
          style={{
            minHeight: "100vh",
            display: "grid",
            placeItems: "center",
            background: "#031a31",
            color: "#fff",
            fontFamily: "system-ui, sans-serif",
          }}
        >
          Loading order...
        </main>
      }
    >
      <OrderPageContent />
    </Suspense>
  );
}

const labelStyle = {
  display: "block",
  marginTop: 17,
  marginBottom: 7,
  fontWeight: 800,
  fontSize: 13,
};

const inputStyle = {
  width: "100%",
  boxSizing: "border-box" as const,
  padding: "13px 14px",
  border: "1px solid #cfe1ec",
  borderRadius: 11,
  background: "#fff",
  color: "#102f49",
  fontSize: 15,
  outline: "none",
};