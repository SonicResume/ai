"use client";
import { useState } from "react";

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
  Mail,
  MessageSquare,
  Mic,
  Package,
  Phone,
  Play,
  Scale,
  Search,
  Send,
  Server,
  ShoppingBag,
  Sparkles,
  Target,
  Video,
  Workflow,
  ShieldCheck,
} from "lucide-react";
type CatalogItem = {
  title: string;
  description: string;
  type: string;
  badge: string;
  href?: string;
  icon: React.ElementType;
};

/* =========================================================
   PRODUCTION APPLICATIONS
   ========================================================= */

const productionApps: CatalogItem[] = [
  {
    title: "Pronunciation & Translations",
    description:
      "Speak, listen, translate, scan, and improve your pronunciation.",
    type: "Production App",
    badge: "Coming Soon",
    href: "https://noah-translations.vercel.app/",
    icon: Languages,
  },
  {
  title: "Accessibility & Communication",
  description:
    "Speak, listen, translate, scan, use Braille, and explore accessibility tools with maps.",
  type: "Production App",
  badge: "Coming Soon",
  href: "https://language.sonicresume.com/",
  icon: Languages,
  },
  {
    title: "Noah AI Visual Scanner",
    description:
      "AI image understanding and visual scanning tools.",
    type: "Production App",
    badge: "Coming Soon",
    href: "https://noah-scanner.vercel.app/",
    icon: BrainCircuit,
  },
  {
    title: "Scam Detective",
    description:
      "Investigate suspicious messages, payment requests, and links for scam warning signs.",
    type: "Production App",
    badge: "Available",
    href: "https://srg-scam-check-u12f.vercel.app/Scamdetective",
    icon: Search,
  },
  {
    title: "Aura Maze Games",
    description:
      "Interactive game ecosystem with multiple experiences.",
    type: "Production App",
    badge: "Coming Soon",
    href: "https://aura-maze-games.vercel.app",
    icon: Gamepad2,
  },
  {
    title: "NOAH Commerce",
    description:
      "E-commerce and storefront system.",
    type: "Production App",
    badge: "Available",
    href: "https://noah-commerce.vercel.app",
    icon: ShoppingBag,
  },
  {
    title: "Noah Ink",
    description:
      "Writing and content creation studio.",
    type: "Production App",
    badge: "Coming Soon",
    href: "https://noah-ink.vercel.app",
    icon: Sparkles,
  },
  {
    title: "Noah AI Write",
    description:
      "AI writing assistant and productivity platform.",
    type: "Production App",
    badge: "Coming Soon",
    href: "https://noah-ai-write.vercel.app",
    icon: FileUser,
  },
  {
    title: "Noah Workspace",
    description:
      "Central productivity workspace for the SonicResume ecosystem.",
    type: "Production App",
    badge: "Available",
    href: "https://noah.sonicresume.com",
    icon: Cloud,
  },
  {
    title: "Noah Resume",
    description:
      "Resume builder and professional career document system.",
    type: "Production App",
    badge: "Coming Soon",
    href: "https://noah-resume.vercel.app",
    icon: FileUser,
  },
  {
  title: "Noah Invoice",
  description:
    "Create professional invoices, customize details, export PDF invoices, and send invoices by email.",
  type: "Production App",
  badge: "Coming Soon",
  href: "https://noah-invoice.vercel.app",
  icon: FileUser,
},
 {
  title: "NOAH Guardra",
  description:
    "AI-powered security and camera monitoring solutions supporting IP and USB cameras, local and cloud AI, intelligent detection, recording, automation, and customized deployment.",
  type: "AI Security & Monitoring",
  badge: "New",
  href: "/custom-order",
  icon: ShieldCheck,
},
 
  {
    title: "NOAH Image",
    description: "AI image creation and creative visual tools.",
    type: "Application",
    badge: "Coming Soon",
    href: "https://noahimage.vercel.app",
    icon: ImageIcon,
  },

  {
    title: "NOAH Anime Studio",
    description: "Anime and animation creation tools.",
    type: "Application",
    badge: "Coming Soon",
    href: "https://noah-anime-studio.vercel.app",
    icon: Video,
  },

  {
    title: "OpenSign Justice",
    description: "Electronic document signing tools.",
    type: "Application",
    badge: "Coming Soon",
    href: "https://sign.justiceoncall.ca",
    icon: FileUser,
  },

  {
    title: "MissedCallSMS",
    description: "Missed-call SMS follow-up automation.",
    type: "Application",
    badge: "Coming Soon",
    icon: Phone,
  },
];

