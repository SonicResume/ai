import Link from "next/link";

export const metadata = {
title: "Services | SonicResume Group",
description:
"AI, software engineering, automation, infrastructure, and digital systems.",
};

const services = [
{
n: "01",
type: "AI SYSTEMS",
title: "Local AI & Private Models",
text: "Private AI environments, local models, GPU configuration, Ollama, Open WebUI and secure deployments.",
},
{
n: "02",
type: "CREATIVE AI",
title: "ComfyUI & Media",
text: "Image, video, voice and creative AI workflows with custom nodes and production pipelines.",
},
{
n: "03",
type: "APPLICATIONS",
title: "Custom Software",
text: "Purpose-built web applications, SaaS platforms, dashboards, portals and business tools.",
},
{
n: "04",
type: "ENGINEERING",
title: "Python & Backend",
text: "FastAPI services, databases, authentication, queues, APIs and business logic.",
},
{
n: "05",
type: "INTEGRATION",
title: "APIs & Connected Systems",
text: "Connect AI, payments, databases, third-party platforms and internal applications.",
},
{
n: "06",
type: "AUTOMATION",
title: "Business Automation",
text: "Automated workflows that move information, trigger actions and eliminate repetitive work.",
},
{
n: "07",
type: "COMMUNICATION",
title: "Voice, SMS & AI Chat",
text: "Voice agents, phone systems, SMS backends, website assistants and AI communication.",
},
{
n: "08",
type: "COMMERCE",
title: "Payments & Billing",
text: "Checkout, subscriptions, customer accounts, licensing, invoices and billing systems.",
},
{
n: "09",
type: "INFRASTRUCTURE",
title: "Cloud & Deployment",
text: "Linux servers, Docker, VPS, Vercel, domains, SSL, backups and monitoring.",
},
{
n: "10",
type: "SECURITY",
title: "Private & Protected Systems",
text: "Controlled-access applications, protected models, licensing and secure environments.",
},
{
n: "11",
type: "SUPPORT",
title: "Debugging & Code Repair",
text: "Broken builds, deployment failures, configuration problems and production bugs.",
},
{
n: "12",
type: "COMPLETE SYSTEMS",
title: "End-to-End Development",
text: "Complete systems combining applications, AI, backend, infrastructure and automation.",
},
];

