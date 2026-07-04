import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaUserTie } from "react-icons/fa";

const Navbar = () => {
  const [navOpen, setNavOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  const navItems = [
    { label: "Home", link: "home" },
    { label: "About", link: "about" },
    { label: "Problem", link: "problem" },
    { label: "Solution", link: "solution" },
    { label: "Technology", link: "technology" },
    { label: "Team", link: "team" },
    { label: "SDG", link: "sdg" },
    { label: "Contact", link: "contact" },
    { label: "SuperAdmin", link: "superadmin", icon: <FaUserTie /> },
  ];

  useEffect(() => {
    const checkScreen = () => {
      setIsMobile(window.innerWidth < 1024);
    };

    checkScreen();
    window.addEventListener("resize", checkScreen);
    return () => window.removeEventListener("resize", checkScreen);
  }, []);

  const handleScroll = (id) => {
    if (id === "superadmin") {
      window.open("/auth/slogin", "_blank");
      setNavOpen(false);
      return;
    }

    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
      setNavOpen(false);
    }
  };

  return (
    <header>
      {/* NAVBAR */}
      <div
        style={{
          position: "fixed",
          top: "14px",
          left: "50%",
          transform: "translateX(-50%)",
          width: "calc(100% - 20px)",
          maxWidth: "1350px",
          zIndex: 1000,
          padding: "12px 18px",
          borderRadius: "18px",
          background:
            "linear-gradient(135deg, rgba(15,23,42,0.95), rgba(17,24,39,0.88))",
          border: "1px solid rgba(45,226,192,0.20)",
          boxShadow:
            "0 10px 35px rgba(0,0,0,0.35), 0 0 18px rgba(45,226,192,0.10)",
          backdropFilter: "blur(14px)",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        {/* LOGO */}
        <div
          onClick={() => handleScroll("home")}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            cursor: "pointer",
          }}
        >
          <img
            src="/logo.png"
            alt="logo"
            style={{
              width: "42px",
              height: "42px",
              objectFit: "contain",
              filter: "drop-shadow(0 0 6px #2DE2C0)",
            }}
          />
          <h2
            style={{
              color: "white",
              fontWeight: "800",
              fontSize: "clamp(18px,4vw,28px)",
            }}
          >
            CrimeFace
          </h2>
        </div>

        {/* DESKTOP */}
        {!isMobile && (
          <nav
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
            }}
          >
            {navItems.map(({ label, link, icon }) => (
              <button
                key={link}
                onClick={() => handleScroll(link)}
                style={{
                  padding: "10px 14px",
                  borderRadius: "999px",
                  border:
                    link === "superadmin"
                      ? "1px solid rgba(45,226,192,0.35)"
                      : "1px solid transparent",
                  background:
                    link === "superadmin"
                      ? "rgba(45,226,192,0.10)"
                      : "transparent",
                  color:
                    link === "superadmin"
                      ? "#2DE2C0"
                      : "rgba(255,255,255,0.88)",
                  fontSize: "13px",
                  fontWeight: "700",
                  textTransform: "uppercase",
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                  cursor: "pointer",
                }}
              >
                {icon && <span>{icon}</span>}
                {label}
              </button>
            ))}
          </nav>
        )}

        {/* MOBILE BUTTON */}
        {isMobile && (
          <button
            onClick={() => setNavOpen(!navOpen)}
            style={{
              width: "44px",
              height: "44px",
              borderRadius: "12px",
              border: "1px solid rgba(45,226,192,0.30)",
              background: "rgba(45,226,192,0.08)",
              color: "#2DE2C0",
              fontSize: "28px",
              cursor: "pointer",
            }}
          >
            {navOpen ? "×" : "☰"}
          </button>
        )}
      </div>

      {/* MOBILE DROPDOWN */}
      <AnimatePresence>
        {navOpen && isMobile && (
          <motion.div
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.25 }}
            style={{
              position: "fixed",
              top: "80px",

              /* ✅ FIXED PERFECT LEFT-RIGHT BALANCE */
              left: "10px",
              right: "10px",
              width: "auto",

              zIndex: 999,
              padding: "16px",
              borderRadius: "16px",
              background:
                "linear-gradient(135deg, rgba(15,23,42,0.98), rgba(17,24,39,0.96))",
              border: "1px solid rgba(45,226,192,0.25)",
              boxShadow: "0 15px 35px rgba(0,0,0,0.45)",

              display: "flex",
              flexDirection: "column",
              gap: "10px",
            }}
          >
            {navItems.map(({ label, link, icon }) => (
              <button
                key={link}
                onClick={() => handleScroll(link)}
                style={{
                  width: "100%",
                  padding: "14px",
                  borderRadius: "12px",
                  border: "1px solid rgba(255,255,255,0.05)",
                  background:
                    link === "superadmin"
                      ? "rgba(45,226,192,0.12)"
                      : "rgba(255,255,255,0.05)",
                  color:
                    link === "superadmin"
                      ? "#2DE2C0"
                      : "rgba(255,255,255,0.92)",
                  fontWeight: "700",
                  textAlign: "left",
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  cursor: "pointer",
                }}
              >
                {icon && <span>{icon}</span>}
                {label}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;