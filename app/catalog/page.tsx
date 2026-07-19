"use client";

import {
  Globe,
  ScanFace,
  Gamepad2,
  Scale,
  ShoppingBag,
  PenTool,
  Sparkles,
  Layers,
  FileUser,
  ImagePlus,
  ShieldAlert,
  ShoppingCart
} from "lucide-react";

// 1. YOUR EXACT PRODUCTION APP SOURCE ARRAY
const PRODUCT_REGISTRY = [
  {
    id: "language",
    title: "Noah Language",
    href: "https://noah-language.vercel.app",
    desc: "Translation and language AI.",
    badge: "Bestseller",
    type: "Lifetime License",
    icon: <Globe size={22} className="text-cyan-400" />,
    requiresAuth: true,
  },
  {
    id: "visual-scanner",
    title: "Noah AI Visual Scanner",
    href: "https://noah-ai-visual-scanner.vercel.app",
    desc: "AI image understanding and scanning tools.",
    badge: "Pro Core",
    type: "Standalone App",
    icon: <ScanFace size={22} className="text-purple-400" />,
    requiresAuth: true,
  },
  {
    id: "games",
    title: "Aura Maze Games",
    href: "https://aura-maze-games.vercel.app",
    desc: "Game ecosystem inside Noah.",
    badge: "15+ Games",
    type: "Asset Pack",
    icon: <Gamepad2 size={22} className="text-emerald-400" />,
    requiresAuth: false,
  },
  {
    id: "legal",
    title: "Noah Legal",
    href: "https://noah-legal.vercel.app",
    desc: "Legal document tools.",
    badge: "Premium",
    type: "Business System",
    icon: <Scale size={22} className="text-amber-400" />,
    requiresAuth: true,
  },
  {
    id: "commerce",
    title: "Noah Commerce",
    href: "https://noah-commerce.vercel.app",
    desc: "E-commerce and storefront system.",
    badge: "Enterprise",
    type: "Source Code",
    icon: <ShoppingBag size={22} className="text-rose-400" />,
    requiresAuth: true,
  },
  {
    id: "ink",
    title: "Noah Ink",
    href: "https://noah-ink.vercel.app",
    desc: "Writing and content creation studio.",
    badge: "Creative",
    type: "Standalone App",
    icon: <PenTool size={22} className="text-indigo-400" />,
    requiresAuth: true,
  },
  {
    id: "ai-write",
    title: "Noah AI Write",
    href: "https://noah-ai-write.vercel.app",
    desc: "AI writing assistant.",
    badge: "AI Agent",
    type: "Lifetime Access",
    icon: <Sparkles size={22} className="text-yellow-400" />,
    requiresAuth: true,
  },
  {
    id: "workspace",
    title: "Noah Workspace",
    href: "https://sonicresume.com",
    desc: "Central productivity workspace.",
    badge: "Hot Choice",
    type: "Full Architecture",
    icon: <Layers size={22} className="text-blue-400" />,
    requiresAuth: true,
  },
  {
    id: "resume",
    title: "Noah Resume",
    href: "https://noah-resume.vercel.app",
    desc: "Resume builder system.",
    badge: "Essential",
    type: "Standalone App",
    icon: <FileUser size={22} className="text-teal-400" />,
    requiresAuth: true,
  },
  {
    id: "image",
    title: "Noah Image",
    href: "https://noahimage.vercel.app",
    desc: "AI image generation tools.",
    badge: "Graphics Pro",
    type: "Standalone App",
    icon: <ImagePlus size={22} className="text-orange-400" />,
    requiresAuth: true,
  },
];

