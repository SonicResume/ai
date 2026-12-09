"use client";

import React, { useState } from "react";
import CharacterGallery from "./CharacterGallery";
import CreativeGallery from "./CreativeGallery";
import MediaComparisons from "./MediaComparisons";

const products = [
  {
    name: "3D Texture Production",
    price: "$69.99",
    description:
      "Turn a grayscale or untextured 3D asset into a finished material result. Provide the model and describe the surface you want—metal, stone, leather, fabric, plastic, paint, sci-fi materials, or a custom finish.",
    input: "GRAYSCALE 3D ASSET",
    process: "MATERIAL DESCRIPTION",
    output: "TEXTURED 3D RESULT",
    paymentUrl: "https://justiceoncall.ca/product/3d-texture-generation-workflow/",
    accent: "#00e5ff",
  },
  {
    name: "Image Production",
    price: "$19.99",
    description:
      "Turn a concept, prompt, or reference into a finished visual asset for products, characters, environments, promotional artwork, and creative projects.",
    input: "CONCEPT / REFERENCE",
    process: "IMAGE PRODUCTION",
    output: "FINISHED IMAGE",
    paymentUrl: "https://justiceoncall.ca/product/image-workflow/",
    accent: "#ff4fd8",
  },
  {
    name: "Image + Voice",
    price: "$39.99",
    description:
      "Combine visual production with narration for explainers, characters, presentations, promotional content, and short-form media.",
    input: "VISUAL + SCRIPT",
    process: "VOICE PRODUCTION",
    output: "IMAGE + VOICE",
    paymentUrl: "https://justiceoncall.ca/product/comfy-image-voice-workflow/",
    accent: "#9b7cff",
  },
  {
    name: "Image + Voice + Music",
    price: "$59.99",
    description:
      "Create a coordinated audiovisual production combining finished visuals, narration, and music.",
    input: "CONCEPT + SCRIPT",
    process: "MEDIA PRODUCTION",
    output: "IMAGE + VOICE + MUSIC",
    paymentUrl: "https://justiceoncall.ca/product/image-voice-music-workflow/",
    accent: "#ff9f43",
  },
  {
    name: "Full Media Production",
    price: "$89.99",
    description:
      "A complete production workflow for projects requiring multiple creative elements from concept through finished media.",
    input: "PROJECT MATERIAL",
    process: "FULL PRODUCTION",
    output: "FINAL MEDIA",
    paymentUrl:
      process.env.NEXT_PUBLIC_PAY_FULL_MEDIA ||
      process.env.NEXT_PUBLIC_STRIPE_FULL_MEDIA ||
      "#",
    accent: "#42ff9b",
  },
];

