"use client";

import { useMemo, useState } from "react";

type Tab =
  | "Voice"
  | "Video"
  | "Music"
  | "SFX"
  | "Images"
  | "3D"
  | "Production"
  | "Content"
  | "Design"
  | "Order";

type MediaItem = {
  name: string;
  src: string;
};

type VoiceCategory = {
  name: string;
  description: string;
  voices: MediaItem[];
};

const ORDER_EMAIL =
  process.env.NEXT_PUBLIC_ORDER_EMAIL || "YOUR-GMAIL@gmail.com";

const tabs: Tab[] = [
  "Voice",
  "Video",
  "Music",
  "SFX",
  "Images",
  "3D",
  "Production",
  "Content",
  "Design",
  "Order",
];

/* =========================================================
   VOICE LIBRARY
   Organized instead of displaying every voice in one wall.
========================================================= */

const voiceCategories: VoiceCategory[] = [
  {
    name: "Professional",
    description: "Clean, natural voices for business and professional projects.",
    voices: [
      { name: "Adam", src: "/voice/adam.flac" },
      { name: "Alex", src: "/voice/alex.flac" },
      { name: "Eric", src: "/voice/eric.flac" },
      { name: "Liam", src: "/voice/liam.flac" },
      { name: "Nicole", src: "/voice/nicole.flac" },
      { name: "Jessica", src: "/voice/jessica.flac" },
      { name: "Sarah", src: "/voice/sarah.flac" },
    ],
  },
  {
    name: "Warm & Natural",
    description: "Friendly voices for storytelling, education and social content.",
    voices: [
      { name: "Aoede", src: "/voice/aoede.flac" },
      { name: "Bella", src: "/voice/bella.flac" },
      { name: "Dora", src: "/voice/dora.flac" },
      { name: "Heart", src: "/voice/heart.flac" },
      { name: "Kore", src: "/voice/kore.flac" },
      { name: "Nova", src: "/voice/nova.flac" },
      { name: "Sara", src: "/voice/sara.flac" },
      { name: "Sky", src: "/voice/sky.flac" },
    ],
  },
  {
    name: "Character & Creative",
    description: "More distinctive voices for creative productions and characters.",
    voices: [
      { name: "Beta", src: "/voice/beta.flac" },
      { name: "Echo", src: "/voice/echo.flac" },
      { name: "Fenir", src: "/voice/fenir.flac" },
      { name: "Micheal", src: "/voice/micheal.flac" },
      { name: "Nicola", src: "/voice/nicola.flac" },
      { name: "Omega", src: "/voice/omega.flac" },
      { name: "Onyx", src: "/voice/onyx.flac" },
      { name: "Psi", src: "/voice/psi.flac" },
      { name: "Puck", src: "/voice/puck.flac" },
      { name: "River", src: "/voice/river.flac" },
      { name: "Siwis", src: "/voice/siwis.flac" },
    ],
  },
  {
    name: "Special",
    description: "Special-purpose voices for seasonal and unique productions.",
    voices: [
      { name: "Santa", src: "/voice/santa.flac" },
      { name: "Alloy", src: "/voice/alloy.flac" },
      { name: "Alpha", src: "/voice/alpha.flac" },
    ],
  },
];

/* =========================================================
   OTHER MEDIA
========================================================= */

const music: MediaItem[] = [
  { name: "Lo-Fi", src: "/audio/Lo-Fi.mp3" },
  { name: "Corporate", src: "/audio/Corporate.flac" },
  {
    name: "Echoes of Tomorrow",
    src: "/audio/Echoes of Tomorrow.mp3",
  },
  { name: "Electronic", src: "/audio/Electronic.flac" },
  {
    name: "Epic Adventure Theme",
    src: "/audio/Epic Adventure Theme — 19 sec.flac",
  },
  { name: "Hip-Hop", src: "/audio/hip-hop.mp3" },
];

const sfx: MediaItem[] = [
  {
    name: "Sound Effects",
    src: "/sxf/sound effects.mp3",
  },
];

const videos: MediaItem[] = [
  { name: "Parrot", src: "/video/parrrot.mp4" },
  { name: "Coffee", src: "/video/coffee.mp4" },
  {
    name: "Lawyer at Office and White House",
    src: "/video/LAWYER AT OFFICE AND WHITE HOUSE.mp4",
  },
];

