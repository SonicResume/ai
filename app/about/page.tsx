export default function AboutPage() {
  return (
    <main
      style={{
        minHeight: "100vh",
        background: "#ffffff",
        color: "#0f172a",
        fontFamily: "Inter, system-ui, -apple-system, sans-serif",
        padding: "48px 20px 60px",
        boxSizing: "border-box",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "1100px",
          margin: "0 auto",
        }}
      >
        {/* Page heading */}
        <section style={{ marginBottom: "40px" }}>
          <p
            style={{
              margin: "0 0 10px",
              fontSize: "13px",
              fontWeight: 700,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: "#00469c",
            }}
          >
            Built For Speed
          </p>

          <h1
            style={{
              margin: "0 0 16px",
              fontSize: "clamp(34px, 5vw, 56px)",
              lineHeight: 1.05,
              fontWeight: 800,
              letterSpacing: "-0.03em",
            }}
          >
            About Us
          </h1>

          <p
            style={{
              margin: 0,
              maxWidth: "760px",
              fontSize: "18px",
              lineHeight: 1.7,
              color: "#475569",
            }}
          >
            SonicResume Group is building a connected ecosystem of modern
            technology, automation, career solutions, and digital services.
          </p>
        </section>

        {/* Main blue panel */}
        <section
          style={{
            background: "#00469c",
            borderRadius: "20px",
            padding: "40px",
            color: "#ffffff",
            boxShadow: "0 18px 45px rgba(0, 70, 156, 0.16)",
            marginBottom: "32px",
          }}
        >
          <h2
            style={{
              margin: "0 0 18px",
              fontSize: "28px",
              lineHeight: 1.2,
              fontWeight: 800,
            }}
          >
            Ecosystem & Vision
          </h2>

          <p
            style={{
              margin: "0 0 18px",
              fontSize: "16px",
              lineHeight: 1.75,
              opacity: 0.97,
            }}
          >
            SonicResume Group brings speed, intelligence, continuity, and
            practical digital tools together. Our platforms are designed to
            support people, businesses, and connected workflows through
            modern software and automation.
          </p>

          <p
            style={{
              margin: 0,
              fontSize: "16px",
              lineHeight: 1.75,
              opacity: 0.92,
            }}
          >
            Python and Node.js form an important part of our technology
            foundation, supporting intelligent processing, APIs, automation,
            integrations, and secure service communication across our
            applications.
          </p>
        </section>

        {/* Three feature cards */}
        <section
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: "20px",
            marginBottom: "32px",
          }}
        >
          <div
            style={{
              border: "1px solid #e2e8f0",
              borderRadius: "16px",
              padding: "28px",
              background: "#ffffff",
            }}
          >
            <h3
              style={{
                margin: "0 0 10px",
                fontSize: "19px",
                fontWeight: 800,
              }}
            >
              Technology
            </h3>

            <p
              style={{
                margin: 0,
                color: "#64748b",
                lineHeight: 1.65,
                fontSize: "14px",
              }}
            >
              Reliable modern technologies built for performance,
              maintainability, and scalable digital services.
            </p>
          </div>

          <div
            style={{
              border: "1px solid #e2e8f0",
              borderRadius: "16px",
              padding: "28px",
              background: "#ffffff",
            }}
          >
            <h3
              style={{
                margin: "0 0 10px",
                fontSize: "19px",
                fontWeight: 800,
              }}
            >
              Automation
            </h3>

            <p
              style={{
                margin: 0,
                color: "#64748b",
                lineHeight: 1.65,
                fontSize: "14px",
              }}
            >
              Connected workflows that reduce repetitive work and keep
              systems, files, services, and data moving efficiently.
            </p>
          </div>

          <div
            style={{
              border: "1px solid #e2e8f0",
              borderRadius: "16px",
              padding: "28px",
              background: "#ffffff",
            }}
          >
            <h3
              style={{
                margin: "0 0 10px",
                fontSize: "19px",
                fontWeight: 800,
              }}
            >
              Connected Services
            </h3>

            <p
              style={{
                margin: 0,
                color: "#64748b",
                lineHeight: 1.65,
                fontSize: "14px",
              }}
            >
              Applications designed to work together instead of operating as
              isolated tools.
            </p>
          </div>
        </section>

        {/* Closing section */}
        <section
          style={{
            padding: "28px 0 0",
            borderTop: "1px solid #e2e8f0",
          }}
        >
          <h2
            style={{
              margin: "0 0 12px",
              fontSize: "24px",
              fontWeight: 800,
            }}
          >
            Building Forward
          </h2>

          <p
            style={{
              margin: 0,
              maxWidth: "850px",
              color: "#475569",
              fontSize: "15px",
              lineHeight: 1.75,
            }}
          >
            Our goal is to build a flexible digital ecosystem where career
            tools, business services, automation, intelligence, and modern
            software can grow together while remaining simple to use.
          </p>
        </section>

        <footer
          style={{
            marginTop: "50px",
            paddingTop: "24px",
            borderTop: "1px solid #e2e8f0",
            color: "#94a3b8",
            fontSize: "12px",
          }}
        >
          SonicResume Group · Proudly powered by Noah, a Division of
          SonicResume Group
        </footer>
      </div>
    </main>
  );
}