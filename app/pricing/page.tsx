"use client";

import {
  useMemo,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";

type Category =
  | "All"
  | "AI"
  | "Automation"
  | "Backend"
  | "UI & Web"
  | "Deployment"
  | "Support";

type ServiceCategory = Exclude<Category, "All">;

type Service = {
  name: string;
  description: string;
  price: number;
  category: ServiceCategory;
  popular?: boolean;
  features: string[];
};

type Bundle = {
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  features: string[];
  popular?: boolean;
};

const ORDER_EMAIL =
  process.env.NEXT_PUBLIC_ORDER_EMAIL ||
  "YOUR-GMAIL@gmail.com";

/* =========================================================
   SERVICES
========================================================= */

const services: Service[] = [
  {
    name: "ComfyUI Workflow",
    description:
      "Custom ComfyUI workflows for image generation, processing and creative AI pipelines.",
    price: 149.99,
    category: "AI",
    popular: true,
    features: [
      "Workflow configuration",
      "Node setup",
      "Model configuration",
      "Basic testing",
    ],
  },
  {
    name: "ComfyUI Installation",
    description:
      "Install and configure ComfyUI locally for your AI workstation.",
    price: 99.99,
    category: "AI",
    features: [
      "ComfyUI installation",
      "Environment setup",
      "Basic configuration",
      "Launch testing",
    ],
  },
  {
    name: "Dify Installation",
    description:
      "Install and configure Dify for AI applications, agents and knowledge workflows.",
    price: 149.99,
    category: "AI",
    popular: true,
    features: [
      "Dify installation",
      "Environment configuration",
      "Basic AI setup",
      "Deployment assistance",
    ],
  },
  {
    name: "Local AI Integration",
    description:
      "Connect local AI models to your applications, workflows or internal tools.",
    price: 249.99,
    category: "AI",
    features: [
      "Local model integration",
      "API connection",
      "Application integration",
      "Testing",
    ],
  },
  {
    name: "Cloud AI Integration",
    description:
      "Connect cloud AI providers and models to your application or automation.",
    price: 199.99,
    category: "AI",
    features: [
      "Cloud AI API",
      "Environment configuration",
      "Application integration",
      "Testing",
    ],
  },
  {
    name: "Text-to-Image Backend",
    description:
      "Backend infrastructure for generating images from text prompts.",
    price: 299.99,
    category: "Backend",
    popular: true,
    features: [
      "Generation endpoint",
      "Prompt handling",
      "Model/API connection",
      "Basic error handling",
    ],
  },
  {
    name: "Stripe Backend Integration",
    description:
      "Connect Stripe payments to your application with backend payment handling.",
    price: 249.99,
    category: "Backend",
    features: [
      "Stripe integration",
      "Checkout flow",
      "Payment webhooks",
      "Basic order handling",
    ],
  },
  {
    name: "SMS Backend",
    description:
      "Backend integration for sending and receiving SMS messages.",
    price: 249.99,
    category: "Backend",
    features: [
      "SMS provider integration",
      "Send endpoint",
      "Webhook handling",
      "Basic testing",
    ],
  },
  {
    name: "Voice Calls Backend",
    description:
      "Voice-call backend integration for automated calling workflows.",
    price: 349.99,
    category: "Backend",
    popular: true,
    features: [
      "Voice provider integration",
      "Call handling",
      "Webhook configuration",
      "Testing",
    ],
  },
  {
    name: "Automation & Posts",
    description:
      "Automate content preparation, scheduling and publishing workflows.",
    price: 299.99,
    category: "Automation",
    features: [
      "Automation workflow",
      "Content handling",
      "Scheduling setup",
      "Publishing integration",
    ],
  },
  {
    name: "News Automation",
    description:
      "Automated workflows for collecting, processing and organizing news content.",
    price: 299.99,
    category: "Automation",
    features: [
      "News source workflow",
      "Content processing",
      "Automation logic",
      "Output configuration",
    ],
  },
  {
    name: "AI Chatbox",
    description:
      "Embeddable AI chatbox for websites and applications.",
    price: 249.99,
    category: "UI & Web",
    popular: true,
    features: [
      "Chat interface",
      "AI connection",
      "Prompt configuration",
      "Responsive design",
    ],
  },
  {
    name: "AI Chat Page",
    description:
      "Dedicated AI conversation page with a professional user interface.",
    price: 199.99,
    category: "UI & Web",
    features: [
      "Chat page",
      "Conversation UI",
      "AI integration",
      "Responsive layout",
    ],
  },
  {
    name: "Web UI Development",
    description:
      "Professional frontend interface for AI tools, dashboards and applications.",
    price: 299.99,
    category: "UI & Web",
    popular: true,
    features: [
      "Responsive UI",
      "Component development",
      "Forms and interactions",
      "Frontend integration",
    ],
  },
  {
    name: "Deployment",
    description:
      "Deploy your application to a supported hosting environment.",
    price: 149.99,
    category: "Deployment",
    features: [
      "Production configuration",
      "Environment variables",
      "Build and deployment",
      "Basic verification",
    ],
  },
  {
    name: "Debug / Fix",
    description:
      "Troubleshoot application errors, broken workflows and implementation problems.",
    price: 99.99,
    category: "Support",
    features: [
      "Issue investigation",
      "Error diagnosis",
      "Fix implementation",
      "Verification",
    ],
  },
   {
  name: "WordPress & PHP Plugin Fix",
  description:
    "Fix WordPress websites, PHP errors, broken plugins, plugin conflicts and custom PHP issues.",
  price: 149.99,
  category: "Support",
  popular: true,
  features: [
    "WordPress troubleshooting",
    "PHP error fixing",
    "Plugin debugging",
    "Plugin conflict fixes",
  ],
},
  {
    name: "Custom AI Development",
    description:
      "Custom AI implementation for projects that do not fit a standard service.",
    price: 399.99,
    category: "AI",
    features: [
      "Project assessment",
      "Custom architecture",
      "Implementation",
      "Testing",
    ],
  },
];

/* =========================================================
   BUNDLES
========================================================= */

const bundles: Bundle[] = [
  {
    name: "Starter",
    description:
      "A practical starting point for launching an AI application.",
    price: 399.99,
    originalPrice: 499.97,
    popular: true,
    features: [
      "Dify Installation",
      "AI Integration",
      "Basic deployment",
      "Configuration",
    ],
  },
  {
    name: "Automation",
    description:
      "Connect AI with content, news and automation workflows.",
    price: 699.99,
    originalPrice: 899.96,
    features: [
      "AI integration",
      "Automation workflow",
      "News/content automation",
      "Deployment",
    ],
  },
  {
    name: "SaaS Backend",
    description:
      "Core backend foundation for an AI-powered SaaS application.",
    price: 999.99,
    originalPrice: 1199.95,
    popular: true,
    features: [
      "AI backend",
      "Stripe integration",
      "Application API",
      "Deployment",
    ],
  },
    {
    name: "Full AI Platform",
    description:
      "A larger implementation combining frontend, backend, AI and deployment.",
    price: 1499.99,
    originalPrice: 2199.91,
    popular: true,
    features: [
      "Web UI",
      "AI backend",
      "Automation",
      "Payments",
      "Deployment",
    ],
  },
];

/* =========================================================
   PAGE
========================================================= */

export default function PricingPage() {
  const [category, setCategory] =
    useState<Category>("All");

  const [search, setSearch] = useState("");

  const [selectedService, setSelectedService] =
    useState<Service | null>(null);

  const [selectedBundle, setSelectedBundle] =
    useState<Bundle | null>(null);

  const [title, setTitle] = useState("");
  const [details, setDetails] = useState("");
  const [instructions, setInstructions] =
    useState("");

  const [quantity, setQuantity] = useState(1);

  const categories: Category[] = [
    "All",
    "AI",
    "Automation",
    "Backend",
    "UI & Web",
    "Deployment",
    "Support",
  ];

  const filteredServices = useMemo(() => {
    const term = search.trim().toLowerCase();

    return services.filter((service) => {
      const matchesCategory =
        category === "All" ||
        service.category === category;

      const matchesSearch =
        !term ||
        service.name.toLowerCase().includes(term) ||
        service.description
          .toLowerCase()
          .includes(term);

      return matchesCategory && matchesSearch;
    });
  }, [category, search]);

  const activePrice =
    selectedService?.price ??
    selectedBundle?.price ??
    0;

  const total = activePrice * quantity;

  /* =======================================================
     OPEN SERVICE ORDER
  ======================================================= */

  function openServiceOrder(service: Service) {
  window.location.href =
    "/order?service=" +
    encodeURIComponent(service.name) +
    "&price=" +
    service.price;
}

  /* =======================================================
     OPEN BUNDLE ORDER
  ======================================================= */

  function openBundleOrder(bundle: Bundle) {
    setSelectedService(null);
    setSelectedBundle(bundle);
    setTitle(bundle.name);
    setDetails("");
    setInstructions("");
    setQuantity(1);

   document.getElementById("order-form")?.scrollIntoView({
     behavior: "smooth",
     block: "start",
    });
  }

  /* =======================================================
     CUSTOM QUOTE
  ======================================================= */

  function openCustomQuote() {
    const customBundle: Bundle = {
      name: "Custom Technology Project",
      description:
        "Custom technology implementation.",
      price: 399.99,
      features: [
        "Custom project scope",
        "Architecture",
        "Implementation",
        "Testing",
      ],
    };

    setSelectedService(null);
    setSelectedBundle(customBundle);
    setTitle("Custom Technology Project");
    setDetails("");
    setInstructions("");
    setQuantity(1);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }

  /* =======================================================
     CLOSE ORDER
  ======================================================= */

  function closeOrder() {
    setSelectedService(null);
    setSelectedBundle(null);
  }

  /* =======================================================
     GMAIL ORDER
  ======================================================= */

  function createGmailOrder() {
    const serviceName =
      selectedService?.name ||
      selectedBundle?.name ||
      "Technology Service";

    const projectName =
      title.trim() || serviceName;

    const categoryName =
      selectedService?.category || "Bundle";

    const subject =
      "New Technology Order - " +
      projectName;

    const body = [
      "NEW TECHNOLOGY ORDER",
      "",
      "Service: " + serviceName,
      "Project: " + projectName,
      "Category: " + categoryName,
      "Quantity: " + quantity,
      "Unit price: $" + activePrice.toFixed(2),
      "Estimated total: $" + total.toFixed(2),
      "",
      "PROJECT DETAILS:",
      details.trim() || "None",
      "",
      "INSTRUCTIONS:",
      instructions.trim() || "None",
      "",
      "DELIVERY:",
      "Target delivery depends on project scope.",
      "",
      "THIRD-PARTY COSTS:",
      "AI provider usage, hosting, GPU, SMS, voice, payment processing and other external service fees are separate unless specifically included in the project quote.",
    ].join("\n");

    const gmailUrl =
      "https://mail.google.com/mail/?view=cm&fs=1" +
      "&to=" +
      encodeURIComponent(ORDER_EMAIL) +
      "&su=" +
      encodeURIComponent(subject) +
      "&body=" +
      encodeURIComponent(body);

    window.open(
      gmailUrl,
      "_blank",
      "noopener,noreferrer"
    );
  }

  const canOrder =
    Boolean(title.trim()) &&
    Boolean(instructions.trim()) &&
    Boolean(
      selectedService || selectedBundle
    );

  return (
    <main
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(180deg,#031a31 0%,#07385f 24%,#b9ddf2 58%,#f5fbff 82%,#ffffff 100%)",
        color: "#153f5d",
        padding: "40px 0 90px",
      }}
    >
      <div
        style={{
          width:
            "min(1200px,calc(100% - 28px))",
          margin: "0 auto",
        }}
      >
        {/* =================================================
            HERO
        ================================================= */}

        <section
          id="order-form"
          style={{
            padding: "25px 0 38px",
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
            DEVELOPMENT • AUTOMATION
          </div>

          <h1
            style={{
              margin: "10px 0 15px",
              fontSize:
                "clamp(38px,7vw,68px)",
              lineHeight: 0.98,
              letterSpacing: -3,
              color: "#ffffff",
              maxWidth: 900,
            }}
          >
            Build. Integrate.
            <br />
            Deploy.
          </h1>

          <p
            style={{
              maxWidth: 780,
              color: "#d8eaf7",
              fontSize: 17,
              lineHeight: 1.7,
              margin: 0,
            }}
          >
            AI systems, automation,
            backends, interfaces and
            deployment services for
            modern digital products.
          </p>

          <div
            style={{
              display: "flex",
              gap: 10,
              flexWrap: "wrap",
              marginTop: 22,
            }}
          >
            <a
              href="#services"
              style={{
                display: "inline-block",
                padding: "12px 18px",
                borderRadius: 11,
                background: "#ffffff",
                color: "#07385f",
                textDecoration: "none",
                fontWeight: 900,
              }}
            >
              View Services
            </a>

            <a
              href="#bundles"
              style={{
                display: "inline-block",
                padding: "12px 18px",
                borderRadius: 11,
                background:
                  "rgba(255,255,255,.12)",
                border:
                  "1px solid rgba(255,255,255,.3)",
                color: "ffffff",
                textDecoration: "none",
                fontWeight: 900,
              }}
            >
              View Bundles
            </a>
          </div>
        </section>

        {/* =================================================
            ORDER PANEL
        ================================================= */}

        {(selectedService || selectedBundle) && (
          <section
            style={{
              marginBottom: 28,
              padding: 22,
              borderRadius: 22,
              background:
                "rgba(255,255,255,.98)",
              border: "1px solid #cfe3ef",
              boxShadow:
                "0 20px 50px rgba(0,40,80,.18)",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
                gap: 15,
                flexWrap: "wrap",
              }}
            >
              <div>
                <div
                  style={{
                    color: "#087fe3",
                    fontSize: 11,
                    fontWeight: 900,
                    letterSpacing: 1.5,
                  }}
                >
                  READY TO ORDER
                </div>

                <h2
                  style={{
                    margin: "5px 0",
                    fontSize: 28,
                  }}
                >
                  {selectedService?.name ||
                    selectedBundle?.name}
                </h2>

                <p
                  style={{
                    margin: 0,
                    color: "#69879b",
                  }}
                >
                  Complete your project
                  information and open a
                  prepared Gmail order.
                </p>
              </div>

              <button
                type="button"
                onClick={closeOrder}
                style={{
                  border: 0,
                  background: "#edf8ff",
                  color: "#42647b",
                  padding: "9px 13px",
                  borderRadius: 10,
                  cursor: "pointer",
                  fontWeight: 900,
                }}
              >
                Close
              </button>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns:
                  "minmax(0,1.5fr) minmax(260px,.6fr)",
                gap: 20,
                marginTop: 20,
              }}
            >
              <div>
                <FormLabel>
                  Project title
                </FormLabel>

                <input
                  value={title}
                  onChange={(event) =>
                    setTitle(event.target.value)
                  }
                  placeholder="Project name"
                  style={inputStyle}
                />

                <FormLabel>
                  Project details
                </FormLabel>

                <textarea
                  value={details}
                  onChange={(event) =>
                    setDetails(
                      event.target.value
                    )
                  }
                  rows={6}
                  placeholder="Describe your project, existing system, references, requirements or desired result..."
                  style={textareaStyle}
                />

                <FormLabel>
                  Instructions
                </FormLabel>

                <textarea
                  value={instructions}
                  onChange={(event) =>
                    setInstructions(
                      event.target.value
                    )
                  }
                  rows={6}
                  placeholder="Tell us exactly what you want built, installed, fixed or deployed..."
                  style={textareaStyle}
                />
              </div>

              <aside
                style={{
                  padding: 18,
                  borderRadius: 17,
                  background: "#f0f9ff",
                  height: "fit-content",
                }}
              >
                <h3
                  style={{
                    marginTop: 0,
                  }}
                >
                  Order summary
                </h3>

                <SummaryLine
                  label="Service"
                  value={
                    selectedService?.name ||
                    selectedBundle?.name ||
                    ""
                  }
                />

                <div
                  style={{
                    display: "flex",
                    justifyContent:
                      "space-between",
                    alignItems: "center",
                    marginTop: 13,
                  }}
                >
                  <span>
                    Quantity
                  </span>

                  <select
                    value={quantity}
                    onChange={(event) =>
                      setQuantity(
                        Number(
                          event.target.value
                        )
                      )
                    }
                    style={{
                      padding: "7px 10px",
                      border:
                        "1px solid #cfe3ef",
                      borderRadius: 8,
                    }}
                  >
                    <option value={1}>
                      1
                    </option>
                    <option value={2}>
                      2
                    </option>
                    <option value={3}>
                      3
                    </option>
                    <option value={5}>
                      5
                    </option>
                    <option value={10}>
                      10
                    </option>
                  </select>
                </div>

                <SummaryLine
                  label="Unit price"
                  value={
                    "$" +
                    activePrice.toFixed(2)
                  }
                />

                <div
                  style={{
                    display: "flex",
                    justifyContent:
                      "space-between",
                    marginTop: 20,
                    color: "#087fe3",
                  }}
                >
                  <strong>
                    Total
                  </strong>

                  <strong
                    style={{
                      fontSize: 25,
                    }}
                  >
                    $
                    {total.toFixed(2)}
                  </strong>
                </div>

                <button
                  type="button"
                  disabled={!canOrder}
                  onClick={createGmailOrder}
                  style={{
                    width: "100%",
                    marginTop: 18,
                    padding: 14,
                    border: 0,
                    borderRadius: 11,
                    color: "#ffffff",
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
                      color: "#7892a4",
                      fontSize: 11,
                      lineHeight: 1.5,
                      marginBottom: 0,
                    }}
                  >
                    Add a project title
                    and instructions to
                    continue.
                  </p>
                )}
              </aside>
            </div>
          </section>
        )}

        {/* =================================================
            SERVICES
        ================================================= */}

        <section
          id="services"
          style={{
            padding: "25px 0 45px",
          }}
        >
          <div
            style={{
              background: "B3D9FF",
              border: "1px solid #cee5f5",
              borderRadius: 23,
              padding: 24,
              boxShadow:
                "0 18px 45px rgba(0,87,155,.10)",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent:
                  "space-between",
                alignItems: "flex-end",
                gap: 20,
                flexWrap: "wrap",
              }}
            >
              <div>
                <div
                  style={{
                    color: "#ffffff",
                    fontSize: 11,
                    fontWeight: 900,
                    letterSpacing: 1.7,
                  }}
                >
                  TECHNOLOGY SERVICES
                </div>

                <p
                  style={{
                    margin: 0,
                    color: "#ffffff",
                  }}
                >
                  Choose an individual
                  service or combine several
                  services into a larger
                  project.
                </p>
              </div>

              <input
                value={search}
                onChange={(event) =>
                  setSearch(event.target.value)
                }
                placeholder="Search services..."
                style={{
                  ...inputStyle,
                  maxWidth: 260,
                }}
              />
            </div>

            {/* FILTERS */}

            <div
              style={{
                display: "flex",
                gap: 8,
                flexWrap: "wrap",
                margin: "22px 0",
              }}
            >
              {categories.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() =>
                    setCategory(item)
                  }
                  style={{
                    border:
                      category === item
                        ? "1px solid #087fe3"
                        : "1px solid #cee5f5",
                    borderRadius: 10,
                    padding: "9px 14px",
                    background:
                      category === item
                        ? "#087fe3"
                        : "#edf8ff",
                    color:
                      category === item
                        ? "#ffffff"
                        : "#42647b",
                    fontWeight: 900,
                    cursor: "pointer",
                  }}
                >
                  {item}
                </button>
              ))}
            </div>

            {/* SERVICE GRID */}

            <div
              style={{
                display: "grid",
                gridTemplateColumns:
                  "repeat(auto-fit,minmax(280px,1fr))",
                gap: 14,
              }}
            >
              {filteredServices.map(
                (service) => (
                  <ServiceCard
                    key={service.name}
                    service={service}
                    onOrder={() =>
                      openServiceOrder(
                        service
                      )
                    }
                  />
                )
              )}
            </div>

            {filteredServices.length === 0 && (
              <div
                style={{
                  padding: 30,
                  textAlign: "center",
                  color: "#69879b",
                }}
              >
                No services found.
              </div>
            )}
          </div>
        </section>

        {/* =================================================
            BUNDLES
        ================================================= */}

        <section
          id="bundles"
          style={{
            padding: "20px 0 55px",
          }}
        >
          <div
            style={{
              color: "#000000",
              fontSize: 11,
              fontWeight: 900,
              letterSpacing: 1.7,
            }}
          >
            BUNDLES
          </div>

          <h2
            style={{
              margin: "6px 0 10px",
              color: "#000000",
              fontSize: 38,
            }}
          >
            Build more. Save more.
          </h2>

          <p
            style={{
              margin: "0 0 22px",
              maxWidth: 720,
              color: "#000000",
              lineHeight: 1.7,
            }}
          >
            Bundles combine common
            implementation tasks into a
            single project package.
          </p>

          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit,minmax(260px,1fr))",
              gap: 15,
            }}
          >
            {bundles.map((bundle) => (
              <BundleCard
                key={bundle.name}
                bundle={bundle}
                onOrder={() =>
                  openBundleOrder(bundle)
                }
              />
            ))}
          </div>
        </section>

        {/* =================================================
            WORKFLOW
        ================================================= */}

        <section
          style={{
            background: "F0F8FF",
            border: "1px solid #cee5f5",
            borderRadius: 23,
            padding: 25,
            boxShadow:
              "0 18px 45px rgba(0,87,155,.10)",
          }}
        >
          <div
            style={{
              color: "#087fe3",
              fontSize: 11,
              fontWeight: 900,
              letterSpacing: 1.7,
            }}
          >
            SIMPLE WORKFLOW
          </div>

          <h2
            style={{
              margin: "6px 0",
              fontSize: 34,
            }}
          >
            From idea to deployment
          </h2>

          <p
            style={{
              margin: 0,
              color: "#69879b",
              lineHeight: 1.7,
              maxWidth: 750,
            }}
          >
            A straightforward workflow
            designed to keep projects
            understandable from the first
            request through deployment and
            support.
          </p>

          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit,minmax(210px,1fr))",
              gap: 12,
              marginTop: 25,
            }}
          >
            <WorkflowStep
              number="01"
              title="Describe"
              text="Tell us what you want built, installed, integrated or fixed."
            />

            <WorkflowStep
              number="02"
              title="Review"
              text="We review the requirements, dependencies and project scope."
            />

            <WorkflowStep
              number="03"
              title="Build"
              text="Implementation begins using the selected technology and workflow."
            />

            <WorkflowStep
              number="04"
              title="Test"
              text="The implementation is tested and issues are addressed."
            />

            <WorkflowStep
              number="05"
              title="Deploy"
              text="The finished system is prepared for its target environment."
            />

          </div>
        </section>

        {/* =================================================
            INCLUDED / THIRD PARTY
        ================================================= */}

        <section
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit,minmax(280px,1fr))",
            gap: 15,
            marginTop: 20,
          }}
        >
          <InfoCard
            title="What is included"
            items={[
              "Implementation based on the selected service",
              "Basic configuration",
              "Testing",
              "Project-specific instructions",
              "Deployment assistance where applicable",
            ]}
          />

          <InfoCard
            title="Third-party costs"
            items={[
              "AI provider usage",
              "Cloud hosting",
              "GPU infrastructure",
              "SMS usage",
              "Voice-call usage",
              "Payment processing fees",
            ]}
            warning
          />
        </section>

        {/* =================================================
            CUSTOM PROJECT
        ================================================= */}

        <section
          style={{
            marginTop: 20,
            padding: 28,
            borderRadius: 22,
            background:
              "linear-gradient(135deg,#07385f,#087fe3)",
            color: "#ffffff",
            boxShadow:
              "0 20px 50px rgba(0,60,110,.2)",
          }}
        >
          <h2
            style={{
              margin: "0 0 8px",
              fontSize: 30,
            }}
          >
            Don't see exactly what
            you need?
          </h2>

          <p
            style={{
              margin: 0,
              maxWidth: 750,
              color: "#dceefa",
              lineHeight: 1.7,
            }}
          >
            Custom AI systems, automation
            pipelines, backend architecture,
            integrations and complex
            debugging projects can be quoted
            individually.
          </p>

          <button
            type="button"
            onClick={openCustomQuote}
            style={{
              marginTop: 18,
              border: 0,
              borderRadius: 11,
              padding: "12px 18px",
              background: "#ffffff",
              color: "#07385f",
              fontWeight: 900,
              cursor: "pointer",
            }}
          >
            Request Custom Quote
          </button>
        </section>

        {/* =================================================
            FOOTNOTE
        ================================================= */}

        <p
          style={{
            textAlign: "center",
            color: "#55748a",
            fontSize: 12,
            lineHeight: 1.6,
            margin: "25px auto 0",
            maxWidth: 850,
          }}
        >
          Prices shown are starting
          implementation prices. Final
          pricing may change based on
          project scope, complexity,
          integrations, infrastructure and
          third-party requirements. External
          service usage fees are separate
          unless explicitly included in your
          project quote.
        </p>
      </div>
    </main>
  );
}

