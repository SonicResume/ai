"use client";

import Link from "next/link";

const services = [
  {
    title: "AI Engineering",
    text: "Agents, RAG, private models, APIs and complete AI application backends.",
    tag: "AI / SYSTEMS",
    image: "/ai-engineer.png",
  },
  {
    title: "Python & Backend",
    text: "FastAPI, databases, authentication, queues, integrations and business logic.",
    tag: "PYTHON / API",
    image: "/python-backend.png",
  },
  {
    title: "ComfyUI & Media",
    text: "Image, video, music, voice and creative AI workflows, custom nodes and production pipelines.",
    tag: "COMFYUI / MEDIA",
    image: "/comfyui-media.png",
  },
  {
    title: "Local AI",
    text: "Ollama, Open WebUI, GPUs, private models and self-hosted AI environments.",
    tag: "LOCAL / GPU",
    image: "/local-ai.png",
  },
  {
    title: "Cloud & Deployment",
    text: "Docker, Linux, cloud servers, APIs, monitoring and production infrastructure.",
    tag: "CLOUD / DEVOPS",
    image: "/cloud-eployment.png",
  },
  {
    title: "Voice, Calls & SMS",
    text: "Voice agents, phone systems, SMS backends, messaging and communication APIs.",
    tag: "VOICE / SMS",
    image: "/voice-calls-sms.png",
  },
];

const stack = [
  "Python",
  "Node.js",
  "Next.js",
  "React",
  "FastAPI",
  "PostgreSQL",
  "Docker",
  "Linux",
  "PyTorch",
  "Ollama",
  "ComfyUI",
  "Dify",
  "Open WebUI",
  "n8n",
  "AI Agents",
  "RAG",
  "Voice AI",
  "SMS",
  "Cloud",
  "GPU Infrastructure",
];

