"use client";

import {
  AudioLines,
  Bot,
  BrainCircuit,
  Cloud,
  Code2,
  FileUser,
  Gamepad2,
  ImageIcon,
  Languages,
  MessageSquare,
  Mic,
  Package,
  Phone,
  Play,
  Scale,
  Send,
  Server,
  ShoppingBag,
  Sparkles,
  Video,
  Workflow,
} from "lucide-react";

type CatalogItem = {
  title: string;
  description: string;
  type: string;
  badge: string;
  href?: string;
  icon: React.ElementType;
};

const productionApps: CatalogItem[] = [
  {
    title: "Noah Language",
    description: "Translation and language AI.",
    type: "Production App",
    badge: "Available",
    href: "https://noah-language.vercel.app",
    icon: Languages,
  },
  {
    title: "Noah AI Visual Scanner",
    description: "AI image understanding and visual scanning tools.",
    type: "Production App",
    badge: "Available",
    href: "https://noah-ai-visual-scanner.vercel.app",
    icon: BrainCircuit,
  },
  {
    title: "Aura Maze Games",
    description: "Interactive game ecosystem with multiple experiences.",
    type: "Production App",
    badge: "Available",
    href: "https://aura-maze-games.vercel.app",
    icon: Gamepad2,
  },
  {
    title: "Noah Commerce",
    description: "E-commerce and storefront system.",
    type: "Production App",
    badge: "Available",
    href: "https://noah-commerce.vercel.app",
    icon: ShoppingBag,
  },
  {
    title: "Noah Ink",
    description: "Writing and content creation studio.",
    type: "Production App",
    badge: "Available",
    href: "https://noah-ink.vercel.app",
    icon: Sparkles,
  },
  {
    title: "Noah AI Write",
    description: "AI writing assistant and productivity platform.",
    type: "Production App",
    badge: "Available",
    href: "https://noah-ai-write.vercel.app",
    icon: FileUser,
  },
  {
    title: "Noah Workspace",
    description: "Central productivity workspace for the SonicResume ecosystem.",
    type: "Production App",
    badge: "Available",
    href: "https://sonicresume.com",
    icon: Cloud,
  },
  {
    title: "Noah Resume",
    description: "Resume builder and professional career document system.",
    type: "Production App",
    badge: "Available",
    href: "https://noah-resume.vercel.app",
    icon: FileUser,
  },
  {
    title: "Chat Justice On Call AI",
    description: "Legal document and legal technology platform.",
    type: "Production App",
    badge: "Available",
    href: "https://chat.justiceoncall.ca/",
    icon: Scale,
  },
];

const mediaServices: CatalogItem[] = [
  {
    title: "Image Generator",
    description:
      "AI-powered image creation for graphics, concepts, marketing assets, and creative production.",
    type: "AI Media",
    badge: "Service",
    icon: ImageIcon,
  },
  {
    title: "Voice AI",
    description:
      "Voice generation and AI-powered spoken experiences for applications and workflows.",
    type: "AI Media",
    badge: "Service",
    icon: Mic,
  },
  {
    title: "Audio & Music",
    description:
      "Audio generation, processing, enhancement, and music-focused AI workflows.",
    type: "AI Media",
    badge: "Service",
    icon: AudioLines,
  },
  {
    title: "Video Generation",
    description:
      "AI-assisted video creation, media workflows, and automated video production.",
    type: "AI Media",
    badge: "Service",
    icon: Video,
  },
];

const automationServices: CatalogItem[] = [
  {
    title: "Workflow Automation",
    description:
      "Connected workflows that coordinate applications, files, APIs, events, and business processes.",
    type: "Automation",
    badge: "Service",
    icon: Workflow,
  },
  {
    title: "AI Agents",
    description:
      "Task-oriented AI agents that use tools, data, workflows, and application services.",
    type: "Automation",
    badge: "Service",
    icon: Bot,
  },
  {
    title: "Dify Installation",
    description:
      "Dify deployment, installation, configuration, and production environment setup.",
    type: "AI Infrastructure",
    badge: "Service",
    icon: Server,
  },
  {
    title: "Dify App Development",
    description:
      "Custom Dify applications, workflows, knowledge systems, agents, and integrations.",
    type: "AI Infrastructure",
    badge: "Service",
    icon: Code2,
  },
];

const communicationServices: CatalogItem[] = [
  {
    title: "SMS Systems",
    description:
      "SMS messaging, alerts, notifications, workflow triggers, and application communication.",
    type: "Communications",
    badge: "Service",
    icon: MessageSquare,
  },
  {
    title: "Calling Systems",
    description:
      "Voice calling, call routing, automated calls, and communications infrastructure.",
    type: "Communications",
    badge: "Service",
    icon: Phone,
  },
  {
    title: "Messaging Automation",
    description:
      "Automated outbound and inbound communication connected to applications and workflows.",
    type: "Communications",
    badge: "Service",
    icon: Send,
  },
];