/* =========================================================
   SERVICE CARD
========================================================= */

function ServiceCard({
  service,
  onOrder,
}: {
  service: Service;
  onOrder: () => void;
}) {
  return (
    <article
      style={{
        position: "relative",
        padding: 18,
        border: "1px solid #d5e8f5",
        borderRadius: 17,
        background: "#ffffff",
        display: "flex",
        flexDirection: "column",
        boxShadow:
          "0 8px 24px rgba(0,87,155,.05)",
      }}
    >
      {service.popular && (
        <span
          style={{
            position: "absolute",
            top: 13,
            right: 13,
            padding: "5px 8px",
            borderRadius: 8,
            background: "#e8f7ff",
            color: "#087fe3",
            fontSize: 9,
            fontWeight: 900,
            letterSpacing: 0.7,
          }}
        >
          POPULAR
        </span>
      )}

      <div
        style={{
          color: "#087fe3",
          fontSize: 10,
          fontWeight: 900,
          letterSpacing: 1.1,
        }}
      >
        {service.category.toUpperCase()}
      </div>

      <h3
        style={{
          margin: "8px 0 7px",
          fontSize: 21,
          paddingRight: service.popular
            ? 65
            : 0,
        }}
      >
        {service.name}
      </h3>

      <p
        style={{
          margin: "0 0 15px",
          color: "#69879b",
          lineHeight: 1.6,
          fontSize: 13,
        }}
      >
        {service.description}
      </p>

      <ul
        style={{
          paddingLeft: 18,
          margin: "0 0 18px",
          color: "#4c6c81",
          fontSize: 12,
          lineHeight: 1.8,
        }}
      >
        {service.features.map((feature) => (
          <li key={feature}>
            {feature}
          </li>
        ))}
      </ul>

      <div
        style={{
          marginTop: "auto",
          display: "flex",
          justifyContent:
            "space-between",
          alignItems: "flex-end",
          gap: 10,
        }}
      >
        <div>
          <small
            style={{
              display: "block",
              color: "#7892a4",
            }}
          >
            Starting from
          </small>

          <strong
            style={{
              color: "#087fe3",
              fontSize: 24,
            }}
          >
            $
            {service.price.toFixed(2)}
          </strong>
        </div>

        <button
          type="button"
          onClick={onOrder}
          style={{
            border: 0,
            borderRadius: 10,
            padding: "10px 13px",
            background: "#087fe3",
            color: "#ffffff",
            fontWeight: 900,
            cursor: "pointer",
          }}
        >
          Order Now
        </button>
      </div>
    </article>
  );
}