const images: MediaItem[] = [
  { name: "Image 1", src: "/images/image.png" },
  { name: "Image 2", src: "/images/image (2).png" },
];

/* =========================================================
   SERVICE PRICING
========================================================= */

const servicePrices: Record<
  Exclude<Tab, "Voice" | "Order">,
  number
> = {
  Video: 59.99,
  Music: 29.99,
  SFX: 19.99,
  Images: 29.99,
  "3D": 79.99,
  Production: 99.99,
  Content: 39.99,
  Design: 44.99,
};

const descriptions: Record<Exclude<Tab, "Order">, string> = {
  Voice:
    "Professional voice-over production priced according to the length of your script.",
  Video:
    "Professional video production using your selected visual reference and project instructions.",
  Music:
    "Music production for presentations, advertising, social media, video and creative projects.",
  SFX:
    "Sound effects for video, games, advertising, presentations and digital productions.",
  Images:
    "Creative image assets for websites, presentations, marketing and digital projects.",
  "3D":
    "3D production for products, concepts, presentations and digital experiences.",
  Production:
    "End-to-end production for projects requiring multiple creative services.",
  Content:
    "Professional content creation for business, marketing and digital projects.",
  Design:
    "Creative design services for branded and digital materials.",
};

/* =========================================================
   COMPONENT
========================================================= */