export default function CatalogPage() {
  const processPurchase = (url: string) => {
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div style={styles.page}>

      {/* HEADER SECTION */}
      <header style={styles.header}>
        <div style={styles.metaContainer}>
          <span style={styles.topBadge}>Ecosystem Marketplace</span>
        </div>
        <h1 style={styles.title}>NOAH App Ecosystem Store</h1>
        <p style={styles.subtitle}>
          Own premium software applications outright. Direct production assets, source code bases, and lifetime binary licenses without continuous monthly bills.
        </p>
      </header>

      {/* HOME NAVIGATION BAR */}
      <div style={{ maxWidth: 1200, margin: "0 auto 32px auto", display: "flex", alignItems: "center" }}>
        <a 
          href="https://sonicresume.com" 
          style={{ display: "flex", alignItems: "center", gap: "8px", color: "#9ca3af", textDecoration: "none", fontSize: "14px", fontWeight: 600 }}
        >
          ← Back to Production Workspace
        </a>
      </div>


      {/* RETAIL PRODUCTS GRID */}
      <div style={styles.grid}>
        {PRODUCT_REGISTRY.map((app) => (
          <div
            key={app.id}
            style={styles.card}
            onClick={() => processPurchase(app.href)}
          >
            {/* CARD TOP INFO ROW */}
            <div style={styles.cardHeader}>
              <div style={styles.iconWrapper}>{app.icon}</div>
              <div style={styles.badgeContainer}>
                {app.requiresAuth && <span style={styles.authBadge}>Auth Required</span>}
                <span style={styles.appBadge}>{app.badge}</span>
              </div>
            </div>

            {/* DESCRIPTION BLOCK */}
            <div style={styles.contentBlock}>
              <h2 style={styles.name}>{app.title}</h2>
              <span style={styles.licenceType}>{app.type}</span>
              <p style={styles.desc}>{app.desc}</p>
            </div>

            {/* RETAIL CALL TO ACTION ELEMENT */}
            <div style={styles.footerRow}>
              <div style={styles.priceContainer}>
                <span style={styles.priceLabel}>OWN PERPETUALLY</span>
                <span style={styles.priceValue}>{app.badge}</span>
              </div>
              <button style={styles.buyButton}>
                Buy System <ShoppingCart size={14} style={{ marginLeft: 4 }} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* POLICY FOULPROOF FOOTER NOTE */}
      <footer style={styles.guaranteeBox}>
        <ShieldAlert size={16} className="text-slate-400" />
        <span style={styles.guaranteeText}>
          All Rights Reserved.
        </span>
      </footer>

    </div>
  );
}

// 2. CONVERSION OPTIMIZED INLINE STYLING MATRIX (DARK HIGH TECH)
const styles: Record<string, React.CSSProperties> = {
  page: {
    minHeight: "100vh",
    padding: "60px 24px",
    fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
    backgroundColor: "#030712",
    color: "#f3f4f6",
    backgroundImage: "radial-gradient(circle at 50% 0%, #1e1b4b 0%, #030712 60%)",
  },
  header: {
    textAlign: "center",
    maxWidth: 680,
    margin: "0 auto 56px auto",
  },
  metaContainer: {
    marginBottom: 14,
  },
  topBadge: {
    fontSize: 10,
    letterSpacing: "0.15em",
    textTransform: "uppercase",
    fontWeight: 800,
    color: "#22d3ee",
    border: "1px solid rgba(34, 211, 238, 0.2)",
    padding: "4px 10px",
    borderRadius: 99,
    background: "rgba(34, 211, 238, 0.05)",
  },
  title: {
    fontSize: 38,
    fontWeight: 900,
    color: "#ffffff",
    letterSpacing: "-0.025em",
    marginBottom: 16,
  },
  subtitle: {
    fontSize: 15,
    color: "#9ca3af",
    lineHeight: "1.625",
  },
  grid: {
    maxWidth: 1200,
    margin: "0 auto",
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
    gap: 24,
  },
  card: {
    background: "#0b0f19",
    border: "1px solid #1f2937",
    borderRadius: 16,
    padding: 24,
    cursor: "pointer",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    position: "relative",
    overflow: "hidden",
  },
  cardHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  badgeContainer: {
    display: "flex",
    gap: 6,
    alignItems: "center",
  },
  authBadge: {
    fontSize: 9,
    fontWeight: 700,
    background: "rgba(239, 68, 68, 0.1)",
    color: "#ef4444",
    padding: "3px 6px",
    borderRadius: 4,
    border: "1px solid rgba(239, 68, 68, 0.15)",
  },
  iconWrapper: {
    background: "#111827",
    border: "1px solid #374151",
    padding: 10,
    borderRadius: 12,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  appBadge: {
    fontSize: 10,
    fontWeight: 700,
    background: "rgba(255, 255, 255, 0.06)",
    color: "#e5e7eb",
    padding: "3px 8px",
    borderRadius: 6,
    border: "1px solid rgba(255, 255, 255, 0.05)",
    letterSpacing: "0.02em",
  },
  contentBlock: {
    flex: 1,
    marginBottom: 28,
  },
  name: {
    fontSize: 19,
    fontWeight: 800,
    color: "#ffffff",
    margin: "0 0 4px 0",
  },
  licenceType: {
    fontSize: 11,
    color: "#6b7280",
    fontWeight: 500,
    display: "block",
    marginBottom: 12,
    textTransform: "uppercase",
    letterSpacing: "0.02em",
  },
  desc: {
    fontSize: 13,
    color: "#9ca3af",
    lineHeight: "1.55",
    margin: 0,
  },
  footerRow: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    paddingTop: 16,
    borderTop: "1px solid #1f2937",
  },
  priceContainer: {
    display: "flex",
    flexDirection: "column",
  },
  priceLabel: {
    fontSize: 9,
    fontWeight: 700,
    color: "#6b7280",
    letterSpacing: "0.05em",
  },
  priceValue: {
    fontSize: 14,
    fontWeight: 800,
    color: "#ffffff",
    marginTop: 1,
    textTransform: "uppercase",
    letterSpacing: "0.02em",
  },
  buyButton: {
    backgroundColor: "#2563eb",
    color: "#ffffff",
    border: "none",
    borderRadius: 10,
    padding: "10px 16px",
    fontSize: 12,
    fontWeight: 700,
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    boxShadow: "0 4px 12px rgba(37, 99, 235, 0.2)",
  },
  guaranteeBox: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    marginTop: 64,
    textAlign: "center",
  },
  guaranteeText: {
    fontSize: 12,
    color: "#4b5563",
    fontWeight: 500,
  },
};