/* =========================================================
   BUNDLE CARD
========================================================= */

function BundleCard({
  bundle,
  onOrder,
}: {
  bundle: Bundle;
  onOrder: () => void;
}) {
  return (
    <article
      style={{
        position: "relative",
        padding: 20,
        borderRadius: 18,
        background: "#ffffff",
        border: bundle.popular
          ? "2px solid #23b7ff"
          : "1px solid #d5e8f5",
        boxShadow:
          "0 15px 35px rgba(0,50,100,.12)",
      }}
    >
      {bundle.popular && (
        <span
          style={{
            display: "inline-block",
            marginBottom: 10,
            padding: "5px 9px",
            borderRadius: 8,
            background: "#087fe3",
            color: "#ffffff",
            fontSize: 9,
            fontWeight: 900,
            letterSpacing: 0.8,
          }}
        >
          RECOMMENDED
        </span>
      )}

      <h3
        style={{
          margin: "0 0 7px",
          fontSize: 24,
        }}
      >
        {bundle.name}
      </h3>

      <p
        style={{
          margin: "0 0 15px",
          color: "#69879b",
          lineHeight: 1.6,
          fontSize: 13,
        }}
      >
        {bundle.description}
      </p>

      <div
        style={{
          marginBottom: 15,
        }}
      >
        {bundle.originalPrice && (
          <span
            style={{
              marginRight: 8,
              color: "#91a7b5",
              textDecoration:
                "line-through",
            }}
          >
            $
            {bundle.originalPrice.toFixed(
              2
            )}
          </span>
        )}

        <strong
          style={{
            color: "#087fe3",
            fontSize: 30,
          }}
        >
          $
          {bundle.price.toFixed(2)}
        </strong>
      </div>

      <ul
        style={{
          paddingLeft: 18,
          margin: "0 0 20px",
          color: "#4c6c81",
          fontSize: 12,
          lineHeight: 1.9,
        }}
      >
        {bundle.features.map((feature) => (
          <li key={feature}>
            {feature}
          </li>
        ))}
      </ul>

      <button
        type="button"
        onClick={onOrder}
        style={{
          width: "100%",
          padding: 12,
          border: 0,
          borderRadius: 11,
          background:
            "linear-gradient(135deg,#087fe3,#23b7ff)",
          color: "#ffffff",
          fontWeight: 900,
          cursor: "pointer",
        }}
      >
        Order Bundle
      </button>
    </article>
  );
}