export default function StorePage() {
  const [tab, setTab] = useState<Tab>("Voice");

  const [selected, setSelected] = useState("");
  const [title, setTitle] = useState("");
  const [script, setScript] = useState("");
  const [instructions, setInstructions] = useState("");
  const [quantity, setQuantity] = useState(1);

  const [voiceCategory, setVoiceCategory] =
    useState("Professional");

  const wordCount = script.trim()
    ? script.trim().split(/\s+/).length
    : 0;

  const minutes = Math.max(
    1,
    Math.ceil(wordCount / 150)
  );

  /* -----------------------------------------
     VOICE PRICING BY SCRIPT LENGTH
  ----------------------------------------- */

  const voicePrice = useMemo(() => {
    if (minutes <= 1) return 19.99;
    if (minutes <= 3) return 29.99;
    if (minutes <= 5) return 39.99;
    if (minutes <= 10) return 59.99;
    if (minutes <= 15) return 79.99;
    if (minutes <= 30) return 119.99;

    return 179.99;
  }, [minutes]);

  const price =
    tab === "Voice"
      ? voicePrice
      : tab === "Order"
        ? 0
        : servicePrices[tab];

  const total = price * quantity;

  function selectTab(next: Tab) {
    setTab(next);

    if (next !== "Voice") {
      setSelected("");
    }

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }

  function createGmailOrder() {
    const subject = `New ${tab} Order - ${
      title || "New Project"
    }`;

    const body = [
      "NEW ORDER",
      "",
      `Service: ${tab}`,
      `Project: ${title || "Not provided"}`,
      `Selected preset: ${selected || "None selected"}`,
      `Voice category: ${
        tab === "Voice" ? voiceCategory : "N/A"
      }`,
      `Quantity: ${quantity}`,
      `Unit price: $${price.toFixed(2)}`,
      `Estimated total: $${total.toFixed(2)}`,
      "",
      "SCRIPT / PROJECT DETAILS:",
      script || "None",
      "",
      "INSTRUCTIONS:",
      instructions || "None",
      "",
      "Estimated delivery: 24 hours",
    ].join("\n");

    const gmailUrl =
      "https://mail.google.com/mail/?view=cm&fs=1" +
      `&to=${encodeURIComponent(ORDER_EMAIL)}` +
      `&su=${encodeURIComponent(subject)}` +
      `&body=${encodeURIComponent(body)}`;

    window.open(
      gmailUrl,
      "_blank",
      "noopener,noreferrer"
    );
  }

  const canOrder =
    Boolean(title.trim()) &&
    Boolean(instructions.trim()) &&
    (tab !== "Voice" ||
      Boolean(selected) ||
      Boolean(script.trim()));

  return (
    <>

      <main
        style={{
          minHeight: "100vh",
          background:
            "linear-gradient(180deg, #041b33 0%, #0a3f68 28%, #eaf7ff 65%, #ffffff 100%)",
          color: "#153f5d",
          padding: "35px 0 80px",
        }}
      >
        {/* =========================================
            HERO
        ========================================= */}

        <section
          style={{
            width: "min(1180px,calc(100% - 28px))",
            margin: "0 auto 25px",
          }}
        >
          <div
            style={{
              color: "#38bdf8",
              fontSize: 11,
              fontWeight: 900,
              letterSpacing: 2,
            }}
          >
            CREATIVE STORE
          </div>

          <h1
            style={{
              margin: "8px 0",
              fontSize: "clamp(36px,6vw,60px)",
              lineHeight: 1,
              letterSpacing: -2.5,
            }}
          >
            Select. Preview. Order.
          </h1>

          <p
            style={{
              maxWidth: 760,
              color: "#ffffff",
              lineHeight: 1.7,
              margin: 0,
              fontSize: 16,
            }}
          >
            Choose a creative service, preview available
            presets, describe your project and send a
            prepared order directly.
          </p>
        </section>

        {/* =========================================
            SERVICE NAVIGATION
        ========================================= */}

        <section
          style={{
            width: "min(1180px,calc(100% - 28px))",
            margin: "0 auto 18px",
          }}
        >
          <div
            style={{
              display: "flex",
              gap: 7,
              overflowX: "auto",
              padding: 7,
              background: "#fff",
              border: "1px solid #cee5f5",
              borderRadius: 17,
              boxShadow:
                "0 12px 30px rgba(0,87,155,.07)",
            }}
          >
            {tabs.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => selectTab(item)}
                style={{
                  flex: "0 0 auto",
                  border: 0,
                  borderRadius: 11,
                  padding: "11px 16px",
                  cursor: "pointer",
                  whiteSpace: "nowrap",
                  fontWeight: 900,
                  fontSize: 13,
                  color:
                    tab === item ? "#fff" : "#42647b",
                  background:
                    tab === item
                      ? "linear-gradient(135deg,#087fe3,#23b7ff)"
                      : "#edf8ff",
                }}
              >
                {item}
              </button>
            ))}
          </div>
        </section>

        {/* =========================================
            MAIN CARD
        ========================================= */}

        <section
          style={{
            width: "min(1180px,calc(100% - 28px))",
            margin: "0 auto",
            background: "#fff",
            border: "1px solid #cee5f5",
            borderRadius: 23,
            padding: 24,
            boxShadow:
              "0 18px 45px rgba(0,87,155,.08)",
          }}
        >
          {tab !== "Order" && (
            <>
              {/* HEADER */}

              <header
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                  gap: 20,
                  flexWrap: "wrap",
                  paddingBottom: 20,
                  marginBottom: 25,
                  borderBottom:
                    "1px solid #e0edf5",
                }}
              >
                <div>
                  <div
                    style={{
                      color: "#087fe3",
                      fontSize: 11,
                      fontWeight: 900,
                      letterSpacing: 1.7,
                    }}
                  >
                    {tab.toUpperCase()}
                  </div>

                  <h2
                    style={{
                      margin: "6px 0",
                      fontSize: 32,
                    }}
                  >
                    {tab}
                  </h2>

                  <p
                    style={{
                      maxWidth: 720,
                      margin: 0,
                      color: "#69879b",
                      lineHeight: 1.6,
                    }}
                  >
                    {descriptions[tab]}
                  </p>
                </div>

                <div
                  style={{
                    padding: 15,
                    minWidth: 160,
                    borderRadius: 15,
                    background: "#eaf7ff",
                  }}
                >
                  <small
                    style={{
                      color: "#7791a3",
                    }}
                  >
                    Starting from
                  </small>

                  <strong
                    style={{
                      display: "block",
                      color: "#087fe3",
                      fontSize: 24,
                    }}
                  >
                    ${price.toFixed(2)}
                  </strong>

                  {tab === "Voice" && (
                    <small
                      style={{
                        display: "block",
                        marginTop: 3,
                        color: "#7791a3",
                      }}
                    >
                      based on script length
                    </small>
                  )}
                </div>
              </header>

              {/* =====================================
                  VOICE
              ===================================== */}

              {tab === "Voice" && (
                <>
                  <div
                    style={{
                      display: "flex",
                      gap: 8,
                      flexWrap: "wrap",
                      marginBottom: 18,
                    }}
                  >
                    {voiceCategories.map(
                      (category) => (
                        <button
                          key={category.name}
                          type="button"
                          onClick={() => {
                            setVoiceCategory(
                              category.name
                            );
                            setSelected("");
                          }}
                          style={{
                            border:
                              voiceCategory ===
                              category.name
                                ? "1px solid #087fe3"
                                : "1px solid #cee5f5",
                            borderRadius: 12,
                            padding:
                              "10px 15px",
                            background:
                              voiceCategory ===
                              category.name
                                ? "#087fe3"
                                : "#f2faff",
                            color:
                              voiceCategory ===
                              category.name
                                ? "#fff"
                                : "#42647b",
                            fontWeight: 900,
                            cursor: "pointer",
                          }}
                        >
                          {category.name}
                        </button>
                      )
                    )}
                  </div>

                  {voiceCategories
                    .filter(
                      (category) =>
                        category.name ===
                        voiceCategory
                    )
                    .map((category) => (
                      <div key={category.name}>
                        <div
                          style={{
                            marginBottom: 15,
                          }}
                        >
                          <h3
                            style={{
                              margin:
                                "0 0 5px",
                            }}
                          >
                            {category.name}
                          </h3>

                          <p
                            style={{
                              margin: 0,
                              color:
                                "#69879b",
                            }}
                          >
                            {category.description}
                          </p>
                        </div>

                        <div
                          style={{
                            display: "grid",
                            gridTemplateColumns:
                              "repeat(auto-fit,minmax(230px,1fr))",
                            gap: 12,
                          }}
                        >
                          {category.voices.map(
                            (voice) => (
                              <VoiceCard
                                key={voice.src}
                                voice={voice}
                                selected={
                                  selected ===
                                  voice.src
                                }
                                onSelect={() =>
                                  setSelected(
                                    voice.src
                                  )
                                }
                              />
                            )
                          )}
                        </div>
                      </div>
                    ))}

                  {/* VOICE PRICE TABLE */}

                  <div
                    style={{
                      marginTop: 25,
                      padding: 18,
                      borderRadius: 17,
                      background: "#f4fbff",
                      border:
                        "1px solid #d7ebf7",
                    }}
                  >
                    <h4
                      style={{
                        marginTop: 0,
                        marginBottom: 12,
                      }}
                    >
                      Voice-over pricing
                    </h4>

                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns:
                          "repeat(auto-fit,minmax(140px,1fr))",
                        gap: 8,
                      }}
                    >
                      <PriceBox
                        label="Up to 1 min"
                        price="$19.99"
                      />
                      <PriceBox
                        label="Up to 3 min"
                        price="$29.99"
                      />
                      <PriceBox
                        label="Up to 5 min"
                        price="$39.99"
                      />
                      <PriceBox
                        label="Up to 10 min"
                        price="$59.99"
                      />
                      <PriceBox
                        label="Up to 15 min"
                        price="$79.99"
                      />
                      <PriceBox
                        label="Up to 30 min"
                        price="$119.99"
                      />
                    </div>
                  </div>
                </>
              )}

              {/* =====================================
                  MUSIC
              ===================================== */}

              {tab === "Music" && (
                <AudioPresets
                  items={music}
                  selected={selected}
                  setSelected={setSelected}
                />
              )}

              {/* =====================================
                  SFX
              ===================================== */}

              {tab === "SFX" && (
                <AudioPresets
                  items={sfx}
                  selected={selected}
                  setSelected={setSelected}
                />
              )}

              {/* =====================================
                  VIDEO
              ===================================== */}

              {tab === "Video" && (
                <>
                  <div
                    style={{
                      padding: 16,
                      marginBottom: 18,
                      borderRadius: 15,
                      background: "#f0f9ff",
                      color: "#58758b",
                    }}
                  >
                    <strong
                      style={{
                        color: "#087fe3",
                      }}
                    >
                      Video production from
                      $59.99
                    </strong>

                    <div
                      style={{
                        marginTop: 5,
                        lineHeight: 1.6,
                      }}
                    >
                      Final pricing depends on
                      duration, editing complexity,
                      footage, effects and delivery
                      requirements.
                    </div>
                  </div>

                  <VideoPresets
                    items={videos}
                    selected={selected}
                    setSelected={setSelected}
                  />
                </>
              )}

              {/* =====================================
                  IMAGES
              ===================================== */}

              {tab === "Images" && (
                <ImagePresets
                  items={images}
                  selected={selected}
                  setSelected={setSelected}
                />
              )}

              {/* =====================================
                  SERVICES WITHOUT MEDIA PRESETS
              ===================================== */}

              {[
                "3D",
                "Production",
                "Content",
                "Design",
              ].includes(tab) && (
                <div
                  style={{
                    padding: 22,
                    borderRadius: 16,
                    background: "#eef8ff",
                    color: "#58758b",
                    lineHeight: 1.7,
                  }}
                >
                  <strong
                    style={{
                      display: "block",
                      color: "#087fe3",
                      fontSize: 18,
                      marginBottom: 6,
                    }}
                  >
                    Custom {tab} service
                  </strong>

                  Tell us what you need for your{" "}
                  <strong>{tab}</strong> project.

                  <br />

                  Include references, dimensions,
                  quantity, format, style, scope
                  and deadline.
                </div>
              )}

              {/* =====================================
                  PROJECT INFORMATION
              ===================================== */}

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns:
                    "minmax(0,1.4fr) minmax(280px,.7fr)",
                  gap: 20,
                  marginTop: 25,
                }}
              >
                <div
                  style={{
                    padding: 19,
                    border:
                      "1px solid #d5e8f5",
                    borderRadius: 17,
                    background: "#fbfdff",
                  }}
                >
                  <FormLabel>
                    Project title
                  </FormLabel>

                  <input
                    value={title}
                    onChange={(e) =>
                      setTitle(e.target.value)
                    }
                    placeholder="Project name"
                    style={inputStyle}
                  />

                  {tab === "Voice" && (
                    <>
                      <FormLabel>
                        Script
                      </FormLabel>

                      <textarea
                        value={script}
                        onChange={(e) =>
                          setScript(
                            e.target.value
                          )
                        }
                        rows={9}
                        placeholder="Paste the narration script here..."
                        style={textareaStyle}
                      />

                      <div
                        style={{
                          display: "flex",
                          justifyContent:
                            "space-between",
                          gap: 15,
                          padding:
                            "10px 0",
                          color: "#69879b",
                        }}
                      >
                        <span>
                          {wordCount} words
                        </span>

                        <strong>
                          About {minutes}{" "}
                          minute
                          {minutes === 1
                            ? ""
                            : "s"}
                        </strong>
                      </div>
                    </>
                  )}

                  {tab !== "Voice" && (
                    <>
                      <FormLabel>
                        Project details
                      </FormLabel>

                      <textarea
                        value={script}
                        onChange={(e) =>
                          setScript(
                            e.target.value
                          )
                        }
                        rows={7}
                        placeholder="Describe the content, material, references or requirements..."
                        style={textareaStyle}
                      />
                    </>
                  )}

                  <FormLabel>
                    Instructions
                  </FormLabel>

                  <textarea
                    value={instructions}
                    onChange={(e) =>
                      setInstructions(
                        e.target.value
                      )
                    }
                    rows={7}
                    placeholder="Describe exactly what you need..."
                    style={textareaStyle}
                  />
                </div>

                <OrderSummary
                  tab={tab}
                  price={price}
                  quantity={quantity}
                  setQuantity={setQuantity}
                  total={total}
                  canOrder={canOrder}
                  onOrder={createGmailOrder}
                />
              </div>
            </>
          )}

          {/* =========================================
              ORDER TAB
          ========================================= */}

          {tab === "Order" && (
            <OrderPanel
              title={title}
              setTitle={setTitle}
              script={script}
              setScript={setScript}
              instructions={instructions}
              setInstructions={setInstructions}
              createOrder={createGmailOrder}
            />
          )}
        </section>
      </main>
    </>
  );
}

