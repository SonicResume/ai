"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

export default function CustomOrderPage() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [projectType, setProjectType] = useState("");
  const [budget, setBudget] = useState("");
  const [timeline, setTimeline] = useState("");
  const [details, setDetails] = useState("");
  const [sending, setSending] = useState(false);
  const [message, setMessage] = useState("");

  async function submitOrder(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setMessage("");

    if (!name.trim() || !email.trim() || !details.trim()) {
      setMessage("Please complete your name, email, and project details.");
      return;
    }

    setSending(true);

    try {
      const response = await fetch("/api/custom-order", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          service: "Custom Order",
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          projectType: projectType.trim(),
          budget: budget.trim(),
          timeline: timeline.trim(),
          details: details.trim(),
          notes: details.trim(),
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.error || "Your custom order could not be sent."
        );
      }

      setMessage(
        "Your custom order has been sent successfully. We will review it and contact you."
      );

      setName("");
      setEmail("");
      setPhone("");
      setProjectType("");
      setBudget("");
      setTimeline("");
      setDetails("");
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "Unable to send your custom order."
      );
    } finally {
      setSending(false);
    }
  }

  return (
    <main className="custom-page">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <div className="ambient ambient-three" />

      <div className="mesh" />

      <button
        type="button"
        className="close-button"
        onClick={() => router.back()}
        aria-label="Close"
      >
        ×
      </button>

      <section className="custom-layout">
        {/* LEFT DESIGN PANEL */}

        <div className="intro-panel">
          <div className="eyebrow">
            <span />
            CUSTOM ORDER
          </div>

          <h1>
            Build
            <br />
            <em>something</em>
            <br />
            different.
          </h1>

          <p className="intro-text">
            Have something that doesn't fit one of the standard services?
            Tell us what you need and we'll turn the idea into a clear
            technical plan.
          </p>

          <div className="feature-row">
            <div className="feature">
              <strong>01</strong>
              <span>YOUR IDEA</span>
            </div>

            <div className="feature">
              <strong>02</strong>
              <span>WE REVIEW</span>
            </div>

            <div className="feature">
              <strong>03</strong>
              <span>WE BUILD</span>
            </div>
          </div>

          <div className="floating-orb orb-one" />
          <div className="floating-orb orb-two" />

          <div className="mini-system">
            <div className="mini-top">
              <span>SONICRESUME</span>
              <b>READY</b>
            </div>

            <div className="mini-line">
              <span />
              <i />
              <i />
              <i />
            </div>

            <div className="mini-stats">
              <div>
                <strong>AI</strong>
                <small>SYSTEMS</small>
              </div>

              <div>
                <strong>API</strong>
                <small>BACKEND</small>
              </div>

              <div>
                <strong>∞</strong>
                <small>POSSIBILITIES</small>
              </div>
            </div>
          </div>
        </div>

        {/* FORM */}

        <div className="form-wrap">
          <div className="form-card">
            <div className="form-glow" />

            {/* LOGO IS INSIDE THE FORM */}
            <div className="logo-box">
              <img
                src="/logo.png"
                alt="SonicResume"
                className="logo"
              />
            </div>

            <div className="form-heading">
              <span>LET'S GET STARTED</span>

              <h2>
                Tell us what
                <br />
                <em>you need.</em>
              </h2>

              <p>
                Give us enough detail to understand the project.
                We can work out the technical approach from there.
              </p>
            </div>

            <form onSubmit={submitOrder}>
              <div className="field-grid">
                <label>
                  <span>YOUR NAME *</span>

                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    required
                  />
                </label>

                <label>
                  <span>EMAIL *</span>

                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    required
                  />
                </label>
              </div>

              <div className="field-grid">
                <label>
                  <span>PHONE</span>

                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Optional"
                  />
                </label>

                <label>
                  <span>PROJECT TYPE</span>

                  <select
                    value={projectType}
                    onChange={(e) => setProjectType(e.target.value)}
                  >
                    <option value="">Select one</option>
                    <option value="AI / Automation">
                      AI / Automation
                    </option>
                    <option value="Website / Application">
                      Website / Application
                    </option>
                    <option value="Backend / API">
                      Backend / API
                    </option>
                    <option value="Cloud / Infrastructure">
                      Cloud / Infrastructure
                    </option>
                    <option value="ComfyUI / Media">
                      ComfyUI / Media
                    </option>
                    <option value="Voice / SMS">
                      Voice / SMS
                    </option>
                    <option value="Other">Other</option>
                  </select>
                </label>
              </div>

              <div className="field-grid">
                <label>
                  <span>BUDGET</span>

                  <select
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                  >
                    <option value="">Not sure yet</option>
                    <option value="Under $500">Under $500</option>
                    <option value="$500 - $1,000">$500 - $1,000</option>
                    <option value="$1,000 - $2,500">
                      $1,000 - $2,500
                    </option>
                    <option value="$2,500 - $5,000">
                      $2,500 - $5,000
                    </option>
                    <option value="$5,000+">$5,000+</option>
                  </select>
                </label>

                <label>
                  <span>TIMELINE</span>

                  <select
                    value={timeline}
                    onChange={(e) => setTimeline(e.target.value)}
                  >
                    <option value="">Flexible</option>
                    <option value="ASAP">ASAP</option>
                    <option value="1 - 2 weeks">1 - 2 weeks</option>
                    <option value="2 - 4 weeks">2 - 4 weeks</option>
                    <option value="1 - 2 months">1 - 2 months</option>
                    <option value="Flexible">Flexible</option>
                  </select>
                </label>
              </div>

              <label className="full-field">
                <span>WHAT ARE YOU LOOKING TO BUILD? *</span>

                <textarea
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  placeholder="Describe the system, application, automation, AI tool, website, integration, or anything else you need built..."
                  rows={6}
                  required
                />
              </label>

              {message && (
                <div
                  className={`message ${
                    message.includes("successfully")
                      ? "success"
                      : "error"
                  }`}
                >
                  {message}
                </div>
              )}

              <button
                type="submit"
                className="submit-button"
                disabled={sending}
              >
                <span>
                  {sending ? "SENDING..." : "SEND CUSTOM ORDER"}
                </span>

                <b>→</b>
              </button>

              <p className="form-note">
                No payment is taken on this form. We review the request
                first and provide the project details and price.
              </p>
            </form>
          </div>
        </div>
      </section>

      <style jsx>{`
        * {
          box-sizing: border-box;
        }

        .custom-page {
          position: relative;
          min-height: 100vh;
          overflow: hidden;
          padding: 55px 30px;
          color: #0f172a;
          font-family: Inter, system-ui, -apple-system, BlinkMacSystemFont,
            "Segoe UI", sans-serif;
          background:
            radial-gradient(
              circle at 10% 15%,
              rgba(59, 130, 246, 0.28),
              transparent 30%
            ),
            radial-gradient(
              circle at 90% 10%,
              rgba(124, 58, 237, 0.26),
              transparent 30%
            ),
            radial-gradient(
              circle at 70% 90%,
              rgba(14, 165, 233, 0.2),
              transparent 32%
            ),
            linear-gradient(
              135deg,
              #06132f 0%,
              #0b1e45 38%,
              #122b61 65%,
              #07152f 100%
            );
        }

        .mesh {
          position: absolute;
          inset: 0;
          pointer-events: none;
          opacity: 0.17;
          background-image:
            linear-gradient(
              rgba(147, 197, 253, 0.2) 1px,
              transparent 1px
            ),
            linear-gradient(
              90deg,
              rgba(147, 197, 253, 0.2) 1px,
              transparent 1px
            );
          background-size: 70px 70px;
          mask-image: linear-gradient(
            to bottom,
            black,
            transparent 90%
          );
        }

        .ambient {
          position: absolute;
          border-radius: 50%;
          pointer-events: none;
          filter: blur(80px);
        }

        .ambient-one {
          width: 300px;
          height: 300px;
          top: -100px;
          left: 25%;
          background: rgba(59, 130, 246, 0.28);
        }

        .ambient-two {
          width: 250px;
          height: 250px;
          right: -80px;
          top: 40%;
          background: rgba(168, 85, 247, 0.2);
        }

        .ambient-three {
          width: 220px;
          height: 220px;
          left: 15%;
          bottom: -100px;
          background: rgba(34, 211, 238, 0.16);
        }

        .close-button {
          position: fixed;
          z-index: 50;
          top: 22px;
          right: 25px;
          width: 44px;
          height: 44px;
          border: 1px solid rgba(255, 255, 255, 0.25);
          border-radius: 50%;
          color: white;
          background: rgba(4, 15, 35, 0.55);
          backdrop-filter: blur(15px);
          font-size: 28px;
          font-weight: 300;
          line-height: 1;
          cursor: pointer;
          transition: 0.25s;
        }

        .close-button:hover {
          transform: rotate(90deg);
          background: rgba(59, 130, 246, 0.55);
          border-color: rgba(147, 197, 253, 0.7);
        }

        .custom-layout {
          position: relative;
          z-index: 5;
          display: grid;
          grid-template-columns: minmax(350px, 0.85fr) minmax(520px, 1.15fr);
          gap: 70px;
          align-items: center;
          width: min(1250px, 100%);
          margin: 0 auto;
        }

        /* LEFT SIDE */

        .intro-panel {
          position: relative;
          min-height: 650px;
          display: flex;
          flex-direction: column;
          justify-content: center;
          padding: 45px 0;
          overflow: hidden;
        }

        .eyebrow {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 24px;
          color: #bfdbfe;
          font-family: monospace;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 3px;
        }

        .eyebrow span {
          width: 28px;
          height: 2px;
          background: #60a5fa;
          box-shadow: 0 0 15px #60a5fa;
        }

        .intro-panel h1 {
          position: relative;
          z-index: 2;
          margin: 0;
          color: white;
          font-size: clamp(60px, 7vw, 100px);
          line-height: 0.9;
          letter-spacing: -7px;
        }

        .intro-panel h1 em {
          color: #7dd3fc;
          font-style: normal;
          background: linear-gradient(
            90deg,
            #60a5fa,
            #a78bfa,
            #67e8f9
          );
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .intro-text {
          position: relative;
          z-index: 2;
          max-width: 510px;
          margin: 30px 0 0;
          color: #bfdbfe;
          font-size: 16px;
          line-height: 1.8;
        }

        .feature-row {
          position: relative;
          z-index: 2;
          display: flex;
          gap: 0;
          margin-top: 48px;
        }

        .feature {
          min-width: 125px;
          padding: 0 22px;
          border-left: 1px solid rgba(191, 219, 254, 0.2);
        }

        .feature:first-child {
          padding-left: 0;
          border-left: 0;
        }

        .feature strong,
        .feature span {
          display: block;
        }

        .feature strong {
          color: white;
          font-family: monospace;
          font-size: 18px;
        }

        .feature span {
          margin-top: 7px;
          color: #7dd3fc;
          font-family: monospace;
          font-size: 8px;
          letter-spacing: 1px;
        }

        .floating-orb {
          position: absolute;
          border-radius: 50%;
          border: 1px solid rgba(125, 211, 252, 0.16);
          pointer-events: none;
        }

        .orb-one {
          width: 500px;
          height: 500px;
          right: -270px;
          top: 30px;
          box-shadow:
            0 0 80px rgba(59, 130, 246, 0.12),
            inset 0 0 80px rgba(124, 58, 237, 0.08);
          animation: orbit 18s linear infinite;
        }

        .orb-two {
          width: 310px;
          height: 310px;
          right: -150px;
          top: 125px;
          border-color: rgba(167, 139, 250, 0.18);
          animation: orbit 12s linear infinite reverse;
        }

        @keyframes orbit {
          to {
            transform: rotate(360deg);
          }
        }

        .mini-system {
          position: relative;
          z-index: 3;
          width: 320px;
          margin-top: 55px;
          padding: 16px;
          border: 1px solid rgba(147, 197, 253, 0.2);
          background: rgba(2, 15, 40, 0.32);
          backdrop-filter: blur(18px);
          box-shadow: 0 25px 70px rgba(0, 0, 0, 0.18);
        }

        .mini-top {
          display: flex;
          justify-content: space-between;
          color: #93c5fd;
          font-family: monospace;
          font-size: 8px;
          letter-spacing: 1px;
        }

        .mini-top b {
          color: #86efac;
        }

        .mini-line {
          display: flex;
          gap: 5px;
          align-items: center;
          margin: 18px 0;
        }

        .mini-line span {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #4ade80;
          box-shadow: 0 0 12px #4ade80;
        }

        .mini-line i {
          height: 2px;
          flex: 1;
          background: linear-gradient(
            90deg,
            rgba(96, 165, 250, 0.7),
            rgba(167, 139, 250, 0.2)
          );
        }

        .mini-stats {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 8px;
        }

        .mini-stats div {
          padding: 10px;
          border: 1px solid rgba(147, 197, 253, 0.1);
          background: rgba(255, 255, 255, 0.03);
        }

        .mini-stats strong,
        .mini-stats small {
          display: block;
        }

        .mini-stats strong {
          color: white;
          font-family: monospace;
          font-size: 15px;
        }

        .mini-stats small {
          margin-top: 4px;
          color: #64748b;
          font-size: 7px;
        }

        /* FORM */

        .form-wrap {
          position: relative;
        }

        .form-card {
          position: relative;
          overflow: hidden;
          padding: 34px;
          border: 1px solid rgba(191, 219, 254, 0.6);
          border-radius: 24px;
          background:
            radial-gradient(
              circle at 85% 5%,
              rgba(96, 165, 250, 0.25),
              transparent 28%
            ),
            radial-gradient(
              circle at 0% 100%,
              rgba(167, 139, 250, 0.17),
              transparent 30%
            ),
            linear-gradient(
              145deg,
              rgba(240, 249, 255, 0.98),
              rgba(224, 242, 254, 0.96) 48%,
              rgba(238, 242, 255, 0.98)
            );
          box-shadow:
            0 40px 100px rgba(0, 0, 0, 0.3),
            0 0 0 1px rgba(255, 255, 255, 0.15) inset;
        }

        .form-glow {
          position: absolute;
          width: 300px;
          height: 300px;
          right: -130px;
          top: -150px;
          border-radius: 50%;
          background: rgba(96, 165, 250, 0.22);
          filter: blur(45px);
          pointer-events: none;
        }

        .logo-box {
          position: relative;
          z-index: 2;
          display: flex;
          align-items: center;
          justify-content: center;
          width: 100%;
          min-height: 70px;
          margin-bottom: 25px;
          padding: 8px 20px;
          border: 1px solid rgba(30, 64, 175, 0.1);
          border-radius: 14px;
          background: rgba(255, 255, 255, 0.55);
        }

        .logo {
          display: block;
          width: auto;
          max-width: 170px;
          height: auto;
          max-height: 52px;
          object-fit: contain;
        }

        .form-heading {
          position: relative;
          z-index: 2;
          margin-bottom: 25px;
        }

        .form-heading > span {
          color: #2563eb;
          font-family: monospace;
          font-size: 9px;
          font-weight: 900;
          letter-spacing: 2px;
        }

        .form-heading h2 {
          margin: 9px 0 12px;
          color: #0f172a;
          font-size: clamp(36px, 4vw, 52px);
          line-height: 0.95;
          letter-spacing: -3px;
        }

        .form-heading h2 em {
          color: #4f46e5;
          font-style: normal;
        }

        .form-heading p {
          max-width: 580px;
          margin: 0;
          color: #475569;
          font-size: 13px;
          line-height: 1.65;
        }

        form {
          position: relative;
          z-index: 2;
        }

        .field-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 14px;
          margin-bottom: 14px;
        }

        label {
          display: block;
        }

        label > span {
          display: block;
          margin-bottom: 7px;
          color: #334155;
          font-family: monospace;
          font-size: 8px;
          font-weight: 900;
          letter-spacing: 1.2px;
        }

        input,
        select,
        textarea {
          width: 100%;
          border: 1px solid rgba(100, 116, 139, 0.25);
          border-radius: 10px;
          outline: none;
          color: #0f172a;
          background: rgba(255, 255, 255, 0.72);
          font-family: inherit;
          font-size: 13px;
          transition: 0.2s;
        }

        input,
        select {
          height: 45px;
          padding: 0 13px;
        }

        textarea {
          min-height: 125px;
          resize: vertical;
          padding: 13px;
          line-height: 1.55;
        }

        input::placeholder,
        textarea::placeholder {
          color: #94a3b8;
        }

        input:focus,
        select:focus,
        textarea:focus {
          border-color: #60a5fa;
          background: rgba(255, 255, 255, 0.95);
          box-shadow:
            0 0 0 3px rgba(96, 165, 250, 0.14),
            0 8px 25px rgba(37, 99, 235, 0.08);
        }

        .full-field {
          margin-top: 2px;
        }

        .message {
          margin-top: 15px;
          padding: 12px 14px;
          border-radius: 10px;
          font-size: 12px;
          line-height: 1.5;
        }

        .message.success {
          color: #166534;
          border: 1px solid rgba(34, 197, 94, 0.25);
          background: rgba(220, 252, 231, 0.8);
        }

        .message.error {
          color: #991b1b;
          border: 1px solid rgba(239, 68, 68, 0.2);
          background: rgba(254, 226, 226, 0.8);
        }

        .submit-button {
          display: flex;
          align-items: center;
          justify-content: space-between;
          width: 100%;
          height: 54px;
          margin-top: 18px;
          padding: 0 18px 0 20px;
          border: 0;
          border-radius: 11px;
          color: white;
          background:
            linear-gradient(
              100deg,
              #1d4ed8,
              #4f46e5 55%,
              #7c3aed
            );
          box-shadow:
            0 12px 30px rgba(37, 99, 235, 0.28),
            inset 0 1px 0 rgba(255, 255, 255, 0.2);
          font-family: monospace;
          font-size: 10px;
          font-weight: 900;
          letter-spacing: 1.2px;
          cursor: pointer;
          transition: 0.25s;
        }

        .submit-button b {
          display: grid;
          place-items: center;
          width: 30px;
          height: 30px;
          border-radius: 7px;
          background: rgba(255, 255, 255, 0.16);
          font-size: 17px;
        }

        .submit-button:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow:
            0 18px 38px rgba(37, 99, 235, 0.34),
            inset 0 1px 0 rgba(255, 255, 255, 0.2);
        }

        .submit-button:disabled {
          cursor: wait;
          opacity: 0.65;
        }

        .form-note {
          margin: 12px 0 0;
          color: #64748b;
          text-align: center;
          font-size: 9px;
          line-height: 1.5;
        }

        @media (max-width: 1050px) {
          .custom-layout {
            grid-template-columns: 1fr;
            max-width: 760px;
          }

          .intro-panel {
            min-height: auto;
            padding: 45px 0 20px;
          }

          .mini-system {
            margin-top: 35px;
          }

          .orb-one,
          .orb-two {
            right: -300px;
          }
        }

        @media (max-width: 650px) {
          .custom-page {
            padding: 35px 16px;
          }

          .close-button {
            top: 15px;
            right: 15px;
            width: 40px;
            height: 40px;
          }

          .intro-panel h1 {
            font-size: 58px;
            letter-spacing: -4px;
          }

          .intro-text {
            font-size: 14px;
          }

          .feature-row {
            margin-top: 35px;
          }

          .feature {
            min-width: 33%;
            padding: 0 10px;
          }

          .feature strong {
            font-size: 14px;
          }

          .feature span {
            font-size: 7px;
          }

          .mini-system {
            width: 100%;
            max-width: 320px;
          }

          .form-card {
            padding: 22px 18px;
            border-radius: 18px;
          }

          .logo-box {
            min-height: 62px;
            margin-bottom: 20px;
          }

          .logo {
            max-width: 145px;
            max-height: 45px;
          }

          .field-grid {
            grid-template-columns: 1fr;
            gap: 14px;
          }

          .form-heading h2 {
            font-size: 38px;
          }
        }
      `}</style>
    </main>
  );
}