export default function ServicesPage() {
return ( <main className="services-page"> <div className="background-glow glow-one" /> <div className="background-glow glow-two" />

  <section className="hero">
    <div className="hero-copy">
      <span className="eyebrow">WHAT WE BUILD</span>

      <h1>
        Technology
        <br />
        <em>that works.</em>
      </h1>

      <p>
        AI systems, software, automation and infrastructure built
        around the project — not forced into a package.
      </p>

      <Link href="/custom-order" className="primary-button">
        Start a project
        <span>↗</span>
      </Link>
    </div>

    <div className="hero-art" aria-hidden="true">
      <div className="circle circle-large" />
      <div className="circle circle-medium" />
      <div className="circle circle-small" />

      <div className="hero-core">
        <strong>SR</strong>
        <span>BUILD</span>
      </div>

      <div className="orbit-dot dot-one">AI</div>
      <div className="orbit-dot dot-two">API</div>
      <div className="orbit-dot dot-three">DATA</div>
    </div>
  </section>

  <div className="category-line">
    <span>AI</span>
    <i />
    <span>SOFTWARE</span>
    <i />
    <span>AUTOMATION</span>
    <i />
    <span>INFRASTRUCTURE</span>
  </div>

  <section className="catalog">
    <div className="catalog-header">
      <div>
        <span className="eyebrow">CAPABILITIES</span>
        <h2>
          One project.
          <br />
          <em>Many possibilities.</em>
        </h2>
      </div>

      <p>
        Start with one service or combine multiple capabilities
        into a complete technology system.
      </p>
    </div>

    <div className="service-grid">
      {services.map((service) => (
        <article className="service-card" key={service.n}>
          <div className="card-number">{service.n}</div>

          <div className="card-type">{service.type}</div>

          <div className="card-line" />

          <h3>{service.title}</h3>

          <p>{service.text}</p>

          <div className="card-bottom">
            <span>ENGINEERING SERVICE</span>
            <b>↗</b>
          </div>
        </article>
      ))}
    </div>
  </section>

  <section className="system">
    <div className="system-graphic">
      <div className="grid" />

      <div className="system-ring ring-one" />
      <div className="system-ring ring-two" />

      <div className="system-core">
        <strong>∞</strong>
        <span>CONNECTED</span>
      </div>

      <span className="system-node node-ai">AI</span>
      <span className="system-node node-api">API</span>
      <span className="system-node node-data">DATA</span>
      <span className="system-node node-cloud">CLOUD</span>
    </div>

    <div className="system-copy">
      <span className="eyebrow">THE APPROACH</span>

      <h2>
        Make the pieces
        <br />
        <em>work together.</em>
      </h2>

      <p>
        Your AI can connect to your application. Your application
        can connect to your database. Your payments can connect to
        your customer accounts.
      </p>

      <p>
        We build the connections so the technology operates as one
        system instead of a pile of unrelated tools.
      </p>

      <Link href="/custom-order" className="text-link">
        Tell us what you're building
        <span>→</span>
      </Link>
    </div>
  </section>

  <section className="cta">
    <span className="eyebrow">HAVE A PROJECT?</span>

    <h2>
      Let's build
      <br />
      <em>something useful.</em>
    </h2>

    <p>
      Give us the idea, problem or system you want to create.
    </p>

    <div className="actions">
      <Link href="/custom-order" className="primary-button">
        Start a custom order
        <span>↗</span>
      </Link>

      <Link href="/contact" className="secondary-button">
        Contact us
      </Link>
    </div>
  </section>

  <footer>
    <div>
      <strong>SonicResume Group</strong>
      <span>AI • SOFTWARE • ENGINEERING</span>
    </div>

    <div className="footer-links">
      <Link href="/">Home</Link>
      <Link href="/services">Services</Link>
      <Link href="/custom-order">Custom Order</Link>
      <Link href="/contact">Contact</Link>
    </div>
  </footer>

  <style>{`
    * {
      box-sizing: border-box;
    }

    html,
    body {
      margin: 0;
      padding: 0;
    }

    .services-page {
      position: relative;
      min-height: 100vh;
      overflow: hidden;
      background:
        radial-gradient(
          circle at 12% 8%,
          rgba(45, 125, 255, 0.22),
          transparent 30%
        ),
        radial-gradient(
          circle at 88% 35%,
          rgba(50, 110, 255, 0.14),
          transparent 32%
        ),
        linear-gradient(
          135deg,
          #08285d 0%,
          #0a3477 42%,
          #071f49 100%
        );
      color: #eef6ff;
      font-family:
        Inter,
        ui-sans-serif,
        system-ui,
        -apple-system,
        BlinkMacSystemFont,
        "Segoe UI",
        sans-serif;
    }

    .background-glow {
      position: absolute;
      width: 380px;
      height: 380px;
      border-radius: 50%;
      filter: blur(100px);
      pointer-events: none;
    }

    .glow-one {
      top: 700px;
      left: -260px;
      background: rgba(38, 126, 255, 0.2);
    }

    .glow-two {
      top: 1700px;
      right: -260px;
      background: rgba(29, 102, 255, 0.18);
    }

    .top,
    .hero,
    .category-line,
    .catalog,
    .system,
    footer {
      width: min(1180px, calc(100% - 48px));
      margin-left: auto;
      margin-right: auto;
    }

    .top {
      position: relative;
      z-index: 5;
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 28px 0;
      border-bottom: 1px solid rgba(255, 255, 255, 0.1);
    }

    .brand {
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .brand-mark {
      display: grid;
      place-items: center;
      width: 38px;
      height: 38px;
      border: 1px solid rgba(255, 255, 255, 0.3);
      border-radius: 10px;
      background: linear-gradient(
        135deg,
        #2084ff,
        #1755d5
      );
      font-size: 11px;
      font-weight: 900;
      box-shadow: 0 8px 30px rgba(20, 105, 255, 0.3);
    }

    .brand strong,
    .brand small {
      display: block;
    }

    .brand strong {
      font-size: 13px;
      letter-spacing: -0.2px;
    }

    .brand small {
      margin-top: 3px;
      color: rgba(230, 242, 255, 0.55);
      font-family: ui-monospace, monospace;
      font-size: 7px;
      letter-spacing: 1.4px;
    }

    nav {
      display: flex;
      gap: 25px;
    }

    nav a {
      color: rgba(235, 245, 255, 0.62);
      text-decoration: none;
      font-size: 11px;
      font-weight: 700;
    }

    nav a:hover,
    nav a.active {
      color: white;
    }

    .hero {
      position: relative;
      z-index: 2;
      min-height: 530px;
      display: grid;
      grid-template-columns: 1.1fr 0.9fr;
      align-items: center;
      gap: 50px;
    }

    .eyebrow {
      color: #6db1ff;
      font-family: ui-monospace, monospace;
      font-size: 9px;
      font-weight: 900;
      letter-spacing: 3px;
    }

    .hero h1 {
      margin: 16px 0 20px;
      color: white;
      font-size: clamp(58px, 7vw, 92px);
      line-height: 0.88;
      letter-spacing: -6px;
    }

    .hero h1 em,
    h2 em {
      color: #79b8ff;
      font-style: normal;
    }

    .hero p {
      max-width: 530px;
      margin: 0 0 27px;
      color: rgba(225, 239, 255, 0.7);
      font-size: 16px;
      line-height: 1.75;
    }

    .primary-button,
    .secondary-button {
      display: inline-flex;
      align-items: center;
      gap: 25px;
      padding: 14px 18px;
      text-decoration: none;
      font-size: 11px;
      font-weight: 900;
    }

    .primary-button {
      color: white;
      background: linear-gradient(
        135deg,
        #2385ff,
        #1554d2
      );
      border: 1px solid rgba(255, 255, 255, 0.2);
      box-shadow: 0 12px 35px rgba(0, 55, 170, 0.35);
    }

    .primary-button span {
      font-size: 16px;
    }

    .hero-art {
      position: relative;
      width: 390px;
      height: 390px;
      margin-left: auto;
    }

    .circle {
      position: absolute;
      left: 50%;
      top: 50%;
      border: 1px solid rgba(115, 181, 255, 0.2);
      border-radius: 50%;
      transform: translate(-50%, -50%);
    }

    .circle-large {
      width: 380px;
      height: 380px;
    }

    .circle-medium {
      width: 270px;
      height: 270px;
      border-color: rgba(91, 153, 255, 0.28);
    }

    .circle-small {
      width: 165px;
      height: 165px;
      border-color: rgba(107, 177, 255, 0.35);
    }

    .hero-core {
      position: absolute;
      left: 50%;
      top: 50%;
      width: 105px;
      height: 105px;
      display: grid;
      place-content: center;
      transform: translate(-50%, -50%);
      border-radius: 50%;
      text-align: center;
      background: linear-gradient(
        135deg,
        #278cff,
        #194ecb
      );
      box-shadow:
        0 0 70px rgba(32, 127, 255, 0.45),
        inset 0 0 30px rgba(255, 255, 255, 0.1);
    }

    .hero-core strong {
      font-size: 25px;
    }

    .hero-core span {
      margin-top: 3px;
      color: rgba(255,255,255,.65);
      font-family: ui-monospace, monospace;
      font-size: 6px;
      letter-spacing: 2px;
    }

    .orbit-dot {
      position: absolute;
      display: grid;
      place-items: center;
      width: 34px;
      height: 34px;
      border: 1px solid rgba(124, 191, 255, 0.35);
      border-radius: 50%;
      background: rgba(6, 35, 82, 0.9);
      color: #7fc0ff;
      font-family: ui-monospace, monospace;
      font-size: 7px;
      font-weight: 900;
      box-shadow: 0 8px 25px rgba(0,0,0,.2);
    }

    .dot-one {
      top: 30px;
      left: 80px;
    }

    .dot-two {
      right: 25px;
      top: 145px;
    }

    .dot-three {
      left: 45px;
      bottom: 45px;
    }

    .category-line {
      position: relative;
      z-index: 2;
      display: flex;
      align-items: center;
      gap: 15px;
      padding: 18px 0;
      border-top: 1px solid rgba(255,255,255,.12);
      border-bottom: 1px solid rgba(255,255,255,.12);
      color: rgba(219,237,255,.52);
      font-family: ui-monospace, monospace;
      font-size: 8px;
      font-weight: 800;
      letter-spacing: 1.8px;
    }

    .category-line i {
      width: 4px;
      height: 4px;
      border-radius: 50%;
      background: #4d9cff;
    }

    .catalog {
      position: relative;
      z-index: 2;
      padding: 95px 0 110px;
    }

    .catalog-header {
      display: flex;
      align-items: end;
      justify-content: space-between;
      gap: 50px;
      margin-bottom: 40px;
    }

    h2 {
      margin: 14px 0 0;
      color: white;
      font-size: clamp(42px, 5vw, 64px);
      line-height: .93;
      letter-spacing: -4px;
    }

    .catalog-header p {
      max-width: 350px;
      margin: 0;
      color: rgba(219, 235, 255, .62);
      font-size: 13px;
      line-height: 1.8;
    }

    .service-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 12px;
    }

    .service-card {
      position: relative;
      min-height: 285px;
      display: flex;
      flex-direction: column;
      padding: 22px;
      overflow: hidden;
      border: 1px solid rgba(155, 204, 255, .16);
      background: rgba(4, 29, 69, .62);
      box-shadow:
        inset 0 1px 0 rgba(255,255,255,.04),
        0 12px 35px rgba(0,0,0,.12);
      transition:
        transform .25s ease,
        border-color .25s ease,
        background .25s ease;
    }

    .service-card::before {
      content: "";
      position: absolute;
      top: -70px;
      right: -70px;
      width: 150px;
      height: 150px;
      border-radius: 50%;
      background: rgba(42, 132, 255, .16);
      filter: blur(30px);
    }

    .service-card:hover {
      transform: translateY(-5px);
      border-color: rgba(91, 169, 255, .4);
      background: rgba(7, 42, 91, .78);
    }

    .card-number {
      color: #5da9ff;
      font-family: ui-monospace, monospace;
      font-size: 10px;
      font-weight: 900;
    }

    .card-type {
      margin-top: 7px;
      color: rgba(204, 229, 255, .48);
      font-family: ui-monospace, monospace;
      font-size: 7px;
      font-weight: 800;
      letter-spacing: 1.5px;
    }

    .card-line {
      width: 30px;
      height: 2px;
      margin: 25px 0 17px;
      background: linear-gradient(
        90deg,
        #2b8cff,
        transparent
      );
    }

    .service-card h3 {
      position: relative;
      z-index: 1;
      margin: 0 0 10px;
      color: #f4f9ff;
      font-size: 20px;
      line-height: 1.1;
      letter-spacing: -.7px;
    }

    .service-card p {
      position: relative;
      z-index: 1;
      margin: 0;
      color: rgba(211, 229, 249, .58);
      font-size: 12px;
      line-height: 1.7;
    }

    .card-bottom {
      position: relative;
      z-index: 1;
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-top: auto;
      padding-top: 17px;
      border-top: 1px solid rgba(255,255,255,.08);
    }

    .card-bottom span {
      color: rgba(198, 221, 246, .38);
      font-family: ui-monospace, monospace;
      font-size: 6px;
      letter-spacing: 1.2px;
    }

    .card-bottom b {
      color: #55a7ff;
      font-size: 15px;
    }

    .system {
      position: relative;
      z-index: 2;
      display: grid;
      grid-template-columns: 1fr 1fr;
      align-items: center;
      gap: 85px;
      padding: 95px 0;
      border-top: 1px solid rgba(255,255,255,.1);
      border-bottom: 1px solid rgba(255,255,255,.1);
    }

    .system-graphic {
      position: relative;
      height: 400px;
      overflow: hidden;
      border: 1px solid rgba(128, 190, 255, .14);
      background: rgba(3, 25, 61, .45);
    }

    .grid {
      position: absolute;
      inset: 0;
      opacity: .3;
      background-image:
        linear-gradient(
          rgba(90, 164, 255, .15) 1px,
          transparent 1px
        ),
        linear-gradient(
          90deg,
          rgba(90, 164, 255, .15) 1px,
          transparent 1px
        );
      background-size: 30px 30px;
    }

    .system-ring {
      position: absolute;
      left: 50%;
      top: 50%;
      border: 1px solid rgba(72, 153, 255, .2);
      border-radius: 50%;
      transform: translate(-50%, -50%);
    }

    .ring-one {
      width: 180px;
      height: 180px;
    }

    .ring-two {
      width: 300px;
      height: 300px;
    }

    .system-core {
      position: absolute;
      left: 50%;
      top: 50%;
      width: 105px;
      height: 105px;
      display: grid;
      place-content: center;
      transform: translate(-50%, -50%);
      border-radius: 50%;
      background: linear-gradient(
        135deg,
        #2184ff,
        #174cc8
      );
      text-align: center;
      box-shadow: 0 0 60px rgba(27, 117, 255, .35);
    }

    .system-core strong {
      font-size: 28px;
    }

    .system-core span {
      color: rgba(255,255,255,.62);
      font-family: ui-monospace, monospace;
      font-size: 6px;
      letter-spacing: 2px;
    }

    .system-node {
      position: absolute;
      padding: 8px 11px;
      border: 1px solid rgba(111, 182, 255, .25);
      background: rgba(5, 35, 78, .9);
      color: #70b6ff;
      font-family: ui-monospace, monospace;
      font-size: 7px;
      font-weight: 900;
    }

    .node-ai {
      top: 15%;
      left: 14%;
    }

    .node-api {
      top: 25%;
      right: 12%;
    }

    .node-data {
      bottom: 18%;
      left: 15%;
    }

    .node-cloud {
      right: 12%;
      bottom: 17%;
    }

    .system-copy p {
      max-width: 500px;
      color: rgba(216, 233, 251, .63);
      font-size: 14px;
      line-height: 1.85;
    }

    .text-link {
      display: inline-flex;
      align-items: center;
      gap: 25px;
      margin-top: 15px;
      padding-bottom: 8px;
      border-bottom: 1px solid #4b9fff;
      color: #70b7ff;
      text-decoration: none;
      font-size: 11px;
      font-weight: 900;
    }

    .cta {
      position: relative;
      z-index: 2;
      padding: 125px 24px;
      text-align: center;
      background:
        radial-gradient(
          circle at center,
          rgba(38, 132, 255, .16),
          transparent 42%
        );
    }

    .cta h2 {
      margin-bottom: 20px;
    }

    .cta p {
      color: rgba(216, 233, 251, .62);
      font-size: 14px;
    }

    .actions {
      display: flex;
      justify-content: center;
      gap: 10px;
      margin-top: 28px;
      flex-wrap: wrap;
    }

    .secondary-button {
      color: #c9e2ff;
      border: 1px solid rgba(139, 198, 255, .25);
      background: rgba(4, 31, 70, .5);
    }

    footer {
      position: relative;
      z-index: 2;
      display: flex;
      justify-content: space-between;
      gap: 30px;
      padding: 30px 0;
      border-top: 1px solid rgba(255,255,255,.1);
      color: rgba(207, 227, 249, .42);
      font-family: ui-monospace, monospace;
      font-size: 7px;
    }

    footer strong,
    footer span {
      display: block;
    }

    footer strong {
      margin-bottom: 5px;
      color: rgba(235, 245, 255, .8);
      font-family: Inter, sans-serif;
      font-size: 13px;
    }

    .footer-links {
      display: flex;
      gap: 20px;
      flex-wrap: wrap;
    }

    .footer-links a {
      color: rgba(211, 230, 249, .5);
      text-decoration: none;
    }

    .footer-links a:hover {
      color: #72b8ff;
    }

    @media (max-width: 900px) {
      nav {
        display: none;
      }

      .hero {
        grid-template-columns: 1fr;
        padding: 70px 0;
      }

      .hero-art {
        width: 320px;
        height: 320px;
        margin: 0 auto;
      }

      .circle-large {
        width: 310px;
        height: 310px;
      }

      .catalog-header {
        display: block;
      }

      .catalog-header p {
        margin-top: 25px;
      }

      .service-grid {
        grid-template-columns: repeat(2, 1fr);
      }

      .system {
        grid-template-columns: 1fr;
        gap: 50px;
      }
    }

    @media (max-width: 620px) {
      .top,
      .hero,
      .category-line,
      .catalog,
      .system,
      footer {
        width: min(100% - 30px, 1180px);
      }

      .brand small {
        display: none;
      }

      .hero h1 {
        font-size: 56px;
        letter-spacing: -4px;
      }

      .category-line {
        flex-wrap: wrap;
        gap: 9px;
      }

      .service-grid {
        grid-template-columns: 1fr;
      }

      .service-card {
        min-height: 260px;
      }

      .system-graphic {
        height: 340px;
      }

      footer {
        flex-direction: column;
      }
    }
  `}</style>
</main>

);
}