/* =========================================================
   VOICE CARD
========================================================= */

function VoiceCard({
  voice,
  selected,
  onSelect,
}: {
  voice: MediaItem;
  selected: boolean;
  onSelect: () => void;
}) {
  return (
    <div
      style={{
        padding: 14,
        border: selected
          ? "2px solid #087fe3"
          : "1px solid #d5e8f5",
        borderRadius: 15,
        background: selected
          ? "#f1faff"
          : "#fff",
      }}
    >
      <strong>{voice.name}</strong>

      <audio
        controls
        preload="metadata"
        src={voice.src}
        style={{
          width: "100%",
          marginTop: 9,
        }}
      />

      <button
        type="button"
        onClick={onSelect}
        style={{
          width: "100%",
          marginTop: 9,
          padding: 10,
          border: 0,
          borderRadius: 10,
          cursor: "pointer",
          fontWeight: 900,
          color: selected
            ? "#fff"
            : "#106ca6",
          background: selected
            ? "#087fe3"
            : "#edf8ff",
        }}
      >
        {selected
          ? "Selected"
          : "Select Voice"}
      </button>
    </div>
  );
}

/* =========================================================
   PRICE BOX
========================================================= */

function PriceBox({
  label,
  price,
}: {
  label: string;
  price: string;
}) {
  return (
    <div
      style={{
        padding: 12,
        borderRadius: 12,
        background: "#fff",
        border: "1px solid #dcecf5",
      }}
    >
      <small
        style={{
          display: "block",
          color: "#7791a3",
        }}
      >
        {label}
      </small>

      <strong
        style={{
          color: "#087fe3",
          fontSize: 18,
        }}
      >
        {price}
      </strong>
    </div>
  );
}

