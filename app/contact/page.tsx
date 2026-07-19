"use client";

import Link from "next/link";

export default function ContactPage() {
  const menuLinks = [
    { label: "Home", path: "/" },
    { label: "Catalog", path: "/catalog" },
    { label: "Services", path: "/services" },
    { label: "Blog", path: "/blog" },
    { label: "Contact", path: "/contact" },
  ];

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const form = e.currentTarget;

    const data = {
      email: (form.elements.namedItem("email") as HTMLInputElement).value,
      message: (form.elements.namedItem("message") as HTMLTextAreaElement)
        .value,
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (res.ok) {
        form.reset();
        alert("Message sent!");
      } else {
        alert("Failed to send message");
      }
    } catch (err) {
      alert("Network error");
    }
  }

  return (
    <div
      style={{
        fontFamily: "system-ui, sans-serif",
        background: "#ffffff",
        color: "#1e293b",
        minHeight: "100vh",
        padding: "40px 16px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        boxSizing: "border-box",
      }}
    >
      <title>Contact Us - SonicResume Group</title>

      <div style={{ maxWidth: "700px", margin: "0 auto", width: "100%" }}>
        {/* HEADER */}
        <header
          style={{
            marginBottom: "40px",
            paddingBottom: "20px",
            borderBottom: "1px solid #e2e8f0",
            display: "flex",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "15px",
          }}
        >
          <div style={{ fontWeight: "bold", color: "#00469c" }}>
            SonicResume Group
          </div>

          <nav style={{ display: "flex", gap: "20px" }}>
            {menuLinks.map((link) => (
              <Link
                key={link.path}
                href={link.path}
                style={{
                  textDecoration: "none",
                  color:
                    link.label === "Contact" ? "#00469c" : "#475569",
                  fontWeight:
                    link.label === "Contact" ? "bold" : "500",
                }}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </header>

        {/* CONTENT */}
        <main>
          <h1 style={{ fontSize: "30px", fontWeight: 800 }}>
            Contact Us
          </h1>
          <p style={{ marginBottom: "25px", color: "#475569" }}>
            Send us a message using our API-powered form.
          </p>

          {/* FORM */}
          <div
            style={{
              background: "#00469c",
              padding: "30px 20px",
              borderRadius: "16px",
            }}
          >
            <form onSubmit={handleSubmit}>
              {/* EMAIL */}
              <div style={{ marginBottom: "18px" }}>
                <label style={{ color: "#fff", fontSize: "13px" }}>
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  placeholder="name@company.com"
                  style={{
                    width: "100%",
                    padding: "12px",
                    marginTop: "6px",
                    borderRadius: "6px",
                    border: "1px solid #fff",
                  }}
                />
              </div>

              {/* MESSAGE */}
              <div style={{ marginBottom: "22px" }}>
                <label style={{ color: "#fff", fontSize: "13px" }}>
                  Message
                </label>
                <textarea
                  name="message"
                  required
                  placeholder="Type your message..."
                  style={{
                    width: "100%",
                    height: "120px",
                    padding: "12px",
                    marginTop: "6px",
                    borderRadius: "6px",
                    border: "1px solid #fff",
                    resize: "vertical",
                  }}
                />
              </div>

              {/* BUTTON */}
              <button
                type="submit"
                style={{
                  width: "100%",
                  background: "#fff",
                  color: "#00469c",
                  padding: "14px",
                  borderRadius: "8px",
                  fontWeight: "bold",
                  cursor: "pointer",
                }}
              >
                Send Message
              </button>
            </form>
          </div>
        </main>
      </div>
    </div>
  );
}
