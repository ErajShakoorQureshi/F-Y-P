import React from "react";
import { FaShieldAlt, FaBolt } from "react-icons/fa";

export default function Hero() {
  const handleLearnmore = () => {
    window.location.href = "/learn-more";
  };

  const handleTeamSelection = () => {
    const teamSection = document.getElementById("team");
    if (teamSection) {
      teamSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <style>{`
        /* Global Reset to fix margin issues */
        html, body {
          margin: 0 !important;
          padding: 0 !important;
          width: 100% !important;
          overflow-x: hidden !important;
          background: #101620 !important;
        }

        #root {
          width: 100%;
          margin: 0;
          padding: 0;
        }

        * {
          box-sizing: border-box;
        }

        /* Responsive Padding for different screens */
        @media (max-width: 768px) {
          #home {
            padding: 80px 20px 40px 20px !important;
          }
        }

        @media (max-width: 480px) {
          #home {
            padding: 70px 15px 30px 15px !important;
          }
        }
      `}</style>

      <section
        id="home"
        style={{
          width: "100%",
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #101620 0%, #1b2733 50%, #10332f 100%)",
          padding: "100px 40px 60px 40px", // Desktop side margins
          position: "relative"
        }}
      >
        <div
          className="hero-wrapper"
          style={{
            width: "100%",
            maxWidth: "1200px",
            margin: "0 auto",
            textAlign: "center",
          }}
        >
          {/* Logo Section */}
          <div
            data-aos="fade-down"
            style={{
              display: "flex",
              justifyContent: "center",
              marginBottom: "24px",
            }}
          >
            <div
              style={{
                width: "clamp(80px, 20vw, 120px)",
                height: "clamp(80px, 20vw, 120px)",
                borderRadius: "50%",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                background: "linear-gradient(135deg, rgba(45,226,192,0.15), rgba(30,40,50,0.9))",
                border: "1px solid rgba(45,226,192,0.25)",
                boxShadow: "0 0 30px rgba(45,226,192,0.25)",
              }}
            >
              <img
                src="/logo.png"
                alt="CrimeFace"
                style={{
                  width: "80%",
                  height: "80%",
                  objectFit: "contain",
                }}
              />
            </div>
          </div>

          {/* Heading */}
          <h1
            data-aos="fade-up"
            style={{
              color: "#2DE2C0",
              fontSize: "clamp(32px, 8vw, 70px)",
              fontWeight: "800",
              marginBottom: "16px",
              lineHeight: "1.2",
            }}
          >
            CrimeFace
          </h1>

          {/* Description */}
          <p
            data-aos="fade-up"
            data-aos-delay="100"
            style={{
              color: "#d1d5db",
              fontSize: "clamp(14px, 3.5vw, 20px)",
              lineHeight: "1.6",
              maxWidth: "800px",
              margin: "0 auto 40px",
              padding: "0 10px", // Text side spacing
            }}
          >
            Revolutionary AI-powered criminal identification system using
            advanced facial recognition and machine learning.
          </p>

          {/* Buttons Container */}
          <div
            data-aos="fade-up"
            data-aos-delay="200"
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              flexWrap: "wrap",
              gap: "15px",
              marginBottom: "60px",
              padding: "0 15px"
            }}
          >
            <button
              onClick={handleTeamSelection}
              style={{
                minWidth: "160px",
                flex: "0 1 auto",
                padding: "14px 28px",
                borderRadius: "10px",
                border: "none",
                cursor: "pointer",
                fontWeight: "700",
                fontSize: "16px",
                background: "#2DE2C0",
                color: "#0f1419",
                boxShadow: "0 4px 15px rgba(45,226,192,0.3)",
              }}
            >
              Team Section →
            </button>

            <button
              onClick={handleLearnmore}
              style={{
                minWidth: "160px",
                flex: "0 1 auto",
                padding: "14px 28px",
                borderRadius: "10px",
                cursor: "pointer",
                fontWeight: "700",
                fontSize: "16px",
                background: "transparent",
                color: "#2DE2C0",
                border: "2px solid #2DE2C0",
              }}
            >
              Learn More
            </button>
          </div>

          {/* Features Grid */}
          <div
            data-aos="fade-up"
            data-aos-delay="300"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
              gap: "30px",
              width: "100%",
              padding: "0 10px"
            }}
          >
            <FeatureCard
              icon={<FaShieldAlt style={{ color: "#2DE2C0", fontSize: "32px" }} />}
              title="Secure & Reliable"
              text="Advanced encryption and secure database management"
            />

            <FeatureCard
              icon={<FaBolt style={{ color: "#2DE2C0", fontSize: "32px" }} />}
              title="Lightning Fast"
              text="Real-time facial recognition and matching"
            />

            <FeatureCard
              icon={
                <div style={{ width: "40px", height: "40px" }}>
                   <img src="/logo.png" alt="AI" style={{ width: "100%", height: "100%", objectFit: "contain"}} />
                </div>
              }
              title="AI Powered"
              text="Cutting-edge machine learning algorithms"
            />
          </div>
        </div>
      </section>
    </>
  );
}

function FeatureCard({ icon, title, text }) {
  return (
    <div
      style={{
        padding: "25px 15px",
        textAlign: "center",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        background: "rgba(255, 255, 255, 0.03)",
        borderRadius: "15px",
        border: "1px solid rgba(45,226,192,0.1)",
      }}
    >
      <div
        style={{
          width: "65px",
          height: "65px",
          borderRadius: "50%",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          marginBottom: "18px",
          background: "rgba(45,226,192,0.08)",
          border: "2px solid #2DE2C0",
        }}
      >
        {icon}
      </div>

      <h3
        style={{
          color: "#ffffff",
          fontSize: "20px",
          fontWeight: "700",
          marginBottom: "10px",
        }}
      >
        {title}
      </h3>

      <p
        style={{
          color: "#9ca3af",
          fontSize: "14px",
          lineHeight: "1.6",
          margin: "0",
        }}
      >
        {text}
      </p>
    </div>
  );
}