/* =========================================================
   AUDIO PRESETS
========================================================= */

function AudioPresets({
  items,
  selected,
  setSelected,
}: {
  items: MediaItem[];
  selected: string;
  setSelected: (src: string) => void;
}) {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns:
          "repeat(auto-fit,minmax(230px,1fr))",
        gap: 12,
      }}
    >
      {items.map((item) => (
        <div
          key={item.src}
          style={{
            padding: 14,
            border:
              selected === item.src
                ? "2px solid #087fe3"
                : "1px solid #d5e8f5",
            borderRadius: 15,
            background:
              selected === item.src
                ? "#f1faff"
                : "#fff",
          }}
        >
          <strong>{item.name}</strong>

          <audio
            controls
            preload="metadata"
            src={item.src}
            style={{
              width: "100%",
              marginTop: 9,
            }}
          />

          <button
            type="button"
            onClick={() =>
              setSelected(item.src)
            }
            style={{
              width: "100%",
              marginTop: 9,
              padding: 10,
              border: 0,
              borderRadius: 10,
              background:
                selected === item.src
                  ? "#087fe3"
                  : "#edf8ff",
              color:
                selected === item.src
                  ? "#fff"
                  : "#106ca6",
              fontWeight: 900,
              cursor: "pointer",
            }}
          >
            {selected === item.src
              ? "Selected"
              : "Select"}
          </button>
        </div>
      ))}
    </div>
  );
}