const backendServices: CatalogItem[] = [
  {
    title: "Backend Development",
    description:
      "APIs, application backends, authentication, databases, business logic, and service architecture.",
    type: "Backend",
    badge: "Service",
    icon: Server,
  },
  {
    title: "API & Integrations",
    description:
      "Connect applications and third-party services through secure APIs and integration layers.",
    type: "Backend",
    badge: "Service",
    icon: Code2,
  },
  {
    title: "Cloud & Deployment",
    description:
      "Production deployments, environments, infrastructure configuration, and connected cloud services.",
    type: "Infrastructure",
    badge: "Service",
    icon: Cloud,
  },
  {
    title: "Digital Product Development",
    description:
      "Custom application development for AI, business tools, automation, and specialized platforms.",
    type: "Development",
    badge: "Service",
    icon: Package,
  },
];

const sections = [
  {
    title: "Production Applications",
    description: "The live applications currently part of the SonicResume / NOAH ecosystem.",
    items: productionApps,
  },
  {
    title: "AI Media",
    description: "Creative AI capabilities for image, voice, audio, music, and video.",
    items: mediaServices,
  },
  {
    title: "AI & Automation",
    description: "Agents, workflows, Dify deployments, and intelligent automation.",
    items: automationServices,
  },
  {
    title: "Communications",
    description: "SMS, calling, messaging, and connected communication systems.",
    items: communicationServices,
  },
  {
    title: "Backend & Development",
    description: "The infrastructure and engineering services behind connected applications.",
    items: backendServices,
  },
];

function openItem(item: CatalogItem) {
  if (item.href) {
    window.open(item.href, "_blank", "noopener,noreferrer");
    return;
  }

  window.location.href = "/contact";
}

