"use client";

import Link from "next/link";

export default function Home() {
  const services = [
    {
      icon: "🤖",
      title: "Local AI Model Setup",
      text: "Deploy private AI models, GPU environments, Ollama systems, and secure local intelligence platforms.",
    },
    {
      icon: "🎨",
      title: "ComfyUI AI Workflows",
      text: "Create advanced image generation pipelines, automation workflows, and custom AI production systems.",
    },
    {
      icon: "💻",
      title: "Custom Applications",
      text: "Build Next.js platforms, dashboards, SaaS products, and business applications from idea to launch.",
    },
    {
      icon: "💬",
      title: "AI Chatbots",
      text: "Create intelligent assistants connected to websites, documents, databases, and private knowledge.",
    },
    {
      icon: "🚀",
      title: "Deployment Systems",
      text: "Move projects from localhost to production using Docker, cloud servers, and automated pipelines.",
    },
    {
      icon: "💳",
      title: "Billing Platforms",
      text: "Subscription systems, payments, user accounts, and backend services for digital products.",
    },
  ];

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "radial-gradient(circle at top,#172554,#020617 45%)",
        color: "#fff",
        fontFamily:
          "Inter,system-ui,sans-serif",
      }}
    >

      {/* NAV */}

      <header
        style={{
          padding:"22px 40px",
          borderBottom:
            "1px solid rgba(255,255,255,.1)",
          backdropFilter:"blur(20px)",
        }}
      >

        <div
          style={{
            maxWidth:"1200px",
            margin:"auto",
            display:"flex",
            justifyContent:"space-between",
            alignItems:"center",
            flexWrap:"wrap",
            gap:"20px",
          }}
        >

          <Link
            href="/"
            style={{
              display:"flex",
              alignItems:"center",
              gap:"12px",
              color:"#fff",
              textDecoration:"none",
              fontSize:"22px",
              fontWeight:900,
            }}
          >

            <img
              src="/logo.png"
              alt="logo"
              style={{
                width:"42px",
                height:"42px",
              }}
            />

            SonicResume Group

          </Link>


          <nav
            style={{
              display:"flex",
              gap:"22px",
              flexWrap:"wrap",
            }}
          >

            {[
              ["Services","/services"],
              ["Catalog","/catalog"],
              ["About","/about"],
              ["Contact","/contact"],
            ].map(([name,url])=>(
              <Link
                key={name}
                href={url}
                style={{
                  color:"#cbd5e1",
                  textDecoration:"none",
                  fontWeight:600,
                }}
              >
                {name}
              </Link>
            ))}

          </nav>

        </div>

      </header>



      {/* HERO */}

      <main
        style={{
          maxWidth:"1200px",
          margin:"auto",
          padding:"80px 30px",
        }}
      >

        <section
          style={{
            display:"grid",
            gridTemplateColumns:
              "repeat(auto-fit,minmax(350px,1fr))",
            gap:"50px",
            alignItems:"center",
          }}
        >

          <div>

            <div
              style={{
                display:"inline-block",
                padding:"8px 16px",
                borderRadius:"999px",
                background:
                  "rgba(34,211,238,.15)",
                color:"#22d3ee",
                fontWeight:700,
              }}
            >
              AI SOFTWARE ENGINEERING STUDIO
            </div>


            <h1
              style={{
                fontSize:"58px",
                lineHeight:1.05,
                marginTop:"25px",
              }}
            >
              Build AI Systems.
              <br/>
              Launch Digital Products.
            </h1>


            <p
              style={{
                color:"#cbd5e1",
                fontSize:"20px",
                lineHeight:1.7,
                marginTop:"25px",
              }}
            >
              SonicResume Group builds private AI infrastructure,
              custom applications, automation systems, chatbots,
              and production-ready software platforms.
            </p>


            <div
              style={{
                display:"flex",
                gap:"15px",
                marginTop:"35px",
              }}
            >

              <Link
                href="/contact"
                style={{
                  background:
                    "linear-gradient(90deg,#06b6d4,#7c3aed)",
                  color:"#fff",
                  padding:"16px 30px",
                  borderRadius:"12px",
                  textDecoration:"none",
                  fontWeight:800,
                }}
              >
                Start Project
              </Link>


              <Link
                href="/services"
                style={{
                  border:
                    "1px solid #334155",
                  padding:"16px 30px",
                  borderRadius:"12px",
                  color:"#fff",
                  textDecoration:"none",
                  fontWeight:700,
                }}
              >
                Services
              </Link>

            </div>

          </div>



          <div
            style={{
              position:"relative",
            }}
          >

            <img
              src="/og.png"
              alt="AI platform"
              style={{
                width:"100%",
                borderRadius:"30px",
                boxShadow:
                  "0 40px 100px rgba(0,0,0,.6)",
              }}
            />


          </div>


        </section>



        {/* SERVICES */}

        <section
          style={{
            marginTop:"120px",
          }}
        >

          <h2
            style={{
              textAlign:"center",
              fontSize:"42px",
            }}
          >
            What We Build
          </h2>


          <div
            style={{
              display:"grid",
              gridTemplateColumns:
              "repeat(auto-fit,minmax(300px,1fr))",
              gap:"25px",
              marginTop:"50px",
            }}
          >

          {services.map((item)=>(

            <div
              key={item.title}
              style={{
                background:
                  "rgba(15,23,42,.7)",
                border:
                  "1px solid rgba(148,163,184,.2)",
                borderRadius:"24px",
                padding:"30px",
                backdropFilter:"blur(20px)",
                transition:"transform .3s",
              }}
            >

              <div
                style={{
                  fontSize:"38px",
                }}
              >
                {item.icon}
              </div>

              <h3
                style={{
                  fontSize:"24px",
                }}
              >
                {item.title}
              </h3>

              <p
                style={{
                  color:"#94a3b8",
                  lineHeight:1.7,
                }}
              >
                {item.text}
              </p>

            </div>

          ))}

          </div>

        </section>



        {/* PROCESS */}

        <section
          style={{
            marginTop:"120px",
            textAlign:"center",
          }}
        >

          <h2
            style={{
              fontSize:"40px",
            }}
          >
            From Idea To Production
          </h2>

          <p
            style={{
              color:"#94a3b8",
              fontSize:"18px",
            }}
          >
            Design → Build → Deploy → Scale
          </p>

        </section>


      </main>



      {/* FOOTER */}

      <footer
        style={{
          borderTop:
          "1px solid rgba(255,255,255,.1)",
          padding:"35px 30px",
          color:"#94a3b8",
        }}
      >

        <div
          style={{
            maxWidth:"1200px",
            margin:"auto",
            display:"flex",
            justifyContent:"space-between",
            flexWrap:"wrap",
          }}
        >

          <div>
            © {new Date().getFullYear()}
            {" "}
            <strong>
              SonicResume Group
            </strong>
          </div>


          <div>
            AI Systems • Apps • Automation • Deployment
          </div>

        </div>

      </footer>


    </div>
  );
}