/* =========================================================
   VIDEO
========================================================= */

function VideoPresets({
  items,
  selected,
  setSelected,
}: {
  items: MediaItem[];
  selected: string;
  setSelected: (src: string) => void;
}) {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns:
          "repeat(auto-fit,minmax(280px,1fr))",
        gap: 15,
      }}
    >
      {items.map((item) => (
        <div
          key={item.src}
          style={{
            overflow: "hidden",
            border:
              selected === item.src
                ? "2px solid #087fe3"
                : "1px solid #d5e8f5",
            borderRadius: 16,
            background: "#fff",
          }}
        >
          <video
            controls
            preload="metadata"
            src={item.src}
            style={{
              display: "block",
              width: "100%",
              height: 220,
              objectFit: "cover",
              background: "#eaf7ff",
            }}
          />

          <div style={{ padding: 14 }}>
            <strong>{item.name}</strong>

            <button
              type="button"
              onClick={() =>
                setSelected(item.src)
              }
              style={{
                width: "100%",
                marginTop: 10,
                padding: 10,
                border: 0,
                borderRadius: 10,
                background:
                  selected === item.src
                    ? "#087fe3"
                    : "#edf8ff",
                color:
                  selected === item.src
                    ? "#fff"
                    : "#106ca6",
                fontWeight: 900,
                cursor: "pointer",
              }}
            >
              {selected === item.src
                ? "Selected"
                : "Select Video"}
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

/* =========================================================
   IMAGES
========================================================= */

function ImagePresets({
  items,
  selected,
  setSelected,
}: {
  items: MediaItem[];
  selected: string;
  setSelected: (src: string) => void;
}) {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns:
          "repeat(auto-fit,minmax(280px,1fr))",
        gap: 15,
      }}
    >
      {items.map((item) => (
        <div
          key={item.src}
          style={{
            overflow: "hidden",
            border:
              selected === item.src
                ? "2px solid #087fe3"
                : "1px solid #d5e8f5",
            borderRadius: 16,
            background: "#fff",
          }}
        >
          <img
            src={item.src}
            alt={item.name}
            style={{
              display: "block",
              width: "100%",
              height: 230,
              objectFit: "contain",
              background: "#eaf7ff",
            }}
          />

          <div style={{ padding: 14 }}>
            <strong>{item.name}</strong>

            <button
              type="button"
              onClick={() =>
                setSelected(item.src)
              }
              style={{
                width: "100%",
                marginTop: 10,
                padding: 10,
                border: 0,
                borderRadius: 10,
                background:
                  selected === item.src
                    ? "#087fe3"
                    : "#edf8ff",
                color:
                  selected === item.src
                    ? "#fff"
                    : "#106ca6",
                fontWeight: 900,
                cursor: "pointer",
              }}
            >
              {selected === item.src
                ? "Selected"
                : "Select Image"}
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

/* =========================================================
   ORDER SUMMARY
========================================================= */

function OrderSummary({
  tab,
  price,
  quantity,
  setQuantity,
  total,
  canOrder,
  onOrder,
}: {
  tab: Tab;
  price: number;
  quantity: number;
  setQuantity: (value: number) => void;
  total: number;
  canOrder: boolean;
  onOrder: () => void;
}) {
  return (
    <aside
      style={{
        padding: 19,
        border: "1px solid #d5e8f5",
        borderRadius: 17,
        background: "#f0f9ff",
        height: "fit-content",
      }}
    >
      <h3 style={{ marginTop: 0 }}>
        Order summary
      </h3>

      <div className="summaryLine">
        <span>Service</span>
        <strong>{tab}</strong>
      </div>

      <div className="summaryLine">
        <span>Quantity</span>

        <select
          value={quantity}
          onChange={(e) =>
            setQuantity(
              Number(e.target.value)
            )
          }
          style={{
            width: 82,
            padding: 7,
          }}
        >
          <option value={1}>1</option>
          <option value={2}>2</option>
          <option value={3}>3</option>
          <option value={5}>5</option>
          <option value={10}>10</option>
        </select>
      </div>

      <div className="summaryLine">
        <span>Unit price</span>
        <strong>
          ${price.toFixed(2)}
        </strong>
      </div>

      <div
        style={{
          display: "flex",
          justifyContent:
            "space-between",
          marginTop: 18,
          color: "#087fe3",
        }}
      >
        <strong>Total</strong>

        <strong
          style={{
            fontSize: 25,
          }}
        >
          ${total.toFixed(2)}
        </strong>
      </div>

      <div
        style={{
          margin: "17px 0",
          padding: 13,
          borderRadius: 12,
          background: "#effaf4",
          color: "#24734b",
        }}
      >
        <strong>
          Delivery target: 24 hours
        </strong>

        <div
          style={{
            marginTop: 4,
            fontSize: 12,
            lineHeight: 1.5,
          }}
        >
          Standard delivery target.
          Complex projects may require
          additional time.
        </div>
      </div>

      <button
        type="button"
        disabled={!canOrder}
        onClick={onOrder}
        style={{
          width: "100%",
          padding: 13,
          border: 0,
          borderRadius: 11,
          color: "#fff",
          fontWeight: 900,
          background: canOrder
            ? "linear-gradient(135deg,#087fe3,#23b7ff)"
            : "#b8cbd8",
          cursor: canOrder
            ? "pointer"
            : "not-allowed",
        }}
      >
        Open Order in Gmail
      </button>

      {!canOrder && (
        <p
          style={{
            marginBottom: 0,
            color: "#7892a4",
            fontSize: 11,
            lineHeight: 1.5,
          }}
        >
          Add a project title and
          instructions. Voice projects
          should also include a script or
          selected voice.
        </p>
      )}
    </aside>
  );
}

/* =========================================================
   ORDER PANEL
========================================================= */

function OrderPanel({
  title,
  setTitle,
  script,
  setScript,
  instructions,
  setInstructions,
  createOrder,
}: {
  title: string;
  setTitle: (value: string) => void;
  script: string;
  setScript: (value: string) => void;
  instructions: string;
  setInstructions: (value: string) => void;
  createOrder: () => void;
}) {
  const ready =
    title.trim() &&
    instructions.trim();

  return (
    <div>
      <div
        style={{
          color: "#087fe3",
          fontSize: 11,
          fontWeight: 900,
          letterSpacing: 1.7,
        }}
      >
        ORDER
      </div>

      <h2
        style={{
          margin: "6px 0",
          fontSize: 32,
        }}
      >
        Complete your order
      </h2>

      <p
        style={{
          color: "#69879b",
          lineHeight: 1.6,
        }}
      >
        Enter your project details and
        open a prepared Gmail order.
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "minmax(0,1.4fr) minmax(280px,.7fr)",
          gap: 20,
          marginTop: 22,
        }}
      >
        <div
          style={{
            padding: 19,
            border:
              "1px solid #d5e8f5",
            borderRadius: 17,
            background: "#fbfdff",
          }}
        >
          <FormLabel>
            Project title
          </FormLabel>

          <input
            value={title}
            onChange={(e) =>
              setTitle(e.target.value)
            }
            placeholder="Project name"
            style={inputStyle}
          />

          <FormLabel>
            Script / project details
          </FormLabel>

          <textarea
            value={script}
            onChange={(e) =>
              setScript(e.target.value)
            }
            rows={8}
            placeholder="Script, content or project details..."
            style={textareaStyle}
          />

          <FormLabel>
            Instructions
          </FormLabel>

          <textarea
            value={instructions}
            onChange={(e) =>
              setInstructions(
                e.target.value
              )
            }
            rows={8}
            placeholder="Tell us exactly what you need..."
            style={textareaStyle}
          />

          <button
            type="button"
            onClick={createOrder}
            disabled={!ready}
            style={{
              width: "100%",
              marginTop: 16,
              padding: 14,
              border: 0,
              borderRadius: 12,
              background: ready
                ? "#087fe3"
                : "#b8cbd8",
              color: "#fff",
              fontWeight: 900,
              cursor: ready
                ? "pointer"
                : "not-allowed",
            }}
          >
            Open Order in Gmail
          </button>
        </div>

        <div
          style={{
            padding: 20,
            borderRadius: 17,
            background: "#f0f9ff",
          }}
        >
          <h3>
            Order process
          </h3>

          <ProcessStep
            number="01"
            text="Select your service"
          />

          <ProcessStep
            number="02"
            text="Preview available presets"
          />

          <ProcessStep
            number="03"
            text="Enter project details"
          />

          <ProcessStep
            number="04"
            text="Review your price"
          />

          <ProcessStep
            number="05"
            text="Open the prepared Gmail order"
          />

          <div
            style={{
              marginTop: 18,
              padding: 14,
              borderRadius: 12,
              background: "#effaf4",
              color: "#24734b",
            }}
          >
            <strong>
              Delivery target: 24 hours
            </strong>

            <div
              style={{
                marginTop: 5,
                fontSize: 12,
              }}
            >
              Subject to project scope and
              requirements.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   PROCESS STEP
========================================================= */

function ProcessStep({
  number,
  text,
}: {
  number: string;
  text: string;
}) {
  return (
    <div
      style={{
        display: "flex",
        gap: 12,
        alignItems: "center",
        padding: "12px 0",
        borderBottom:
          "1px solid #dcecf5",
      }}
    >
      <strong
        style={{
          display: "grid",
          placeItems: "center",
          width: 31,
          height: 31,
          borderRadius: "50%",
          background: "#087fe3",
          color: "#fff",
          fontSize: 11,
          flexShrink: 0,
        }}
      >
        {number}
      </strong>

      <span>{text}</span>
    </div>
  );
}

/* =========================================================
   FORM HELPERS
========================================================= */

function FormLabel({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <label
      style={{
        display: "block",
        marginTop: 15,
        marginBottom: 7,
        fontSize: 13,
        fontWeight: 900,
        color: "#365d75",
      }}
    >
      {children}
    </label>
  );
}

const inputStyle: React.CSSProperties = {
  width: "100%",
  boxSizing: "border-box",
  padding: "12px 13px",
  border: "1px solid #cfe3ef",
  borderRadius: 11,
  background: "#fff",
  color: "#153f5d",
  fontSize: 14,
  outline: "none",
};

const textareaStyle: React.CSSProperties = {
  width: "100%",
  boxSizing: "border-box",
  padding: "12px 13px",
  border: "1px solid #cfe3ef",
  borderRadius: 11,
  background: "#fff",
  color: "#153f5d",
  fontSize: 14,
  lineHeight: 1.6,
  resize: "vertical",
};