export default function CatalogPage() {
  return (
    <main style={styles.page}>
      <section style={styles.hero}>
        <span style={styles.eyebrow}>SONICRESUME GROUP · NOAH</span>

        <h1 style={styles.title}>Technology Catalog</h1>

        <p style={styles.subtitle}>
          Explore our applications, AI media capabilities, automation,
          communications infrastructure, backend systems, and technology
          services.
        </p>

        <div style={styles.heroLine}>
          <span>Apps</span>
          <span>AI</span>
          <span>Automation</span>
          <span>Communications</span>
          <span>Infrastructure</span>
        </div>
      </section>

      {sections.map((section) => (
        <section key={section.title} style={styles.section}>
          <div style={styles.sectionHeader}>
            <div>
              <span style={styles.sectionKicker}>CATALOG</span>
              <h2 style={styles.sectionTitle}>{section.title}</h2>
              <p style={styles.sectionDescription}>{section.description}</p>
            </div>

            <span style={styles.itemCount}>
              {section.items.length}{" "}
              {section.items.length === 1 ? "item" : "items"}
            </span>
          </div>

          <div style={styles.grid}>
            {section.items.map((item) => {
              const Icon = item.icon;
              const isLive = Boolean(item.href);

              return (
                <article key={item.title} style={styles.card}>
                  <div style={styles.cardTop}>
                    <div style={styles.iconBox}>
                      <Icon size={23} />
                    </div>

                    <span
                      style={{
                        ...styles.badge,
                        ...(isLive
                          ? styles.badgeLive
                          : styles.badgeService),
                      }}
                    >
                      {item.badge}
                    </span>
                  </div>

                  <div style={styles.cardBody}>
                    <span style={styles.type}>{item.type}</span>

                    <h3 style={styles.cardTitle}>{item.title}</h3>

                    <p style={styles.cardDescription}>
                      {item.description}
                    </p>
                  </div>

                  <div style={styles.cardFooter}>
                    <button
                      type="button"
                      style={styles.button}
                      onClick={() => openItem(item)}
                    >
                      {isLive ? "Open App" : "Learn More"}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      ))}

      <section style={styles.bottom}>
        <div>
          <span style={styles.sectionKicker}>SONICRESUME GROUP</span>

          <h2 style={styles.bottomTitle}>
            One ecosystem. Applications, AI, automation and infrastructure.
          </h2>

          <p style={styles.bottomDescription}>
            The catalog is the place to discover what the group builds and
            provides. Live applications open directly. Service offerings can
            be developed, deployed, or integrated for your organization.
          </p>
        </div>
      </section>

      <footer style={styles.footer}>
        <span>SonicResume Group</span>
        <span>NOAH Technology Catalog</span>
      </footer>
    </main>
  );
}

const styles: Record<string, React.CSSProperties> = {
  page: {
    minHeight: "100vh",
    padding: "56px 24px 72px",
    boxSizing: "border-box",
    fontFamily:
      "Inter, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    color: "#f8fafc",
    background:
      "radial-gradient(circle at 50% 0%, #172554 0%, #07111f 35%, #020617 72%)",
  },

  hero: {
    maxWidth: 950,
    margin: "0 auto 70px",
    textAlign: "center",
  },

  eyebrow: {
    display: "inline-block",
    marginBottom: 14,
    fontSize: 10,
    fontWeight: 800,
    letterSpacing: "0.16em",
    color: "#67e8f9",
  },

  title: {
    margin: 0,
    fontSize: "clamp(40px, 7vw, 68px)",
    lineHeight: 1,
    fontWeight: 900,
    letterSpacing: "-0.045em",
  },

  subtitle: {
    maxWidth: 800,
    margin: "20px auto 0",
    color: "#94a3b8",
    fontSize: 17,
    lineHeight: 1.75,
  },

  heroLine: {
    marginTop: 28,
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    flexWrap: "wrap",
    gap: 10,
    color: "#64748b",
    fontSize: 11,
    fontWeight: 800,
    textTransform: "uppercase",
    letterSpacing: "0.08em",
  },

  section: {
    maxWidth: 1200,
    margin: "0 auto 64px",
  },

  sectionHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "end",
    gap: 20,
    marginBottom: 22,
    flexWrap: "wrap",
  },

  sectionKicker: {
    fontSize: 10,
    fontWeight: 800,
    letterSpacing: "0.14em",
    color: "#64748b",
  },

  sectionTitle: {
    margin: "6px 0 6px",
    fontSize: 28,
    fontWeight: 850,
    letterSpacing: "-0.025em",
  },

  sectionDescription: {
    margin: 0,
    maxWidth: 700,
    color: "#64748b",
    fontSize: 13,
    lineHeight: 1.6,
  },

  itemCount: {
    color: "#64748b",
    fontSize: 11,
    fontWeight: 800,
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
    gap: 18,
  },

  card: {
    minHeight: 265,
    padding: 22,
    borderRadius: 18,
    border: "1px solid #1e293b",
    background: "rgba(11, 18, 32, 0.94)",
    display: "flex",
    flexDirection: "column",
    boxSizing: "border-box",
  },

  cardTop: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "start",
    gap: 12,
  },

  iconBox: {
    width: 48,
    height: 48,
    borderRadius: 14,
    background: "#111827",
    border: "1px solid #334155",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "#67e8f9",
    flexShrink: 0,
  },

  badge: {
    padding: "5px 8px",
    borderRadius: 999,
    fontSize: 9,
    fontWeight: 800,
    textTransform: "uppercase",
    letterSpacing: "0.06em",
  },

  badgeLive: {
    color: "#86efac",
    background: "rgba(34, 197, 94, 0.08)",
    border: "1px solid rgba(34, 197, 94, 0.16)",
  },

  badgeService: {
    color: "#93c5fd",
    background: "rgba(37, 99, 235, 0.08)",
    border: "1px solid rgba(37, 99, 235, 0.16)",
  },

  cardBody: {
    flex: 1,
    marginTop: 20,
  },

  type: {
    display: "block",
    marginBottom: 7,
    color: "#64748b",
    fontSize: 10,
    fontWeight: 800,
    textTransform: "uppercase",
    letterSpacing: "0.08em",
  },

  cardTitle: {
    margin: 0,
    fontSize: 20,
    lineHeight: 1.25,
    fontWeight: 800,
    color: "#ffffff",
  },

  cardDescription: {
    margin: "11px 0 0",
    color: "#94a3b8",
    fontSize: 13,
    lineHeight: 1.65,
  },

  cardFooter: {
    marginTop: 22,
    paddingTop: 16,
    borderTop: "1px solid #1e293b",
  },

  button: {
    width: "100%",
    padding: "11px 14px",
    borderRadius: 10,
    border: "1px solid #334155",
    background: "#111827",
    color: "#e2e8f0",
    fontSize: 12,
    fontWeight: 800,
    cursor: "pointer",
  },

  bottom: {
    maxWidth: 1200,
    margin: "10px auto 0",
    padding: "34px 30px",
    borderRadius: 20,
    border: "1px solid #1e293b",
    background:
      "linear-gradient(135deg, rgba(8, 47, 73, 0.5), rgba(15, 23, 42, 0.92))",
    boxSizing: "border-box",
  },

  bottomTitle: {
    maxWidth: 800,
    margin: "8px 0 12px",
    fontSize: 28,
    lineHeight: 1.2,
    fontWeight: 850,
  },

  bottomDescription: {
    maxWidth: 820,
    margin: 0,
    color: "#94a3b8",
    fontSize: 14,
    lineHeight: 1.75,
  },

  footer: {
    maxWidth: 1200,
    margin: "42px auto 0",
    paddingTop: 20,
    borderTop: "1px solid #1e293b",
    display: "flex",
    justifyContent: "space-between",
    flexWrap: "wrap",
    gap: 12,
    color: "#64748b",
    fontSize: 12,
  },
};