export default function MediaStorePage() {
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");

  const categories = [
    "All",
    "Images",
    "3D Characters",
    "Entertainment",
    "Music & Voice",
    "Video",
    "Workflows",
    "YouTube"
  ];

  function show(name: string, keywords: string) {
    return (category === "All" || category === name) &&
      search.trim().toLowerCase().split(/\s+/).every(
        word => (name + " " + keywords).toLowerCase().includes(word)
      );
  }

  return (
    <main className="store">
      <div className="background" aria-hidden="true">
        <div className="orb orbOne" />
        <div className="orb orbTwo" />
        <div className="orb orbThree" />

        <div className="stars">
          {Array.from({ length: 100 }).map((_, i) => (
            <span
              key={i}
              style={{
                left: `${(i * 17.31) % 100}%`,
                top: `${(i * 41.27) % 100}%`,
                animationDelay: `${-(i % 15)}s`,
                animationDuration: `${10 + (i % 14)}s`,
              }}
            />
          ))}
        </div>

        <div className="energy energyOne" />
        <div className="energy energyTwo" />
      </div>

      <section className="hero">
        <div className="heroText">
          <span className="eyebrow">SONICRESUME CREATIVE STUDIOS</span>

          <h1>
            Digital media workflows
            <br />
            <span>Powered by ComfyUI.</span>
          </h1>

          <p>
            Production workflows for turning concepts, images, 3D assets,
            material descriptions, voice, and music into finished digital
            media.
          </p>
          <a className="studioLink" href="/store">Browse media previews & custom orders →</a>
        </div>

        <div className="heroScene" aria-hidden="true">
          <div className="sceneCore">
            <div className="coreFace faceOne" />
            <div className="coreFace faceTwo" />
            <div className="coreFace faceThree" />
          </div>

          <div className="orbit orbitOne" />
          <div className="orbit orbitTwo" />
          <div className="orbit orbitThree" />

          <span className="sceneLabel labelOne">INPUT</span>
          <span className="sceneLabel labelTwo">PROCESS</span>
          <span className="sceneLabel labelThree">RESULT</span>
        </div>
      </section>

      
      
      <div className="mediaNavigation">
        <h2>Explore Our Creative Studio</h2>
        <div className="mediaSearch">
          <input
            type="search"
            placeholder="Search images, characters, music, videos..."
            aria-label="Search media"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          <button onClick={() => {
            setSearch("");
            setCategory("All");
          }}>Reset</button>
        </div>
        <div className="mediaTabs">
          {categories.map(name => (
            <button
              key={name}
              aria-pressed={category === name}
              onClick={() => {
                setCategory(name);
                setSearch("");
              }}
            >{name}</button>
          ))}
        </div>
      </div>

      {show("Images", "photography portraits artwork creative design illustration album covers logos") &&
        <CreativeGallery />}

      {show("3D Characters", "3d models character artwork mascots") &&
        <CharacterGallery />}

      {show("Entertainment", "Twinkle Boogie Shadow kittens cats rhythm animation") &&
        <section className="entertainmentShowcase">
          <h2>Original Entertainment Characters</h2>
          <img
            src="/images/neon-kittens-banner.png"
            alt="Twinkle, Boogie and Shadow"
          />
        </section>}

      {show("Music & Voice", "audio corporate electronic lo-fi hip-hop echoes sound effects narration") &&
        <MediaComparisons type="audio" />}

      {show("Video", "commercial cinematic warrior coffee creative production visual effects lawyer") &&
        <MediaComparisons type="video" />}

      {show("YouTube", "LEE1Sound music entertainment channel") &&
        <section className="channelShowcase">
          <h2>LEE1Sound</h2>
          <a className="studioLink"
            href="https://www.youtube.com/@LEE1Sound"
            target="_blank" rel="noopener noreferrer">
            Watch & Subscribe on YouTube
          </a>
        </section>}

      {show("Video", "warrior cinematic action visual effects") && <section className="portfolioShowcase">
        <span className="eyebrow">CREATIVE PORTFOLIO</span>
        <h2>Cinematic Production & Visual Effects</h2>
        <p>Explore our digital video production capabilities.</p>

        <div className="portfolioCard">
          <video controls playsInline preload="none"
            src="/video/warrior-portfolio.mp4" />
          <h3>Warrior — Cinematic Action Production</h3>
          <p>Cinematic storytelling, action sequences,
            visual effects and digital production.</p>
          <a className="studioLink" href="/contact">
            Request Your Video Production →
          </a>
        </div>
      </section>}
      {show("Workflows", "3d texture image voice music full media production comfyui") && <>
<section className="intro">
        <div>
          <span className="eyebrow">WHAT YOU CAN ORDER</span>
          <h2>Choose a production workflow.</h2>
        </div>

        <p>
          Each service starts with your source material or creative direction
          and produces a defined finished result. Select a service below to
          purchase it directly.
        </p>
      </section>

      <section className="products">
        {products.map((product, index) => (
          <article
            key={product.name}
            className="product"
            style={
              {
                "--accent": product.accent,
              } as React.CSSProperties
            }
          >
            <div className="productTop">
              <div className="productNumber">
                0{index + 1}
              </div>

              <div className="productTitle">
                <h3>{product.name}</h3>
                <span>PRODUCTION SERVICE</span>
              </div>

              <div className="price">
                <small>STARTING AT</small>
                <strong>{product.price}</strong>
              </div>
            </div>

            <p className="description">{product.description}</p>

            <div className="workflow">
              <div className="stage">
                <span>01</span>
                <b>{product.input}</b>
                <p>What you provide.</p>
              </div>

              <div className="connector">
                <i />
              </div>

              <div className="stage stageProcess">
                <span>02</span>
                <b>{product.process}</b>
                <p>What happens during production.</p>
              </div>

              <div className="connector">
                <i />
              </div>

              <div className="stage stageResult">
                <span>03</span>
                <b>{product.output}</b>
                <p>What you receive.</p>
              </div>
            </div>

            <div className="buyRow">
              <div className="included">
                <span>DIRECT PURCHASE</span>
                <b>{product.price}</b>
              </div>

              <a
                href={product.paymentUrl}
                className={`buyButton ${
                  product.paymentUrl === "#" ? "disabled" : ""
                }`}
                target={product.paymentUrl === "#" ? undefined : "_blank"}
                rel={
                  product.paymentUrl === "#"
                    ? undefined
                    : "noopener noreferrer"
                }
                onClick={(event) => {
                  if (product.paymentUrl === "#") {
                    event.preventDefault();
                  }
                }}
              >
                {product.paymentUrl === "#"
                  ? "PAYMENT LINK NOT CONFIGURED"
                  : "BUY NOW"}
                <strong>→</strong>
              </a>
            </div>
          </article>
        ))}
      </section>

      <section className="feature">
        <div className="featureVisual" aria-hidden="true">
          <div className="gridFloor" />
          <div className="materialObject">
            <div />
            <div />
            <div />
          </div>
        </div>

        <div className="featureCopy">
          <span className="eyebrow">FEATURED PRODUCTION</span>

          <h2>
            Grayscale 3D
            <br />
            <span>→ finished material.</span>
          </h2>

          <p>
            Start with a grayscale or untextured 3D asset. Tell us what
            material and surface treatment you want. The workflow is designed
            around transforming that starting asset into a finished textured
            result.
          </p>

          <div className="materials">
            <span>METAL</span>
            <span>STONE</span>
            <span>LEATHER</span>
            <span>FABRIC</span>
            <span>PLASTIC</span>
            <span>PAINT</span>
            <span>CUSTOM</span>
          </div>

          <a
           href="https://justiceoncall.ca/product/3d-texture-generation-workflow-2/"
            className="featureButton"
            target="_blank"
            rel="noopener noreferrer"
          >
            ORDER 3D GREY
            <strong>$69.99 →</strong>
          </a>
        </div>
      </section>

      </>}
      <footer>
        <span>PRODUCTION WORKFLOWS</span>
        <span>INPUT → PROCESS → RESULT</span>
      </footer>

      <style jsx>{`
        * {
          box-sizing: border-box;
        }

        .store {
          min-height: 100vh;
          position: relative;
          overflow: hidden;
          background: #05070d;
          color: #f5f7fb;
          font-family:
            Inter,
            ui-sans-serif,
            system-ui,
            -apple-system,
            BlinkMacSystemFont,
            "Segoe UI",
            sans-serif;
        }

        .background {
          position: fixed;
          inset: 0;
          z-index: 0;
          overflow: hidden;
          pointer-events: none;
          background:
            radial-gradient(
              circle at 12% 18%,
              rgba(0, 229, 255, 0.13),
              transparent 28%
            ),
            radial-gradient(
              circle at 87% 25%,
              rgba(255, 79, 216, 0.1),
              transparent 30%
            ),
            radial-gradient(
              circle at 48% 90%,
              rgba(66, 255, 155, 0.08),
              transparent 30%
            ),
            #05070d;
        }

        .orb {
          position: absolute;
          border-radius: 50%;
          filter: blur(90px);
          opacity: 0.45;
        }

        .orbOne {
          width: 430px;
          height: 430px;
          left: -250px;
          top: 5%;
          background: #00e5ff;
          animation: orbOne 24s ease-in-out infinite alternate;
        }

        .orbTwo {
          width: 500px;
          height: 500px;
          right: -300px;
          top: 25%;
          background: #a855f7;
          animation: orbTwo 29s ease-in-out infinite alternate;
        }

        .orbThree {
          width: 430px;
          height: 430px;
          left: 40%;
          bottom: -330px;
          background: #ff7138;
          animation: orbThree 27s ease-in-out infinite alternate;
        }

        @keyframes orbOne {
          to {
            transform: translate3d(480px, 190px, 0) scale(1.18);
          }
        }

        @keyframes orbTwo {
          to {
            transform: translate3d(-440px, 250px, 0) scale(0.82);
          }
        }

        @keyframes orbThree {
          to {
            transform: translate3d(-250px, -270px, 0) scale(1.2);
          }
        }

        .stars {
          position: absolute;
          inset: 0;
        }

        .stars span {
          position: absolute;
          width: 2px;
          height: 2px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.75);
          animation: starFloat linear infinite;
        }

        @keyframes starFloat {
          0% {
            opacity: 0;
            transform: translate3d(0, 80px, 0);
          }

          30% {
            opacity: 0.7;
          }

          100% {
            opacity: 0;
            transform: translate3d(45px, -180px, 0);
          }
        }

        .energy {
          position: absolute;
          width: 130%;
          height: 100px;
          left: -15%;
          filter: blur(55px);
          opacity: 0.08;
        }

        .energyOne {
          top: 30%;
          background: #00e5ff;
          transform: rotate(-14deg);
          animation: energyOne 18s ease-in-out infinite alternate;
        }

        .energyTwo {
          top: 68%;
          background: #ff4fd8;
          transform: rotate(12deg);
          animation: energyTwo 23s ease-in-out infinite alternate;
        }

        @keyframes energyOne {
          to {
            transform: translateX(25%) rotate(5deg);
          }
        }

        @keyframes energyTwo {
          to {
            transform: translateX(-25%) rotate(-6deg);
          }
        }

        .hero,
        .intro,
        .products,
        .feature,
        footer {
          position: relative;
          z-index: 1;
          width: min(1280px, calc(100% - 40px));
          margin-inline: auto;
        }

        .hero {
          min-height: 640px;
          display: grid;
          grid-template-columns: 1.05fr 0.95fr;
          align-items: center;
          gap: 70px;
          padding: 80px 0;
        }

        .eyebrow {
          color: #00e5ff;
          font-size: 8px;
          font-weight: 950;
          letter-spacing: 0.2em;
        }

        h1 {
          margin: 18px 0 24px;
          font-size: clamp(52px, 7vw, 94px);
          line-height: 0.86;
          letter-spacing: -0.07em;
          font-weight: 800;
        }

        h1 span,
        h2 span {
          color: #00e5ff;
        }

        .heroText > p {
          max-width: 600px;
          color: rgba(255, 255, 255, 0.57);
          font-size: 14px;
          line-height: 1.9;
        }

        .heroScene {
          height: 410px;
          position: relative;
          display: grid;
          place-items: center;
          overflow: hidden;
          border: 1px solid rgba(255, 255, 255, 0.1);
          background: rgba(255, 255, 255, 0.015);
        }

        .heroScene::before {
          content: "";
          position: absolute;
          inset: 12%;
          border: 1px solid rgba(0, 229, 255, 0.1);
          transform: rotate(45deg);
          animation: sceneRotate 18s linear infinite;
        }

        @keyframes sceneRotate {
          to {
            transform: rotate(405deg);
          }
        }

        .sceneCore {
          width: 145px;
          height: 145px;
          position: relative;
          z-index: 2;
          transform: rotate(45deg);
          animation: coreMove 8s ease-in-out infinite;
        }

        @keyframes coreMove {
          50% {
            transform: rotate(225deg) scale(1.08);
          }
        }

        .coreFace {
          position: absolute;
          inset: 0;
          border: 1px solid #00e5ff;
          background: rgba(0, 229, 255, 0.035);
        }

        .faceTwo {
          transform: translate(26px, 26px);
          border-color: #ff4fd8;
        }

        .faceThree {
          transform: translate(-26px, -26px);
          border-color: #42ff9b;
        }

        .orbit {
          position: absolute;
          border: 1px solid rgba(255, 255, 255, 0.16);
          border-radius: 50%;
        }

        .orbitOne {
          width: 260px;
          height: 100px;
          transform: rotate(35deg);
          animation: orbitOne 7s linear infinite;
        }

        .orbitTwo {
          width: 320px;
          height: 130px;
          transform: rotate(-38deg);
          border-color: rgba(255, 79, 216, 0.18);
          animation: orbitTwo 10s linear infinite reverse;
        }

        .orbitThree {
          width: 390px;
          height: 165px;
          transform: rotate(70deg);
          border-color: rgba(66, 255, 155, 0.12);
          animation: orbitThree 13s linear infinite;
        }

        @keyframes orbitOne {
          to {
            transform: rotate(395deg);
          }
        }

        @keyframes orbitTwo {
          to {
            transform: rotate(-398deg);
          }
        }

        @keyframes orbitThree {
          to {
            transform: rotate(430deg);
          }
        }

        .sceneLabel {
          position: absolute;
          z-index: 3;
          font-size: 7px;
          font-weight: 900;
          letter-spacing: 0.18em;
        }

        .labelOne {
          top: 25px;
          left: 25px;
          color: #00e5ff;
        }

        .labelTwo {
          top: 50%;
          right: 20px;
          color: #ff4fd8;
        }

        .labelThree {
          bottom: 25px;
          left: 25px;
          color: #42ff9b;
        }

        .intro {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 70px;
          padding: 65px 0 35px;
          border-top: 1px solid rgba(255, 255, 255, 0.1);
        }

        h2 {
          margin: 12px 0 0;
          font-size: clamp(32px, 4vw, 52px);
          line-height: 1;
          letter-spacing: -0.055em;
        }

        .intro p {
          margin: 0;
          align-self: end;
          color: rgba(255, 255, 255, 0.52);
          font-size: 13px;
          line-height: 1.8;
        }

        .products {
          padding: 35px 0 100px;
        }

        .product {
          --accent: #00e5ff;
          position: relative;
          margin-top: 18px;
          padding: 30px;
          border: 1px solid rgba(255, 255, 255, 0.11);
          background: rgba(5, 8, 15, 0.78);
          backdrop-filter: blur(15px);
        }

        .product::before {
          content: "";
          position: absolute;
          left: 0;
          top: 0;
          bottom: 0;
          width: 2px;
          background: var(--accent);
          box-shadow: 0 0 25px var(--accent);
        }

        .productTop {
          display: grid;
          grid-template-columns: 45px 1fr auto;
          gap: 15px;
          align-items: start;
        }

        .productNumber {
          color: var(--accent);
          font-size: 9px;
          font-weight: 950;
          letter-spacing: 0.12em;
        }

        .productTitle h3 {
          margin: 0;
          font-size: 25px;
          letter-spacing: -0.04em;
        }

        .productTitle span,
        .price small {
          display: block;
          margin-top: 7px;
          color: rgba(255, 255, 255, 0.31);
          font-size: 7px;
          font-weight: 900;
          letter-spacing: 0.15em;
        }

        .price {
          text-align: right;
        }

        .price small {
          margin: 0;
        }

        .price strong {
          display: block;
          margin-top: 4px;
          color: var(--accent);
          font-size: 28px;
        }

        .description {
          max-width: 900px;
          margin: 22px 0 30px 60px;
          color: rgba(255, 255, 255, 0.57);
          font-size: 12px;
          line-height: 1.85;
        }

        .workflow {
          display: grid;
          grid-template-columns: 1fr 70px 1fr 70px 1fr;
          align-items: center;
          margin-left: 60px;
        }

        .stage {
          min-height: 135px;
          padding: 18px;
          border: 1px solid rgba(255, 255, 255, 0.1);
          background: rgba(255, 255, 255, 0.025);
        }

        .stage > span {
          color: rgba(255, 255, 255, 0.25);
          font-size: 8px;
          font-weight: 900;
        }

        .stage b {
          display: block;
          margin-top: 24px;
          color: white;
          font-size: 8px;
          letter-spacing: 0.12em;
        }

        .stage p {
          margin: 8px 0 0;
          color: rgba(255, 255, 255, 0.38);
          font-size: 9px;
          line-height: 1.5;
        }

        .stageProcess {
          border-color: color-mix(
            in srgb,
            var(--accent) 30%,
            transparent
          );
        }

        .stageResult {
          border-color: rgba(66, 255, 155, 0.2);
        }

        .connector {
          position: relative;
          height: 1px;
          background: rgba(255, 255, 255, 0.14);
        }

        .connector i {
          position: absolute;
          top: -2px;
          left: 0;
          width: 5px;
          height: 5px;
          border-radius: 50%;
          background: var(--accent);
          box-shadow: 0 0 14px var(--accent);
          animation: connectorMove 2.2s linear infinite;
        }

        @keyframes connectorMove {
          to {
            left: calc(100% - 5px);
          }
        }

        .buyRow {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 30px;
          margin: 28px 0 0 60px;
          padding-top: 20px;
          border-top: 1px solid rgba(255, 255, 255, 0.08);
        }

        .included span {
          display: block;
          color: rgba(255, 255, 255, 0.3);
          font-size: 7px;
          font-weight: 900;
          letter-spacing: 0.15em;
        }

        .included b {
          display: block;
          margin-top: 5px;
          color: white;
          font-size: 13px;
        }

        .buyButton,
        .featureButton {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 22px;
          min-height: 50px;
          padding: 0 24px;
          color: #030509;
          background: var(--accent);
          text-decoration: none;
          font-size: 8px;
          font-weight: 950;
          letter-spacing: 0.12em;
          transition:
            transform 0.2s ease,
            filter 0.2s ease;
        }

        .buyButton strong,
        .featureButton strong {
          font-size: 13px;
        }

        .buyButton:hover,
        .featureButton:hover {
          transform: translateY(-2px);
          filter: brightness(1.16);
        }

        .buyButton.disabled {
          cursor: not-allowed;
          opacity: 0.45;
        }

        .feature {
          display: grid;
          grid-template-columns: 1fr 1fr;
          min-height: 560px;
          margin-bottom: 100px;
          border: 1px solid rgba(0, 229, 255, 0.2);
          background: rgba(0, 229, 255, 0.025);
        }

        .featureVisual {
          position: relative;
          overflow: hidden;
          display: grid;
          place-items: center;
          background:
            radial-gradient(
              circle,
              rgba(0, 229, 255, 0.12),
              transparent 58%
            ),
            #050a10;
        }

        .gridFloor {
          position: absolute;
          inset: -50%;
          background-image:
            linear-gradient(rgba(0, 229, 255, 0.07) 1px, transparent 1px),
            linear-gradient(
              90deg,
              rgba(0, 229, 255, 0.07) 1px,
              transparent 1px
            );
          background-size: 45px 45px;
          transform: perspective(450px) rotateX(60deg);
          transform-origin: bottom;
          animation: floorMove 7s linear infinite;
        }

        @keyframes floorMove {
          to {
            background-position: 0 90px, 90px 0;
          }
        }

        .materialObject {
          width: 190px;
          height: 190px;
          position: relative;
          z-index: 2;
          transform: rotate(45deg);
          animation: objectFloat 7s ease-in-out infinite;
        }

        @keyframes objectFloat {
          50% {
            transform: rotate(225deg) scale(1.06);
          }
        }

        .materialObject div {
          position: absolute;
          inset: 0;
          border: 1px solid #00e5ff;
          box-shadow: inset 0 0 40px rgba(0, 229, 255, 0.06);
        }

        .materialObject div:nth-child(2) {
          transform: translate(28px, 28px);
          border-color: #ff4fd8;
        }

        .materialObject div:nth-child(3) {
          transform: translate(-28px, -28px);
          border-color: #42ff9b;
        }

        .featureCopy {
          display: flex;
          flex-direction: column;
          justify-content: center;
          padding: 60px;
          border-left: 1px solid rgba(255, 255, 255, 0.1);
        }

        .featureCopy h2 {
          margin-top: 18px;
          font-size: clamp(38px, 4vw, 58px);
        }

        .featureCopy p {
          max-width: 560px;
          margin: 25px 0;
          color: rgba(255, 255, 255, 0.54);
          font-size: 12px;
          line-height: 1.85;
        }

        .materials {
          display: flex;
          flex-wrap: wrap;
          gap: 7px;
          margin-bottom: 28px;
        }

        .materials span {
          padding: 9px 11px;
          border: 1px solid rgba(255, 255, 255, 0.12);
          color: rgba(255, 255, 255, 0.5);
          font-size: 7px;
          letter-spacing: 0.12em;
        }

        .featureButton {
          width: fit-content;
          --accent: #00e5ff;
          background: #00e5ff;
        }

        footer {
          display: flex;
          justify-content: space-between;
          padding: 25px 0 35px;
          border-top: 1px solid rgba(255, 255, 255, 0.1);
          color: rgba(255, 255, 255, 0.25);
          font-size: 7px;
          font-weight: 900;
          letter-spacing: 0.15em;
        }

        @media (max-width: 900px) {
          .hero,
          .feature {
            grid-template-columns: 1fr;
          }

          .hero {
            min-height: auto;
          }

          .featureCopy {
            border-left: 0;
            border-top: 1px solid rgba(255, 255, 255, 0.1);
          }

          .intro {
            grid-template-columns: 1fr;
            gap: 25px;
          }

          .workflow {
            grid-template-columns: 1fr;
            gap: 12px;
          }

          .connector {
            width: 1px;
            height: 35px;
            margin-inline: auto;
          }

          .connector i {
            animation-name: connectorVertical;
          }

          @keyframes connectorVertical {
            to {
              top: calc(100% - 5px);
            }
          }
        }

        @media (max-width: 620px) {
          .hero,
          .intro,
          .products,
          .feature,
          footer {
            width: calc(100% - 22px);
          }

          .hero {
            padding: 55px 0;
          }

          .heroScene {
            height: 280px;
          }

          .product {
            padding: 20px;
          }

          .productTop {
            grid-template-columns: 35px 1fr;
          }

          .price {
            grid-column: 2;
            text-align: left;
          }

          .description,
          .workflow,
          .buyRow {
            margin-left: 0;
          }

          .buyRow {
            display: block;
          }

          .buyButton {
            width: 100%;
            margin-top: 18px;
          }

          .feature {
            margin-bottom: 60px;
          }

          .featureVisual {
            min-height: 350px;
          }

          .featureCopy {
            padding: 32px 22px;
          }

          .featureButton {
            width: 100%;
          }

          footer {
            display: block;
            line-height: 2;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .orb,
          .stars span,
          .energy,
          .heroScene::before,
          .sceneCore,
          .orbit,
          .connector i,
          .gridFloor,
          .materialObject {
            animation: none !important;
          }
        }
        .store {background:#071525;}
        .background {background:radial-gradient(ellipse at 15% 15%,#143e58,transparent 55%),#071525;}
        .hero {min-height:480px;gap:40px;padding:55px 0;}
        h1 {font-size:clamp(38px,5.5vw,76px);line-height:1.02;}
        .eyebrow,.productTitle span,.price small,.included span {font-size:11px;color:#a9c4d8;}
        .heroText > p,.intro p,.description,.featureCopy p {font-size:15px;color:#bfd0df;}
        .product {border-radius:20px;background:#10253b;}
        .stage {border-radius:12px;}
        .stage b,.stage p,.stage > span {font-size:12px;color:#d1e3ef;}
        .buyButton,.featureButton {font-size:12px;border-radius:10px;}
        .studioLink {display:inline-block;margin-top:20px;padding:13px 20px;border:1px solid #38bdf8;border-radius:12px;color:#a5e9ff;text-decoration:none;font-weight:800;}
        .heroScene,.feature {border-radius:20px;overflow:hidden;}
        @media(max-width:620px){.hero{gap:20px;min-height:auto;} .featureCopy h2{font-size:34px;}}
      
        .heroText h1 {
          color: #ffffff;
          font-size: clamp(36px,5vw,68px);
          line-height: 1.12;
        }
        h2, .productTitle h3 {
          color: #f1f7ff;
        }
        .heroText > p, .intro p,
        .description, .featureCopy p {
          color: #dceaf5;
          font-size: 16px;
          line-height: 1.75;
        }
        .eyebrow {
          color: #7dd3fc;
          font-size: 12px;
        }
        .stage b, .stage p {
          font-size: 14px;
        }
        .buyButton, .featureButton {
          font-size: 14px;
          min-height: 52px;
        }
        .studioLink {
          background: #00469c;
          color: #ffffff;
          font-size: 15px;
        }
        .materials span, footer {
          color: #c5d9e9;
          font-size: 12px;
        }
        .hero {
          min-height: 420px;
        }

      
        .portfolioShowcase {
          position: relative;
          z-index: 1;
          width: min(1280px, calc(100% - 40px));
          margin: 50px auto;
          color: #ffffff;
        }
        .portfolioShowcase h2 {
          color: #ffffff;
          line-height: 1.2;
        }
        .portfolioShowcase p {
          color: #dceaf5;
          font-size: 16px;
          line-height: 1.7;
        }
        .portfolioCard {
          background: #10253b;
          border: 1px solid #36536c;
          border-radius: 18px;
          padding: 24px;
          margin-top: 25px;
        }
        .portfolioCard video {
          display: block;
          width: 100%;
          max-height: 540px;
          background: #000;
          border-radius: 12px;
        }
        .portfolioCard h3 {
          color: #ffffff;
          font-size: 24px;
          margin-top: 20px;
        }

        .store {
          overflow: clip;
        }

        .mediaNavigation {
          position: sticky;
          top: 0;
          z-index: 100;
          width: min(1280px, calc(100% - 32px));
          margin: 20px auto;
          padding: 22px;
          background: #10253b;
          border: 1px solid #36536c;
          border-radius: 16px;
          box-shadow: 0 8px 25px #0005;
        }

        .mediaNavigation h2 {
          font-size: 24px;
          letter-spacing: normal;
          margin: 0 0 16px;
        }

        .mediaSearch {
          display: flex;
          gap: 10px;
          margin-bottom: 16px;
        }

        .mediaSearch input {
          flex: 1;
          min-width: 0;
          padding: 14px;
          background: white;
          color: #10253b;
          border: 1px solid #94a3b8;
          border-radius: 8px;
          font-size: 16px;
        }

        .mediaTabs {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }

        .mediaNavigation button {
          padding: 12px 16px;
          background: #071525;
          color: white;
          border: 1px solid #36536c;
          border-radius: 8px;
          cursor: pointer;
          font-size: 14px;
          font-weight: 700;
        }

        .mediaNavigation button[aria-pressed="true"] {
          background: #0369a1;
          border-color: #7dd3fc;
        }

        .entertainmentShowcase,
        .channelShowcase {
          position: relative;
          z-index: 1;
          width: min(1280px, calc(100% - 40px));
          margin: 40px auto;
        }

        .entertainmentShowcase img {
          display: block;
          width: 100%;
          max-height: 600px;
          object-fit: contain;
          margin-top: 24px;
          border-radius: 14px;
        }

        @media(max-width: 620px) {
          .mediaNavigation {
            position: relative;
            padding: 14px;
          }
          .mediaNavigation button {
            padding: 10px;
            font-size: 12px;
          }
        }

`}</style>
    </main>
  );
}