/* =========================================================
   AI MEDIA
   ========================================================= */

const mediaServices: CatalogItem[] = [
  {
    title: "Image Generator",
    description:
      "AI-powered image creation for graphics, concepts, marketing assets, and creative production.",
    type: "AI Media",
    badge: "Available",
    href: "https://www.sonicresume.com/store/media",
    icon: ImageIcon,
  },
  {
    title: "Voice AI",
    description:
      "Voice generation and AI-powered spoken experiences for applications and workflows.",
    type: "AI Media",
    badge: "Available",
    href: "https://www.sonicresume.com/store/media",
    icon: Mic,
  },
  {
    title: "Audio & Music",
    description:
      "Audio generation, processing, enhancement, and music-focused AI workflows.",
    type: "AI Media",
    badge: "Available",
    href: "https://www.sonicresume.com/store/media",
    icon: AudioLines,
  },
  {
    title: "Video Generation",
    description:
      "AI-assisted video creation, media workflows, and automated video production.",
    type: "AI Media",
    badge: "Available",
    href: "https://www.sonicresume.com/store/media",
    icon: Video,
  },
  {
  title: "SonicResume Creative Studios",
  description:
    "Original music, personalized songs, music videos, animated characters, digital artwork, commercial advertising, and professional creative production.",
  type: "Creative Media Production",
  badge: "New",
  href: "/creative-studios",
  icon: Sparkles,
},
];
/* =========================================================
   AI & AUTOMATION
   ========================================================= */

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

/* =========================================================
   COMMUNICATIONS
   ========================================================= */