export default function Page() {
  return (
    <main className="page">

      {/* ================= HERO ================= */}

      <section className="hero">

        <div className="hero-image" />

        <div className="hero-grid" />

        <div className="hero-glow glow-one" />
        <div className="hero-glow glow-two" />

        <div className="hero-content">

          <div className="live-badge">
            <span />
            SYSTEMS ONLINE
          </div>

          <div className="eyebrow">
           TECHNOLOGY • AUTOMATION • DEVELOPMENT
          </div>

          <h1>
            Software
            <br />
            <span>Systems & Digital</span>
            <br />
            Engineering.
          </h1>

          <div className="hero-actions">

           <Link href="/custom-order" className="primary-button">
              Start a project
              <b>→</b>
            </Link>

            <Link href="/services" className="secondary-button">
              Explore capabilities
            </Link>

          </div>

          <div className="hero-metrics">

            <div>
              <strong>AI</strong>
              <span>Systems</span>
            </div>

            <div>
              <strong>PY</strong>
              <span>Backend</span>
            </div>

            <div>
              <strong>GPU</strong>
              <span>Infrastructure</span>
            </div>

            <div>
              <strong>API</strong>
              <span>Integrations</span>
            </div>

          </div>

        </div>

        {/* FLOATING SYSTEM PANEL */}

        <div className="floating-panel">

          <div className="panel-header">
            <span>SONICRESUME ENGINE</span>
            <span className="panel-live">● LIVE</span>
          </div>

          <div className="panel-lines">

            <div>
              <span>AI RUNTIME</span>
              <b>ONLINE</b>
            </div>

            <div>
              <span>PYTHON API</span>
              <b>ONLINE</b>
            </div>

            <div>
              <span>DATABASE</span>
              <b>CONNECTED</b>
            </div>

            <div>
              <span>DEPLOYMENT</span>
              <b>ACTIVE</b>
            </div>

          </div>

          <div className="activity">
            <span />
            processing request
            <i />
            <i />
            <i />
          </div>

        </div>

        <div className="scroll">
          SCROLL TO EXPLORE
          <span>↓</span>
        </div>

      </section>

      {/* ================= INTRO ================= */}

      <section className="intro">

        <div className="intro-kicker">
          SOFTWARE ENGINEERING
        </div>

        <div className="intro-layout">

          <h2>
            We build 
            <br />
            <em>complete systems.</em>
          </h2>

          <div>

            <p className="intro-main">
              Technology is bigger than AI.
            </p>

            <p>
              We create the applications around it — Python services,
              databases, APIs, automation, interfaces, infrastructure,
              deployment and communication systems.
            </p>

          </div>

        </div>

        <div className="signal-line">
          <span />
          <span />
          <span />
          <span />
          <span />
          <span />
          <span />
          <span />
        </div>

      </section>

      {/* ================= SERVICES ================= */}

      <section className="services">

        <div className="section-top">

          <div>
            <span>01 / CAPABILITIES</span>

            <h2>
              What we
              <br />
              <em>build.</em>
            </h2>
          </div>

          <p>
            From one backend service to an entire AI-powered
            product ecosystem.
          </p>

        </div>

        <div className="service-grid">

          {services.map((service, index) => (

            <article
              className="service-card"
              key={service.title}
            >

              <img
                src={service.image}
                alt=""
              />

              <div className="service-shade" />

              <div className="card-top">

                <span>{service.tag}</span>

                <b>
                  0{index + 1}
                </b>

              </div>

              <div className="card-content">

                <div className="card-line" />

                <h3>
                  {service.title}
                </h3>

                <p>
                  {service.text}
                </p>

                <div className="card-bottom">
                  <span>ENGINEERING</span>
                  <strong>↗</strong>
                </div>

              </div>

            </article>

          ))}

        </div>

      </section>

      {/* ================= LIVE SYSTEM ================= */}

      <section className="system-section">

        <div className="system-copy">

          <span>02 / THE ENGINE</span>

          <h2>
            Everything
            <br />
            <em>connected.</em>
          </h2>

          <p>
            Your AI doesn't live by itself. We connect models,
            applications, databases, APIs, users, automation and
            infrastructure into one working system.
          </p>

          <div className="system-tags">
            <span>API</span>
            <span>DATABASE</span>
            <span>AI MODEL</span>
            <span>PYTHON</span>
            <span>DOCKER</span>
            <span>CLOUD</span>
          </div>

        </div>

        <div className="system-visual">

          <div className="system-grid" />

          <div className="connection c1" />
          <div className="connection c2" />
          <div className="connection c3" />
          <div className="connection c4" />

          <div className="system-node node-ai">
            <small>AI</small>
            <strong>MODEL</strong>
          </div>

          <div className="system-node node-api">
            <small>PY</small>
            <strong>API</strong>
          </div>

          <div className="system-node node-db">
            <small>DB</small>
            <strong>DATA</strong>
          </div>

          <div className="system-node node-cloud">
            <small>☁</small>
            <strong>CLOUD</strong>
          </div>

          <div className="system-core">
            <div className="core-ring" />
            <strong>SONIC</strong>
            <span>ENGINE</span>
          </div>

          <div className="data-stream stream-one" />
          <div className="data-stream stream-two" />

        </div>

      </section>

      {/* ================= STACK ================= */}

      <section className="stack-section">

        <div className="stack-heading">

          <span>03 / TECHNOLOGY</span>

          <h2>
            Built across
            <br />
            <em>the entire stack.</em>
          </h2>

         <p className="stack-description">
           Complete technology behind your product — from
           modern interfaces and Python backends to AI systems, APIs,
           databases, automation, and production infrastructure.
         </p>

        </div>

        <div className="stack-wall">

          {stack.map((item, index) => (

            <div
              className="stack-item"
              key={item}
            >
              <span>
                {String(index + 1).padStart(2, "0")}
              </span>

              <strong>
                {item}
              </strong>

              <i>↗</i>
            </div>

          ))}

        </div>

      </section>

      {/* ================= CTA ================= */}

      <section className="cta">

        <div className="cta-image" />

        <div className="cta-glow" />

        <div className="cta-content">

          <div className="cta-status">
            <span />
            READY TO BUILD
          </div>

          <span className="cta-kicker">
            04 / START HERE
          </span>

          <h2>
            Have the idea?
            <br />
            <em>Let's build the system.</em>
          </h2>

          <p>
            Tell us what you're trying to build. We'll figure out
            the AI, backend, infrastructure, automation and
            deployment around it.
          </p>

          <Link href="/custom-order" className="cta-button">
            Place an order
            <span>→</span>
          </Link>

        </div>

        <div className="cta-orbit orbit-a" />
        <div className="cta-orbit orbit-b" />

      </section>

      {/* ================= FOOTER ================= */}

      <footer className="footer">

        <div>
          <strong>SonicResume Group</strong>
          <span>AI • SOFTWARE • ENGINEERING</span>
        </div>

        <div>
          Python • AI • Cloud • Automation • Media
        </div>

      </footer>

      <style jsx>{`

        * {
          box-sizing: border-box;
        }

        .page {
          min-height: 100vh;
          background: #05070b;
          color: white;
          font-family: Inter, system-ui, sans-serif;
          overflow: hidden;
        }

        /* HERO */

        .hero {
          position: relative;
          min-height: 820px;
          overflow: hidden;
          isolation: isolate;
        }

        .hero-image {
          position: absolute;
          inset: 0;
          background:
            linear-gradient(
              90deg,
              rgba(2,6,23,.98) 0%,
              rgba(2,6,23,.82) 42%,
              rgba(2,6,23,.32) 100%
            ),
            linear-gradient(
              0deg,
              rgba(2,6,23,.9),
              transparent 60%
            ),
            url("/ai-system.png");

          background-size: cover;
          background-position: center;
          transform: scale(1.04);
          animation: heroZoom 18s ease-in-out infinite alternate;
        }

        @keyframes heroZoom {
          from {
            transform: scale(1.04);
          }
          to {
            transform: scale(1.1);
          }
        }

        .hero-grid {
          position: absolute;
          inset: 0;
          opacity: .16;
          background-image:
            linear-gradient(rgba(147,197,253,.12) 1px, transparent 1px),
            linear-gradient(90deg, rgba(147,197,253,.12) 1px, transparent 1px);
          background-size: 55px 55px;
          mask-image: linear-gradient(to right, black, transparent 80%);
        }

        .hero-glow {
          position: absolute;
          border-radius: 50%;
          filter: blur(80px);
          pointer-events: none;
        }

        .glow-one {
          width: 400px;
          height: 400px;
          right: 5%;
          top: 10%;
          background: rgba(37,99,235,.28);
          animation: floatGlow 8s ease-in-out infinite alternate;
        }

        .glow-two {
          width: 280px;
          height: 280px;
          right: 35%;
          bottom: 5%;
          background: rgba(124,58,237,.2);
          animation: floatGlow 10s ease-in-out infinite alternate-reverse;
        }

        @keyframes floatGlow {
          from {
            transform: translate(0,0);
          }
          to {
            transform: translate(-40px,30px);
          }
        }

        .hero-content {
          position: relative;
          z-index: 5;
          max-width: 850px;
          padding: 120px max(30px, calc((100vw - 1250px) / 2));
        }

        .live-badge {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          padding: 8px 12px;
          margin-bottom: 28px;
          border: 1px solid rgba(74,222,128,.25);
          background: rgba(0,0,0,.35);
          backdrop-filter: blur(15px);
          color: #bbf7d0;
          font-family: monospace;
          font-size: 9px;
          font-weight: 900;
          letter-spacing: 2px;
        }

        .live-badge span {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #4ade80;
          box-shadow: 0 0 14px #4ade80;
          animation: pulse 1.5s infinite;
        }

        @keyframes pulse {
          50% {
            opacity: .35;
            transform: scale(.7);
          }
        }

        .eyebrow {
          color: #93c5fd;
          font-size: 11px;
          font-weight: 900;
          letter-spacing: 4px;
        }

        .hero h1 {
          margin: 22px 0;
          max-width: 850px;
          font-size: clamp(55px, 7vw, 100px);
          line-height: .92;
          letter-spacing: -6px;
        }

        .hero h1 span {
          color: #94a3b8;
        }

        .hero-content {
          position: relative;
          z-index: 5;
          max-width: 850px;
          padding: 120px max(30px, calc((100vw - 1250px) / 2));
        }

       .hero-content > p {
         max-width: 650px;
         color: #cbd5e1;
         font-size: 18px;
         line-height: 1.75;
        }
         
        .hero-actions {
          display: flex;
          gap: 12px;
          flex-wrap: wrap;
          margin-top: 32px;
        }

        .primary-button,
        .secondary-button,
        .cta-button {
          display: inline-flex;
          align-items: center;
          gap: 25px;
          padding: 16px 20px;
          text-decoration: none;
          font-size: 12px;
          font-weight: 900;
          transition: .25s;
        }

        .primary-button {
          color: #020617;
          background: white;
        }

        .primary-button:hover {
          transform: translateY(-3px);
          box-shadow: 0 15px 40px rgba(255,255,255,.15);
        }

        .secondary-button {
          color: white;
          border: 1px solid rgba(255,255,255,.2);
          background: rgba(255,255,255,.06);
          backdrop-filter: blur(15px);
        }

        .secondary-button:hover {
          background: rgba(255,255,255,.12);
        }

        .hero-metrics {
          display: flex;
          gap: 0;
          margin-top: 70px;
        }

        .hero-metrics div {
          min-width: 130px;
          padding: 0 25px;
          border-left: 1px solid rgba(255,255,255,.15);
        }

        .hero-metrics div:first-child {
          padding-left: 0;
          border-left: 0;
        }

        .hero-metrics strong,
        .hero-metrics span {
          display: block;
        }

        .hero-metrics strong {
          font-family: monospace;
          font-size: 18px;
        }

        .hero-metrics span {
          margin-top: 5px;
          color: #64748b;
          font-size: 9px;
          font-weight: 800;
          letter-spacing: 1px;
        }

        /* FLOATING PANEL */

        .floating-panel {
          position: absolute;
          z-index: 6;
          right: 7%;
          top: 32%;
          width: 290px;
          padding: 18px;
          border: 1px solid rgba(255,255,255,.16);
          background: rgba(2,6,23,.62);
          backdrop-filter: blur(20px);
          box-shadow: 0 30px 80px rgba(0,0,0,.35);
          animation: panelFloat 6s ease-in-out infinite;
        }

        @keyframes panelFloat {
          50% {
            transform: translateY(-12px);
          }
        }

        .panel-header {
          display: flex;
          justify-content: space-between;
          padding-bottom: 14px;
          border-bottom: 1px solid rgba(255,255,255,.1);
          color: #94a3b8;
          font-family: monospace;
          font-size: 8px;
          letter-spacing: 1px;
        }

        .panel-live {
          color: #4ade80;
        }

        .panel-lines {
          padding: 12px 0;
        }

        .panel-lines div {
          display: flex;
          justify-content: space-between;
          padding: 9px 0;
          color: #64748b;
          font-family: monospace;
          font-size: 8px;
        }

        .panel-lines b {
          color: #93c5fd;
        }

        .activity {
          display: flex;
          align-items: center;
          gap: 5px;
          color: #64748b;
          font-family: monospace;
          font-size: 8px;
        }

        .activity span {
          width: 5px;
          height: 5px;
          border-radius: 50%;
          background: #4ade80;
        }

        .activity i {
          width: 3px;
          height: 3px;
          border-radius: 50%;
          background: #334155;
          animation: activity 1.2s infinite;
        }

        .activity i:nth-child(4) {
          animation-delay: .2s;
        }

        .activity i:nth-child(5) {
          animation-delay: .4s;
        }

        @keyframes activity {
          50% {
            background: #60a5fa;
          }
        }

        .scroll {
          position: absolute;
          right: 35px;
          bottom: 25px;
          color: #64748b;
          font-family: monospace;
          font-size: 8px;
          letter-spacing: 2px;
        }

        .scroll span {
          margin-left: 10px;
          color: white;
        }

        /* GENERAL */

        .intro,
        .services,
        .stack-section {
          max-width: 1300px;
          margin: auto;
          padding: 120px 30px;
        }

        .intro-kicker,
        .section-top span,
        .system-copy > span,
        .stack-heading > span,
        .cta-kicker {
          color: #60a5fa;
          font-family: monospace;
          font-size: 10px;
          font-weight: 900;
          letter-spacing: 3px;
        }

        .intro-layout {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 100px;
          margin-top: 25px;
        }

        .intro h2,
        .section-top h2,
        .system-copy h2,
        .stack-heading h2,
        .cta h2 {
          margin: 0;
          font-size: clamp(45px, 5vw, 78px);
          line-height: .95;
          letter-spacing: -5px;
        }

        em {
          color: #64748b;
          font-style: normal;
        }

        .intro-main {
          color: white !important;
          font-size: 24px !important;
        }

        .intro p,
        .system-copy p,
        .section-top > p,
        .cta p {
          color: #94a3b8;
          line-height: 1.8;
          font-size: 16px;
        }

        .signal-line {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-top: 70px;
        }

        .signal-line span {
          width: 35px;
          height: 2px;
          background: #1e40af;
          animation: signal 2s infinite;
        }

        .signal-line span:nth-child(2) { animation-delay: .2s; }
        .signal-line span:nth-child(3) { animation-delay: .4s; }
        .signal-line span:nth-child(4) { animation-delay: .6s; }

        @keyframes signal {
          50% {
            background: #60a5fa;
            transform: scaleY(3);
          }
        }

        /* SERVICES */

        .section-top {
          display: flex;
          justify-content: space-between;
          align-items: end;
          gap: 40px;
          margin-bottom: 55px;
        }

        .section-top h2 {
          margin-top: 18px;
        }

        .section-top > p {
          max-width: 350px;
        }

        .service-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 18px;
        }

        .service-card {
          position: relative;
          min-height: 420px;
          overflow: hidden;
          border: 1px solid rgba(255,255,255,.12);
          background: #0f172a;
          transition: .4s;
        }

        .service-card:hover {
          transform: translateY(-8px);
          border-color: rgba(96,165,250,.5);
          box-shadow: 0 25px 70px rgba(0,0,0,.4);
        }

        .service-card img {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: .7s;
        }

        .service-card:hover img {
          transform: scale(1.08);
        }

        .service-shade {
          position: absolute;
          inset: 0;
          background:
            linear-gradient(
              180deg,
              rgba(2,6,23,.15),
              rgba(2,6,23,.95)
            );
        }

        .card-top {
          position: absolute;
          top: 20px;
          left: 20px;
          right: 20px;
          display: flex;
          justify-content: space-between;
        }

        .card-top span {
          padding: 7px 10px;
          color: #bfdbfe;
          border: 1px solid rgba(255,255,255,.15);
          background: rgba(0,0,0,.4);
          backdrop-filter: blur(10px);
          font-family: monospace;
          font-size: 8px;
          letter-spacing: 1px;
        }

        .card-top b {
          color: rgba(255,255,255,.5);
          font-family: monospace;
          font-size: 10px;
        }

        .card-content {
          position: absolute;
          left: 25px;
          right: 25px;
          bottom: 22px;
        }

        .card-line {
          width: 35px;
          height: 2px;
          margin-bottom: 14px;
          background: #60a5fa;
        }

        .card-content h3 {
          margin: 0 0 10px;
          font-size: 26px;
          letter-spacing: -1px;
        }

        .card-content p {
          margin: 0;
          color: #cbd5e1;
          font-size: 12px;
          line-height: 1.65;
        }

        .card-bottom {
          display: flex;
          justify-content: space-between;
          margin-top: 20px;
          padding-top: 14px;
          border-top: 1px solid rgba(255,255,255,.12);
          color: #64748b;
          font-family: monospace;
          font-size: 8px;
        }

        .card-bottom strong {
          color: #93c5fd;
          font-size: 17px;
        }

        /* SYSTEM */

        .system-section {
          position: relative;
          display: grid;
          grid-template-columns: .8fr 1.2fr;
          gap: 70px;
          max-width: 1400px;
          margin: 40px auto;
          padding: 100px 60px;
          overflow: hidden;
          border-top: 1px solid rgba(255,255,255,.08);
          border-bottom: 1px solid rgba(255,255,255,.08);
          background:
            radial-gradient(
              circle at 75% 50%,
              rgba(30,64,175,.2),
              transparent 45%
            );
        }

        .system-copy {
          position: relative;
          z-index: 3;
          align-self: center;
        }

        .system-copy h2 {
          margin-top: 20px;
        }

        .system-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 7px;
          margin-top: 25px;
        }

        .system-tags span {
          padding: 7px 9px;
          border: 1px solid rgba(255,255,255,.1);
          color: #64748b;
          font-family: monospace;
          font-size: 8px;
        }

        .system-visual {
          position: relative;
          min-height: 550px;
          overflow: hidden;
        }

        .system-grid {
          position: absolute;
          inset: 0;
          opacity: .35;
          background-image:
            linear-gradient(rgba(96,165,250,.12) 1px, transparent 1px),
            linear-gradient(90deg, rgba(96,165,250,.12) 1px, transparent 1px);
          background-size: 35px 35px;
          transform: perspective(500px) rotateX(55deg) scale(1.5);
        }

        .system-core {
          position: absolute;
          left: 50%;
          top: 50%;
          width: 145px;
          height: 145px;
          transform: translate(-50%,-50%);
          display: grid;
          place-content: center;
          text-align: center;
          border: 1px solid rgba(147,197,253,.4);
          background: rgba(15,23,42,.85);
          box-shadow:
            0 0 80px rgba(37,99,235,.35),
            inset 0 0 40px rgba(37,99,235,.1);
          z-index: 5;
        }

        .system-core strong {
          font-size: 19px;
        }

        .system-core span {
          color: #60a5fa;
          font-family: monospace;
          font-size: 8px;
          letter-spacing: 2px;
        }

        .core-ring {
          position: absolute;
          inset: -25px;
          border: 1px solid rgba(96,165,250,.18);
          border-radius: 50%;
          animation: rotate 12s linear infinite;
        }

        @keyframes rotate {
          to {
            transform: rotate(360deg);
          }
        }

        .system-node {
          position: absolute;
          z-index: 6;
          min-width: 90px;
          padding: 12px;
          text-align: center;
          border: 1px solid rgba(255,255,255,.15);
          background: rgba(2,6,23,.8);
          backdrop-filter: blur(12px);
        }

        .system-node small,
        .system-node strong {
          display: block;
        }

        .system-node small {
          color: #60a5fa;
          font-family: monospace;
          font-size: 9px;
        }

        .system-node strong {
          margin-top: 4px;
          color: #cbd5e1;
          font-size: 8px;
          letter-spacing: 1px;
        }

        .node-ai {
          left: 42%;
          top: 5%;
        }

        .node-api {
          left: 5%;
          top: 45%;
        }

        .node-db {
          right: 3%;
          top: 43%;
        }

        .node-cloud {
          left: 42%;
          bottom: 5%;
        }

        .connection {
          position: absolute;
          z-index: 2;
          background: linear-gradient(90deg, transparent, #2563eb, transparent);
          height: 1px;
          transform-origin: left center;
          opacity: .6;
        }

        .c1 {
          width: 190px;
          left: 42%;
          top: 40%;
          transform: rotate(-70deg);
        }

        .c2 {
          width: 190px;
          left: 45%;
          top: 55%;
          transform: rotate(175deg);
        }

        .c3 {
          width: 190px;
          left: 55%;
          top: 55%;
          transform: rotate(-5deg);
        }

        .c4 {
          width: 190px;
          left: 50%;
          top: 60%;
          transform: rotate(70deg);
        }

        .data-stream {
          position: absolute;
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #60a5fa;
          box-shadow: 0 0 15px #60a5fa;
          animation: stream 3s linear infinite;
        }

        .stream-one {
          left: 15%;
          top: 45%;
        }

        .stream-two {
          right: 15%;
          top: 50%;
          animation-delay: 1.4s;
        }

        @keyframes stream {
          0% {
            transform: translateX(0);
            opacity: 0;
          }

          30% {
            opacity: 1;
          }

          100% {
            transform: translateX(300px);
            opacity: 0;
          }
        }

        /* STACK */

        .stack-section {
          display: grid;
          grid-template-columns: .8fr 1.2fr;
          gap: 80px;
          align-items: start;
        }

        .stack-heading h2 {
          margin-top: 20px;
        }

        .stack-wall {
          display: grid;
          grid-template-columns: 1fr 1fr;
          border-top: 1px solid rgba(255,255,255,.1);
          border-left: 1px solid rgba(255,255,255,.1);
        }

        .stack-item {
          display: flex;
          align-items: center;
          gap: 15px;
          padding: 20px;
          border-right: 1px solid rgba(255,255,255,.1);
          border-bottom: 1px solid rgba(255,255,255,.1);
          transition: .25s;
        }

        .stack-item:hover {
          background: rgba(96,165,250,.08);
        }

        .stack-item span {
          color: #334155;
          font-family: monospace;
          font-size: 9px;
        }

        .stack-item strong {
          flex: 1;
          font-size: 13px;
        }

        .stack-item i {
          color: #475569;
          font-style: normal;
        }

        /* CTA */

        .cta {
          position: relative;
          min-height: 650px;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          padding: 80px 30px;
          margin-top: 40px;
          overflow: hidden;
          text-align: center;
          isolation: isolate;
        }

        .cta-image {
          position: absolute;
          inset: 0;
          z-index: -3;
          background:
            linear-gradient(
              rgba(2,6,23,.82),
              rgba(2,6,23,.96)
            ),
            url("/office-ai.jpeg");
          background-size: cover;
          background-position: center;
        }

        .cta-glow {
          position: absolute;
          z-index: -2;
          width: 600px;
          height: 350px;
          background: rgba(37,99,235,.35);
          border-radius: 50%;
          filter: blur(100px);
          animation: ctaPulse 5s ease-in-out infinite alternate;
        }

        @keyframes ctaPulse {
          from {
            transform: scale(.8);
            opacity: .5;
          }

          to {
            transform: scale(1.2);
            opacity: .8;
          }
        }

        .cta-status {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 30px;
          padding: 8px 12px;
          border: 1px solid rgba(74,222,128,.2);
          color: #86efac;
          background: rgba(0,0,0,.3);
          font-family: monospace;
          font-size: 8px;
          letter-spacing: 2px;
        }

        .cta-status span {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #4ade80;
          box-shadow: 0 0 12px #4ade80;
        }

        .cta h2 {
          margin: 20px 0;
          max-width: 900px;
        }

        .cta p {
          max-width: 600px;
          margin: 0 auto 30px;
        }

        .cta-button {
          color: #020617;
          background: white;
        }

        .cta-button:hover {
          transform: translateY(-4px);
          box-shadow: 0 20px 50px rgba(255,255,255,.15);
        }

        .cta-orbit {
          position: absolute;
          border: 1px solid rgba(96,165,250,.12);
          border-radius: 50%;
          pointer-events: none;
        }

        .orbit-a {
          width: 700px;
          height: 700px;
          animation: rotate 30s linear infinite;
        }

        .orbit-b {
          width: 1000px;
          height: 1000px;
          animation: rotate 45s linear infinite reverse;
        }

        /* FOOTER */

        .footer {
          display: flex;
          justify-content: space-between;
          gap: 30px;
          max-width: 1300px;
          margin: auto;
          padding: 35px 30px;
          color: #475569;
          font-family: monospace;
          font-size: 9px;
        }

        .footer strong,
        .footer span {
          display: block;
        }

        .footer strong {
          margin-bottom: 5px;
          color: #cbd5e1;
          font-family: Inter, sans-serif;
          font-size: 14px;
        }

        /* MOBILE */

        @media(max-width:1000px) {

          .floating-panel {
            display: none;
          }

          .service-grid {
            grid-template-columns: 1fr 1fr;
          }

          .system-section,
          .stack-section {
            grid-template-columns: 1fr;
          }

        }

        @media(max-width:700px) {

          .hero {
            min-height: 760px;
          }

          .hero-content {
            padding: 80px 25px 40px;
          }

          .hero h1 {
            font-size: 55px;
            letter-spacing: -4px;
          }

          .hero-content > p {
            font-size: 15px;
          }

          .hero-metrics {
            margin-top: 45px;
            flex-wrap: wrap;
          }

          .hero-metrics div {
            min-width: 50%;
            margin-bottom: 20px;
          }

          .hero-metrics div:nth-child(3) {
            padding-left: 0;
            border-left: 0;
          }

          .intro,
          .services,
          .stack-section {
            padding: 80px 20px;
          }

          .intro-layout {
            grid-template-columns: 1fr;
            gap: 30px;
          }

          .section-top {
            display: block;
          }

          .section-top > p {
            margin-top: 25px;
          }

          .service-grid {
            grid-template-columns: 1fr;
          }

          .service-card {
            min-height: 390px;
          }

          .system-section {
            padding: 70px 20px;
          }

          .system-visual {
            min-height: 430px;
          }

          .node-api {
            left: 0;
          }

          .node-db {
            right: 0;
          }

          .stack-wall {
            grid-template-columns: 1fr;
          }

          .cta {
            min-height: 600px;
          }

          .cta h2 {
            font-size: 48px;
            letter-spacing: -3px;
          }

          .footer {
            flex-direction: column;
          }

        }

      `}</style>

    </main>
  );
}