/* =========================================================
   WORKFLOW STEP
========================================================= */

function WorkflowStep({
  number,
  title,
  text,
}: {
  number: string;
  title: string;
  text: string;
}) {
  return (
    <div
      style={{
        padding: 17,
        borderRadius: 15,
        background: "#f3faff",
        border: "1px solid #d8ebf6",
      }}
    >
      <div
        style={{
          display: "grid",
          placeItems: "center",
          width: 34,
          height: 34,
          borderRadius: "50%",
          background: "#087fe3",
          color: "#ffffff",
          fontWeight: 900,
          fontSize: 10,
          marginBottom: 12,
        }}
      >
        {number}
      </div>

      <h3
        style={{
          margin: "0 0 6px",
          fontSize: 17,
        }}
      >
        {title}
      </h3>

      <p
        style={{
          margin: 0,
          color: "#69879b",
          fontSize: 12,
          lineHeight: 1.6,
        }}
      >
        {text}
      </p>
    </div>
  );
}

/* =========================================================
   INFO CARD
========================================================= */

function InfoCard({
  title,
  items,
  warning = false,
}: {
  title: string;
  items: string[];
  warning?: boolean;
}) {
  return (
    <div
      style={{
        padding: 20,
        borderRadius: 18,
        background: "#ffffff",
        border: "1px solid #d5e8f5",
        boxShadow:
          "0 10px 30px rgba(0,87,155,.06)",
      }}
    >
      <h3
        style={{
          marginTop: 0,
          color: warning
            ? "#a05b00"
            : "#153f5d",
        }}
      >
        {title}
      </h3>

      <ul
        style={{
          margin: 0,
          paddingLeft: 18,
          color: "#69879b",
          fontSize: 13,
          lineHeight: 1.9,
        }}
      >
        {items.map((item) => (
          <li key={item}>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

/* =========================================================
   SUMMARY LINE
========================================================= */

function SummaryLine({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div
      style={{
        display: "flex",
        justifyContent:
          "space-between",
        gap: 12,
        padding: "10px 0",
        borderBottom:
          "1px solid #dcecf5",
        fontSize: 13,
      }}
    >
      <span
        style={{
          color: "#69879b",
        }}
      >
        {label}
      </span>

      <strong
        style={{
          textAlign: "right",
          maxWidth: "65%",
        }}
      >
        {value}
      </strong>
    </div>
  );
}

/* =========================================================
   FORM LABEL
========================================================= */

function FormLabel({
  children,
}: {
  children: ReactNode;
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

/* =========================================================
   INPUT STYLES
========================================================= */

const inputStyle: CSSProperties = {
  width: "100%",
  boxSizing: "border-box",
  padding: "12px 13px",
  border: "1px solid #cfe3ef",
  borderRadius: 11,
  background: "#ffffff",
  color: "#153f5d",
  fontSize: 14,
  outline: "none",
};

const textareaStyle: CSSProperties = {
  width: "100%",
  boxSizing: "border-box",
  padding: "12px 13px",
  border: "1px solid #cfe3ef",
  borderRadius: 11,
  background: "#ffffff",
  color: "#153f5d",
  fontSize: 14,
  lineHeight: 1.6,
  resize: "vertical",
};