const communicationServices: CatalogItem[] = [
  {
    title: "Talki",
    description:
      "Video conferencing and online meeting service for private and connected communication.",
    type: "Video & Conferencing",
    badge: "Service",
    icon: Video,
  },
  {
    title: "Sign",
    description:
      "Electronic signing service for digital documents, agreements, forms, and business workflows.",
    type: "Electronic Signing",
    badge: "Service",
    icon: FileUser,
  },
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

/* =========================================================
   BUSINESS SOFTWARE & INSTALLATIONS
   ========================================================= */

const businessSoftwareServices: CatalogItem[] = [
  {
    title: "Chatwoot Installation",
    description:
      "Customer support platform installation, configuration, inbox setup, web chat, messaging, automation, and integrations.",
    type: "Customer Support",
    badge: "Service",
    icon: MessageSquare,
  },
  {
    title: "LeadHunter",
    description:
      "Lead-generation software for finding local-business prospects. Use it yourself, install it on your own computer, or order custom lead batches and done-for-you lead generation.",
    type: "Lead Generation",
    badge: "New",
    href: "/custom-order",
    icon: Target,
  },
  {
    title: "Mailox",
    description:
      "Email marketing software for creating templates and campaigns. Install it yourself, order custom email templates or campaign setup, or have us handle your email marketing.",
    type: "Email Marketing",
    badge: "New",
    href: "/custom-order",
    icon: Mail,
  },
  {
    title: "Invoice Ninja Installation",
    description:
      "Invoice Ninja installation and configuration for invoicing, estimates, clients, payments, and business billing.",
    type: "Billing & Invoicing",
    badge: "Service",
    icon: FileUser,
  },
  {
    title: "Smart Config Gallery Installation",
    description:
      "Installation and configuration of Smart Config Gallery for organized configuration and management workflows.",
    type: "Business Software",
    badge: "Service",
    icon: Package,
  },
  {
    title: "Killer PDF Installation",
    description:
      "Installation and configuration of Killer PDF for professional PDF generation and document workflows.",
    type: "PDF & Documents",
    badge: "Service",
    icon: FileUser,
  },
  {
    title: "Docket Interest USA Installation",
    description:
      "Installation and configuration of Docket Interest USA for docket, interest, legal, and related calculation workflows.",
    type: "Legal Technology",
    badge: "Service",
    icon: Scale,
  },
  {
    title: "Crater Installation",
    description:
      "Installation and configuration of Crater open-source invoicing and business billing software.",
    type: "Billing & Invoicing",
    badge: "Service",
    icon: FileUser,
  },
  {
    title: "Vencord Installation",
    description:
      "Installation and configuration of Vencord with custom setup and supported Discord client enhancements.",
    type: "Software Installation",
    badge: "Service",
    icon: Code2,
  },
  {
    title: "Kdenlive Installation",
    description:
      "Kdenlive installation and configuration for professional video editing and media production workflows.",
    type: "Video Editing",
    badge: "Service",
    icon: Play,
  },
];

/* =========================================================
   BACKEND & DEVELOPMENT
   ========================================================= */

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

/* =========================================================
   CATALOG SECTIONS
   ========================================================= */

const sections = [
  {
    title: "Production Applications",
    description:
      "Explore available applications and upcoming products. Purchase inquiries are welcome for upcoming applications.",
    items: productionApps,
  },
  {
    title: "AI Media",
    description:
      "Creative AI capabilities for image, voice, audio, music, and video.",
    items: mediaServices,
  },
  {
    title: "AI & Automation",
    description:
      "Agents, workflows, Dify deployments, and intelligent automation.",
    items: automationServices,
  },
  {
    title: "Communications",
    description:
      "Talki, electronic signing, SMS, calling, messaging, and connected communication systems.",
    items: communicationServices,
  },
  {
    title: "Business Software & Installations",
    description:
      "Installation, configuration, and deployment of business, legal, document, billing, and media software.",
    items: businessSoftwareServices,
  },
  {
    title: "Backend & Development",
    description:
      "The infrastructure and engineering services behind connected applications.",
    items: backendServices,
  },
];

export default function CatalogPage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const total = sections.reduce((n, s) => n + s.items.length, 0);
  const filtered = sections.filter(s => category === "All" || s.title === category).map(s => ({...s, items: s.items.filter(i => `${i.title} ${i.description} ${i.type} ${s.title}`.toLowerCase().includes(query.trim().toLowerCase()))})).filter(s => s.items.length);
  const count = filtered.reduce((n,s) => n+s.items.length,0);
  return <main className="srg-catalog">
    <div className="catalog-wrap">
      <header className="catalog-hero">
        <div className="hero-copy"><div className="kicker">SONICRESUME GROUP / NOAH</div><h1>Technology<br/><em>Catalog.</em></h1><p>Discover our software, intelligent systems and professional technology services. Built for business, creativity and everyday work.</p><a className="hero-link" href="/custom-order">Request a custom solution ↗</a></div>
        <div className="hero-art" aria-hidden="true"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="hero-core"><BrainCircuit size={76} strokeWidth={1.1}/></div><div className="sat sat-a"><Code2 size={28}/></div><div className="sat sat-b"><Cloud size={28}/></div><div className="sat sat-c"><Workflow size={28}/></div><div className="sat sat-d"><ShieldCheck size={28}/></div></div>
        <div className="hero-stats"><div><strong>{total}</strong><span>Catalog offerings</span></div><div><strong>{sections.length}</strong><span>Technology categories</span></div><div><strong>{productionApps.length}</strong><span>Application listings</span></div></div>
      </header>
      <div className="catalog-tools"><label className="search-box"><Search size={21}/><input aria-label="Search catalog" placeholder="Search applications, services, technology..." value={query} onChange={e=>setQuery(e.target.value)}/>{query && <button onClick={()=>setQuery("")} aria-label="Clear search">×</button>}</label><nav aria-label="Catalog categories" className="filters">{["All",...sections.map(s=>s.title)].map(c=><button key={c} aria-pressed={category===c} onClick={()=>setCategory(c)}>{c}</button>)}</nav><p className="results" aria-live="polite">Showing {count} of {total} offerings</p></div>
      {filtered.map((section)=>{const index=sections.findIndex(s=>s.title===section.title);return <section key={section.title} className="catalog-section" data-tone={index}><header className="section-head"><div><div className="kicker">0{index+1} / TECHNOLOGY COLLECTION</div><h2>{section.title}</h2><p>{section.description}</p></div><span>{section.items.length} offerings</span></header><div className="catalog-grid">{section.items.map(item=>{const Icon=item.icon;const external=Boolean(item.href?.startsWith("https://"));return <article className="catalog-card" key={item.title}><div className="card-art"><div className="art-grid"/><Icon size={64} strokeWidth={1.25}/><span className="status" data-status={item.badge}>{item.badge}</span></div><div className="card-copy"><div className="kicker">{item.type}</div><h3>{item.title}</h3><p>{item.description}</p><a className="card-action" href={item.badge === "Coming Soon" ? "/custom-order" : item.href || "/contact"} target={item.badge !== "Coming Soon" && item.href ? "_blank" : undefined} rel={item.href ? "noopener noreferrer" : undefined}>{item.badge === "Coming Soon" ? "Inquire About Purchase" : item.href === "/custom-order" ? "Request solution" : item.href === "/creative-studios" || item.href?.includes("/store/media") ? "Explore offering" : external ? "Open application" : "Learn more"}<span aria-hidden="true">↗</span></a></div></article>})}</div></section>})}
      {!count && <div className="empty"><h2>No matching offerings</h2><button onClick={()=>{setQuery("");setCategory("All")}}>Clear filters</button></div>}
      <details className="guarantee"><summary><ShieldCheck size={22}/> Production Guarantee</summary><p>The production guarantee applies to available products in their supported production configuration. Coming Soon listings are open for purchase inquiries and are not represented as production-ready.</p><p>Individual online environments, demonstrations, or deployed instances may occasionally be unavailable due to hosting changes, third-party services, AI providers, API availability, usage limits, or other environmental dependencies. We do not guarantee continuous availability of any specific environment or deployment.</p><p>If an application is temporarily unavailable or not functioning as expected, please contact us. We can provide or demonstrate a working version of the same product and version for verification.</p></details>
      <section className="catalog-cta"><div><div className="kicker">SONICRESUME GROUP</div><h2>Need something built around you?</h2><p>Custom development, installation, deployment and integration.</p></div><a className="hero-link" href="/custom-order">Discuss your project ↗</a></section>
      <footer className="catalog-footer"><strong>SonicResume Group</strong><a href="/">Corporate homepage</a><a href="/services">Services</a><a href="/contact">Contact</a></footer>
    </div>
    <style jsx global>{`
.srg-catalog{background:#070c17;color:#f1f5ff;min-height:100vh;padding:32px 24px 64px;font-family:Inter,system-ui,sans-serif;line-height:1.55}.srg-catalog *{box-sizing:border-box}.srg-catalog a{text-decoration:none}.srg-catalog .catalog-wrap{max-width:1320px;margin:auto}.srg-catalog .catalog-hero{position:relative;overflow:hidden;isolation:isolate;border:1px solid #263c58;border-radius:28px;background:radial-gradient(ellipse at 85% 35%,#173e66 0%,transparent 55%),linear-gradient(125deg,#101e35,#080f20);padding:clamp(24px,5vw,70px);display:grid;grid-template-columns:1.15fr 1fr;gap:32px}.srg-catalog .kicker{font-size:11px;letter-spacing:.13em;text-transform:uppercase;font-weight:750;color:#8cdbf5}.srg-catalog h1{font-size:clamp(48px,7vw,94px);line-height:.98;letter-spacing:-.06em;margin:20px 0;color:#fff}.srg-catalog h1 em{font-style:normal;color:#7dd3fc}.srg-catalog .hero-copy p{max-width:550px;color:#bdcbe0;font-size:17px;margin:24px 0}.srg-catalog .hero-link{display:inline-flex;background:#8cdef8;color:#071525;border-radius:10px;padding:13px 20px;font-weight:750;align-items:center}.srg-catalog .hero-art{position:relative;min-height:270px;display:grid;place-items:center;color:#9ce7ff}.srg-catalog .hero-core,.srg-catalog .sat{display:grid;place-items:center;border:1px solid #64c9ef88;background:linear-gradient(135deg,#234c70,#0a192e);box-shadow:0 0 35px #38bdf82b;border-radius:24px}.srg-catalog .hero-core{width:140px;height:140px;z-index:1}.srg-catalog .orbit{position:absolute;width:85%;height:75%;border:1px solid #68c8ff40;border-radius:50%;transform:rotate(-28deg)}.srg-catalog .orbit-two{transform:rotate(28deg)}.srg-catalog .sat{position:absolute;width:65px;height:65px}.srg-catalog .sat-a{top:8%;left:14%}.srg-catalog .sat-b{top:8%;right:14%}.srg-catalog .sat-c{bottom:8%;left:14%}.srg-catalog .sat-d{bottom:8%;right:14%}.srg-catalog .hero-stats{grid-column:1/-1;display:flex;flex-wrap:wrap;gap:30px;border-top:1px solid #ffffff20;padding-top:24px}.srg-catalog .hero-stats div{display:flex;flex-direction:column;min-width:120px}.srg-catalog .hero-stats strong{font-size:30px;color:white}.srg-catalog .hero-stats span{font-size:13px;color:#a9bdd4}.srg-catalog .catalog-tools{margin:32px 0 45px;padding:22px;border:1px solid #24354d;border-radius:18px;background:#101a2a}.srg-catalog .search-box{display:flex;align-items:center;gap:12px;background:#080f1d;border:1px solid #354761;border-radius:10px;padding:12px 16px;color:#8cdbf5}.srg-catalog input{background:transparent;border:0;outline:none;color:white;font:inherit;width:100%;min-width:0}.srg-catalog button{font:inherit;cursor:pointer;color:inherit}.srg-catalog .search-box button{background:none;border:0;font-size:24px}.srg-catalog .filters{display:flex;flex-wrap:wrap;gap:8px;margin-top:16px}.srg-catalog .filters button,.srg-catalog .empty button{background:#18263b;border:1px solid #34455d;border-radius:8px;padding:8px 12px;font-size:13px}.srg-catalog .filters button[aria-pressed=true]{background:#8cdef8;color:#071525;border-color:#8cdef8}.srg-catalog .results{margin:14px 0 0;color:#a8b8cc;font-size:13px}.srg-catalog .catalog-section{margin-bottom:58px;--accent:#7dd3fc;--glow:#153e60}.srg-catalog [data-tone="1"]{--accent:#c4b5fd;--glow:#39285c}.srg-catalog [data-tone="2"]{--accent:#5eead4;--glow:#16463f}.srg-catalog [data-tone="3"]{--accent:#93c5fd;--glow:#233b65}.srg-catalog [data-tone="4"]{--accent:#fcd38a;--glow:#493b24}.srg-catalog [data-tone="5"]{--accent:#a5b4fc;--glow:#30365c}.srg-catalog .section-head{display:flex;justify-content:space-between;align-items:end;gap:16px;margin-bottom:22px}.srg-catalog h2{font-size:clamp(24px,3vw,36px);letter-spacing:-.035em;line-height:1.15;margin:8px 0;color:#f5f8ff}.srg-catalog .section-head p{color:#a9b8cd;margin:8px 0 0}.srg-catalog .section-head>span{white-space:nowrap;color:#a9b8cd;font-size:13px}.srg-catalog .catalog-grid{display:flex;flex-wrap:wrap;justify-content:center;gap:18px}.srg-catalog .catalog-card{flex:0 1 calc((100% - 54px)/4);min-width:0;display:flex;flex-direction:column;overflow:hidden;border:1px solid #293b53;border-radius:16px;background:#101b2c;transition:transform .2s,border-color .2s}.srg-catalog .catalog-card:hover{transform:translateY(-4px);border-color:var(--accent)}.srg-catalog .card-art{height:145px;position:relative;display:grid;place-items:center;overflow:hidden;color:var(--accent);background:radial-gradient(ellipse at center,var(--glow),#0b1425 78%);border-bottom:1px solid #293b53}.srg-catalog .art-grid{position:absolute;inset:0;opacity:.13;background-image:linear-gradient(#b9dcff55 1px,transparent 1px),linear-gradient(90deg,#b9dcff55 1px,transparent 1px);background-size:24px 24px;mask-image:radial-gradient(ellipse,#000,transparent 80%)}.srg-catalog .card-art>svg{z-index:1;filter:drop-shadow(0 0 15px var(--accent))}.srg-catalog .status{position:absolute;top:12px;right:12px;border:1px solid #71809666;background:#101a2b;color:#cbd5e1;padding:4px 9px;border-radius:6px;font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:.06em}.srg-catalog .status[data-status="New"],.srg-catalog .status[data-status="Coming Soon"]{color:#fcd38a}.srg-catalog .status[data-status="Available"]{color:#86efac}.srg-catalog .card-copy{padding:20px;display:flex;flex-direction:column;flex:1}.srg-catalog .card-copy .kicker{color:var(--accent);font-size:10px}.srg-catalog h3{font-size:19px;line-height:1.3;margin:9px 0;color:white}.srg-catalog .card-copy p{font-size:14px;color:#b2c0d4;margin:0 0 22px;flex:1}.srg-catalog .card-action{display:flex;justify-content:space-between;align-items:center;gap:8px;border:1px solid #40536e;border-radius:8px;padding:11px 12px;color:#e7f3ff;font-size:13px;font-weight:700;background:#19283d}.srg-catalog .card-action:hover{border-color:var(--accent);color:var(--accent)}.srg-catalog .guarantee,.srg-catalog .catalog-cta,.srg-catalog .empty{padding:25px;border:1px solid #293b53;border-radius:16px;background:#101b2c;margin-bottom:24px}.srg-catalog summary{cursor:pointer;font-weight:700;color:#bce9ff}.srg-catalog summary svg{vertical-align:middle;margin-right:8px}.srg-catalog .guarantee p,.srg-catalog .catalog-cta p{color:#b2c0d4}.srg-catalog .catalog-cta,.srg-catalog .catalog-footer{display:flex;align-items:center;justify-content:space-between;gap:18px;flex-wrap:wrap}.srg-catalog .catalog-footer{border-top:1px solid #293b53;padding-top:24px;color:#a9b8cd;font-size:13px}.srg-catalog .catalog-footer a{color:#bce9ff}.srg-catalog :focus-visible{outline:2px solid #8cdef8;outline-offset:4px}.srg-catalog .search-box:focus-within{outline:2px solid #8cdef8}@media(max-width:1100px){.srg-catalog .catalog-card{flex-basis:calc((100% - 36px)/3)}}@media(max-width:780px){.srg-catalog .catalog-card{flex-basis:calc((100% - 18px)/2)}.srg-catalog .catalog-hero{grid-template-columns:1fr}.srg-catalog .hero-art{min-height:230px}}@media(max-width:520px){.srg-catalog{padding:16px 12px 40px}.srg-catalog .catalog-card{flex-basis:100%}.srg-catalog .section-head{align-items:start;flex-direction:column}.srg-catalog .hero-art{display:none}.srg-catalog .catalog-tools{padding:14px}}@media(prefers-reduced-motion:reduce){.srg-catalog .catalog-card{transition:none}.srg-catalog .catalog-card:hover{transform:none}}
`}</style>
  </main>;
}
