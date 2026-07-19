import Link from "next/link";

export const metadata = {
  title: "Services | SonicResume Group",
  description:
    "AI infrastructure, local models, application development, web builds, chatbots, deployment, billing systems, and automation services.",
};

export default function ServicesPage() {
  const menuLinks = [
    { label: "Home", path: "/" },
    { label: "Catalog", path: "/catalog" },
    { label: "Services", path: "/services" },
    { label: "Blog", path: "/blog" },
    { label: "Contact", path: "/contact" },
  ];

  const services = [
    {
      icon: "🤖",
      title: "Local AI Model Setup",
      text: "Complete local AI environments including model installation, GPU configuration, private inference systems, and custom AI workflows.",
    },
    {
      icon: "🎨",
      title: "ComfyUI AI Workflows",
      text: "Install and configure ComfyUI pipelines, custom nodes, image generation workflows, automation tools, and performance optimization.",
    },
    {
      icon: "🔒",
      title: "Locked AI Models & Private Systems",
      text: "Build secure AI applications with protected models, controlled access, private deployments, and licensing systems.",
    },
    {
      icon: "💻",
      title: "Custom App Development",
      text: "Build modern applications using Next.js, React, APIs, databases, authentication, and scalable production architecture.",
    },
    {
      icon: "🌐",
      title: "Web Build Services",
      text: "Create professional websites, SaaS platforms, dashboards, portals, and business applications designed for growth.",
    },
    {
      icon: "🚀",
      title: "Deployment Services",
      text: "Deploy applications to cloud servers, Vercel, VPS, Docker environments, and production infrastructure with SSL and domain setup.",
    },
    {
      icon: "💬",
      title: "AI Chatbox Development",
      text: "Create intelligent website chat assistants, customer support bots, private knowledge assistants, and AI-powered communication tools.",
    },
    {
      icon: "🔗",
      title: "API & System Integration",
      text: "Connect AI services, payment systems, databases, automation platforms, and third-party services into one ecosystem.",
    },
    {
      icon: "💳",
      title: "Billing & Subscription Systems",
      text: "Implement payment processing, subscriptions, customer accounts, licensing, invoices, and digital product systems.",
    },
    {
      icon: "⚙️",
      title: "Automation & Backend Systems",
      text: "Develop automated workflows, background services, data processing systems, and business productivity tools.",
    },
    {
      icon: "🛠️",
      title: "Debugging & Code Repair",
      text: "Fix application errors, deployment failures, configuration issues, performance problems, and production bugs.",
    },
    {
      icon: "☁️",
      title: "Cloud & Server Management",
      text: "Configure Linux servers, databases, containers, monitoring, backups, and reliable production environments.",
    },
  ];

  return (
    <main
      style={{
        minHeight: "100vh",
        background: "#ffffff",
        color: "#1e293b",
        fontFamily: "system-ui, sans-serif",
        padding: "40px 20px",
      }}
    >
      <div style={{ maxWidth: "1200px", margin: "auto" }}>

        <header
          style={{
            display: "flex",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "20px",
            borderBottom: "1px solid #e2e8f0",
            paddingBottom: "25px",
          }}
        >
          <h2 style={{ color: "#00469c", margin: 0 }}>
            SonicResume Group
          </h2>

          <nav style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
            {menuLinks.map((item) => (
              <Link
                key={item.path}
                href={item.path}
                style={{
                  color:
                    item.path === "/services"
                      ? "#00469c"
                      : "#475569",
                  textDecoration: "none",
                  fontWeight:
                    item.path === "/services" ? "700" : "500",
                }}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </header>


        <section style={{ marginTop: "55px" }}>
          <h1
            style={{
              fontSize: "42px",
              color: "#0f172a",
              marginBottom: "15px",
            }}
          >
            AI, Software & Digital Infrastructure Services
          </h1>

          <p
            style={{
              maxWidth: "850px",
              color: "#475569",
              lineHeight: "1.8",
              fontSize: "17px",
            }}
          >
            SonicResume Group builds complete technology solutions —
            from private AI environments and local models to web
            applications, chat assistants, deployment systems, and
            business automation platforms.
          </p>
        </section>


        <section
          style={{
            marginTop: "50px",
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "25px",
          }}
        >
          {services.map((service) => (
            <div
              key={service.title}
              style={{
                background: "#00469c",
                color: "white",
                padding: "30px",
                borderRadius: "18px",
                boxShadow:
                  "0 12px 30px rgba(0,70,156,0.15)",
              }}
            >
              <div style={{ fontSize: "38px" }}>
                {service.icon}
              </div>

              <h2
                style={{
                  fontSize: "22px",
                  marginTop: "15px",
                }}
              >
                {service.title}
              </h2>

              <p
                style={{
                  lineHeight: "1.7",
                  fontSize: "15px",
                  marginBottom: 0,
                }}
              >
                {service.text}
              </p>
            </div>
          ))}
        </section>


        <section
          style={{
            marginTop: "50px",
            background: "#f8fafc",
            border: "1px solid #e2e8f0",
            borderRadius: "18px",
            padding: "35px",
          }}
        >
          <h2 style={{ color: "#00469c" }}>
            Complete Technology Delivery
          </h2>

          <p
            style={{
              color: "#475569",
              lineHeight: "1.8",
            }}
          >
            We help turn ideas into working products by combining
            artificial intelligence, software engineering, deployment,
            automation, and secure digital infrastructure.
          </p>
        </section>


        <footer
          style={{
            marginTop: "60px",
            paddingTop: "25px",
            borderTop: "1px solid #e2e8f0",
            color: "#64748b",
            fontSize: "13px",
          }}
        >
          SonicResume Group — AI systems, applications, automation,
          and digital solutions.
        </footer>

      </div>
    </main>
  );
}
