import { motion } from "motion/react";

const fadeItem = {
  hidden: { opacity: 0, y: 20 },
  show: (d: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.25, 0.1, 0.25, 1], delay: d },
  }),
};

function BrowserMockup() {
  return (
    <div
      className="spa-float"
      style={{
        borderRadius: "14px",
        overflow: "hidden",
        boxShadow: "0 28px 80px rgba(0,0,0,0.15), 0 8px 24px rgba(0,0,0,0.1)",
        border: "1px solid rgba(255,255,255,0.08)",
        userSelect: "none",
      }}
    >
      {/* Chrome bar */}
      <div
        style={{
          background: "#252525",
          padding: "10px 14px",
          display: "flex",
          alignItems: "center",
          gap: "12px",
        }}
      >
        <div style={{ display: "flex", gap: "6px", flexShrink: 0 }}>
          <div style={{ width: 12, height: 12, borderRadius: "50%", background: "#FF5F57" }} />
          <div style={{ width: 12, height: 12, borderRadius: "50%", background: "#FEBC2E" }} />
          <div style={{ width: 12, height: 12, borderRadius: "50%", background: "#28C840" }} />
        </div>
        <div
          style={{
            flex: 1,
            background: "#3A3A3A",
            borderRadius: "6px",
            padding: "4px 12px",
            fontFamily: "'DM Mono', monospace",
            fontSize: "10px",
            color: "#888",
            letterSpacing: "0.02em",
          }}
        >
          lumeskin.com
        </div>
      </div>

      {/* Viewport */}
      <div
        style={{
          background: "linear-gradient(160deg, #FDFAF6 0%, #F5EFE6 50%, #EDE2CE 100%)",
          fontFamily: "'DM Sans', sans-serif",
        }}
      >
        {/* Fake nav */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "12px 22px",
            borderBottom: "1px solid rgba(184,147,90,0.12)",
            background: "rgba(255,255,255,0.72)",
            backdropFilter: "blur(8px)",
          }}
        >
          <span
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "13px",
              fontStyle: "italic",
              color: "#141414",
              letterSpacing: "0.02em",
            }}
          >
            LumeSkin
          </span>
          <div style={{ display: "flex", gap: "14px" }}>
            {["Services", "About", "Results", "Book"].map(l => (
              <span
                key={l}
                style={{
                  fontSize: "8px",
                  color: "#888",
                  textTransform: "uppercase",
                  letterSpacing: "0.07em",
                }}
              >
                {l}
              </span>
            ))}
          </div>
          <button
            style={{
              background: "#B8935A",
              color: "#fff",
              border: "none",
              borderRadius: "4px",
              padding: "4px 10px",
              fontSize: "8px",
              fontWeight: 600,
              letterSpacing: "0.04em",
              cursor: "default",
            }}
          >
            Book Now
          </button>
        </div>

        {/* Hero content */}
        <div style={{ padding: "28px 22px 16px", textAlign: "center" }}>
          <div
            style={{
              fontFamily: "'DM Mono', monospace",
              fontSize: "7px",
              color: "#B8935A",
              letterSpacing: "0.16em",
              textTransform: "uppercase",
              marginBottom: "10px",
            }}
          >
            Luxury Aesthetic Clinic · New York
          </div>
          <div
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "28px",
              color: "#141414",
              lineHeight: 1.15,
              fontWeight: 400,
              marginBottom: "8px",
              letterSpacing: "-0.01em",
            }}
          >
            Reveal Your Best Skin
          </div>
          <div
            style={{
              fontSize: "9px",
              color: "#888",
              lineHeight: 1.6,
              marginBottom: "18px",
              maxWidth: "240px",
              margin: "0 auto 18px",
            }}
          >
            Advanced aesthetic treatments, personalized for you
          </div>
          <button
            style={{
              background: "#B8935A",
              color: "#fff",
              border: "none",
              borderRadius: "6px",
              padding: "9px 20px",
              fontSize: "9px",
              fontWeight: 600,
              letterSpacing: "0.04em",
              cursor: "default",
              display: "inline-block",
            }}
          >
            Book a Free Consultation →
          </button>
        </div>

        {/* Stats strip */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "24px",
            padding: "12px 22px",
            borderTop: "1px solid rgba(184,147,90,0.1)",
            borderBottom: "1px solid rgba(184,147,90,0.1)",
            background: "rgba(255,255,255,0.5)",
          }}
        >
          {[["500+", "Clients"], ["98%", "Satisfied"], ["10yr", "Experience"]].map(([val, lbl]) => (
            <div key={lbl} style={{ textAlign: "center" }}>
              <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "14px", fontWeight: 600, color: "#141414" }}>{val}</div>
              <div style={{ fontSize: "7px", color: "#888", textTransform: "uppercase", letterSpacing: "0.06em" }}>{lbl}</div>
            </div>
          ))}
        </div>

        {/* Service cards */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr 1fr",
            gap: "10px",
            padding: "16px 22px 22px",
          }}
        >
          {[
            { name: "Botox", desc: "Natural results", sym: "✦" },
            { name: "Fillers", desc: "Volume & lift", sym: "◆" },
            { name: "Laser", desc: "Clear & bright", sym: "◈" },
          ].map(s => (
            <div
              key={s.name}
              style={{
                background: "rgba(255,255,255,0.88)",
                borderRadius: "8px",
                padding: "12px 10px",
                boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
                border: "1px solid rgba(184,147,90,0.12)",
                textAlign: "center",
              }}
            >
              <div style={{ color: "#B8935A", fontSize: "14px", marginBottom: "5px" }}>{s.sym}</div>
              <div
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: "11px",
                  fontWeight: 600,
                  color: "#141414",
                  marginBottom: "2px",
                }}
              >
                {s.name}
              </div>
              <div style={{ fontSize: "7.5px", color: "#888" }}>{s.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section
      id="hero"
      style={{
        minHeight: "100vh",
        background: "var(--spa-bg)",
        paddingTop: "64px",
        display: "flex",
        alignItems: "center",
      }}
    >
      <div
        className="spa-hero-grid"
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
          padding: "60px clamp(20px, 5vw, 60px)",
          width: "100%",
        }}
      >
        {/* Left column */}
        <div>
          <motion.div
            custom={0.3}
            variants={fadeItem}
            initial="hidden"
            animate="show"
            style={{
              fontFamily: "'DM Mono', monospace",
              fontSize: "11px",
              color: "#B8935A",
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              marginBottom: "20px",
            }}
          >
            Web Developer for Med Spas & Clinics
          </motion.div>

          <motion.h1
            custom={0.38}
            variants={fadeItem}
            initial="hidden"
            animate="show"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "clamp(42px, 6vw, 68px)",
              color: "#141414",
              lineHeight: 1.08,
              fontWeight: 400,
              marginBottom: "20px",
              letterSpacing: "-0.02em",
            }}
          >
            Your Next Patient Is Already Searching.
          </motion.h1>

          <motion.p
            custom={0.46}
            variants={fadeItem}
            initial="hidden"
            animate="show"
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: "17px",
              color: "#717171",
              lineHeight: 1.7,
              maxWidth: "480px",
              marginBottom: "36px",
            }}
          >
            I build websites that turn visitors into booked consultations — built specifically for aesthetic clinics, med spas, and wellness centers.
          </motion.p>

          <motion.div
            custom={0.54}
            variants={fadeItem}
            initial="hidden"
            animate="show"
            style={{ display: "flex", gap: "12px", flexWrap: "wrap", marginBottom: "28px" }}
          >
            <button
              onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: "15px",
                fontWeight: 500,
                background: "#B8935A",
                color: "#FFFFFF",
                border: "none",
                borderRadius: "8px",
                padding: "13px 28px",
                cursor: "pointer",
                transition: "opacity 0.2s",
              }}
              onMouseEnter={e => (e.currentTarget.style.opacity = "0.87")}
              onMouseLeave={e => (e.currentTarget.style.opacity = "1")}
            >
              Book a Free Call →
            </button>
            <button
              onClick={() => document.getElementById("work")?.scrollIntoView({ behavior: "smooth" })}
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: "15px",
                fontWeight: 500,
                background: "transparent",
                color: "#141414",
                border: "1.5px solid #141414",
                borderRadius: "8px",
                padding: "13px 28px",
                cursor: "pointer",
                transition: "border-color 0.2s, color 0.2s",
              }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = "#B8935A";
                e.currentTarget.style.color = "#B8935A";
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = "#141414";
                e.currentTarget.style.color = "#141414";
              }}
            >
              See My Work
            </button>
          </motion.div>

          <motion.div
            custom={0.62}
            variants={fadeItem}
            initial="hidden"
            animate="show"
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: "13px",
              color: "#717171",
              display: "flex",
              flexWrap: "wrap",
              gap: "0",
              alignItems: "center",
            }}
          >
            {[
              "✓ Clinics in US · UAE · Australia",
              "✓ 48hr turnaround on landing pages",
              "✓ Lighthouse 95+ on every build",
            ].map((item, i) => (
              <span key={i} style={{ display: "flex", alignItems: "center", gap: "0" }}>
                {i > 0 && (
                  <span style={{ color: "#B8935A", margin: "0 10px", fontSize: "8px" }}>●</span>
                )}
                {item}
              </span>
            ))}
          </motion.div>
        </div>

        {/* Right column — Browser Mockup */}
        <motion.div
          custom={0.4}
          variants={fadeItem}
          initial="hidden"
          animate="show"
          className="hidden md:block"
        >
          <BrowserMockup />
        </motion.div>
      </div>
    </section>
  );
}
