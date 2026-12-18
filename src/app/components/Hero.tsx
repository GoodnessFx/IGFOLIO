import { motion } from "motion/react";
import { springDefault, springPress, triggerHapticTick } from "../lib/motion";

const fadeItem = {
  hidden: { opacity: 0, y: 12 },
  show: (d: number) => ({
    opacity: 1,
    y: 0,
    transition: { ...springDefault, delay: d },
  }),
};

function BrowserMockup() {
  return (
    <div
      className="spa-float"
      style={{
        borderRadius: "var(--radius-card)",
        overflow: "hidden",
        boxShadow: "var(--shadow-lg)",
        border: "1px solid var(--hairline)",
        background: "var(--surface)",
        userSelect: "none",
      }}
    >
      {/* Light Apple Safari-style Chrome bar */}
      <div
        style={{
          background: "var(--surface-raised)",
          borderBottom: "1px solid var(--hairline)",
          padding: "12px 16px",
          display: "flex",
          alignItems: "center",
          gap: "12px",
        }}
      >
        <div style={{ display: "flex", gap: "6px", flexShrink: 0 }}>
          <div style={{ width: 11, height: 11, borderRadius: "50%", background: "#FF5F57" }} />
          <div style={{ width: 11, height: 11, borderRadius: "50%", background: "#FEBC2E" }} />
          <div style={{ width: 11, height: 11, borderRadius: "50%", background: "#28C840" }} />
        </div>
        <div
          style={{
            flex: 1,
            background: "var(--surface)",
            border: "1px solid var(--hairline)",
            borderRadius: "var(--radius-pill)",
            padding: "4px 12px",
            fontFamily: "var(--font-mono)",
            fontSize: "10px",
            color: "var(--text-tertiary)",
            letterSpacing: "0.02em",
            textAlign: "center",
          }}
        >
          gate-pass-sric.vercel.app
        </div>
      </div>

      {/* Viewport */}
      <div
        style={{
          background: "linear-gradient(160deg, #FFFFFF 0%, #FAF7F2 55%, #F2EAE0 100%)",
          fontFamily: "var(--font-sans)",
        }}
      >
        {/* Fake nav */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "12px 22px",
            borderBottom: "1px solid var(--hairline)",
            background: "rgba(255,255,255,0.82)",
          }}
        >
          <span
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "13px",
              fontStyle: "italic",
              color: "var(--text-primary)",
              letterSpacing: "0.02em",
            }}
          >
            GoodnessFx
          </span>
          <div style={{ display: "flex", gap: "14px" }}>
            {["Audits", "AI Tools", "Systems", "Contact"].map(l => (
              <span
                key={l}
                style={{
                  fontSize: "8px",
                  color: "var(--text-tertiary)",
                  textTransform: "uppercase",
                  letterSpacing: "0.07em",
                }}
              >
                {l}
              </span>
            ))}
          </div>
          <span
            style={{
              background: "var(--accent)",
              color: "#fff",
              borderRadius: "var(--radius-pill)",
              padding: "4px 10px",
              fontSize: "8px",
              fontWeight: 600,
              letterSpacing: "0.04em",
            }}
          >
            Launch App
          </span>
        </div>

        {/* Hero content */}
        <div style={{ padding: "28px 22px 16px", textAlign: "center" }}>
          <div
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "7.5px",
              color: "var(--accent-ink)",
              letterSpacing: "0.16em",
              textTransform: "uppercase",
              marginBottom: "10px",
            }}
          >
            Security · Software · AI Automation
          </div>
          <div
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "26px",
              color: "var(--text-primary)",
              lineHeight: 1.15,
              fontWeight: 400,
              marginBottom: "8px",
              letterSpacing: "-0.01em",
            }}
          >
            Audited &amp; Built to Last
          </div>
          <div
            style={{
              fontSize: "9px",
              color: "var(--text-secondary)",
              lineHeight: 1.6,
              maxWidth: "240px",
              margin: "0 auto 18px",
            }}
          >
            Smart contract audits, websites, mobile apps, and AI automations
          </div>
          <span
            style={{
              background: "var(--accent)",
              color: "#fff",
              borderRadius: "var(--radius-pill)",
              padding: "9px 20px",
              fontSize: "9px",
              fontWeight: 600,
              letterSpacing: "0.04em",
              display: "inline-block",
            }}
          >
            Explore Selected Work →
          </span>
        </div>

        {/* Stats strip */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "24px",
            padding: "12px 22px",
            borderTop: "1px solid var(--hairline)",
            borderBottom: "1px solid var(--hairline)",
            background: "rgba(255,255,255,0.65)",
          }}
        >
          {[["22+", "Shipped"], ["12k+", "On-Chain"], ["95+", "Lighthouse"]].map(([val, lbl]) => (
            <div key={lbl} style={{ textAlign: "center" }}>
              <div
                className="tabular-nums"
                style={{ fontFamily: "var(--font-display)", fontSize: "14px", fontWeight: 600, color: "var(--text-primary)" }}
              >
                {val}
              </div>
              <div style={{ fontSize: "7px", color: "var(--text-tertiary)", textTransform: "uppercase", letterSpacing: "0.06em" }}>{lbl}</div>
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
            { name: "Audits", desc: "Solidity & Invariants", sym: "◈" },
            { name: "Web & Mobile", desc: "Sites & Mobile Apps", sym: "◆" },
            { name: "AI Tools", desc: "Agents & Automations", sym: "✦" },
          ].map(s => (
            <div
              key={s.name}
              style={{
                background: "var(--surface)",
                borderRadius: "14px",
                padding: "12px 10px",
                boxShadow: "var(--shadow-sm)",
                border: "1px solid var(--hairline)",
                textAlign: "center",
              }}
            >
              <div style={{ color: "var(--accent-ink)", fontSize: "14px", marginBottom: "5px" }}>{s.sym}</div>
              <div
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "11px",
                  fontWeight: 600,
                  color: "var(--text-primary)",
                  marginBottom: "2px",
                }}
              >
                {s.name}
              </div>
              <div style={{ fontSize: "7.5px", color: "var(--text-tertiary)" }}>{s.desc}</div>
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
        paddingTop: "80px",
        paddingBottom: "40px",
        display: "flex",
        alignItems: "center",
      }}
    >
      <div
        className="spa-hero-grid"
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
          padding: "24px clamp(20px, 4vw, 48px)",
          width: "100%",
        }}
      >
        {/* Left column */}
        <div>
          <motion.div
            custom={0.05}
            variants={fadeItem}
            initial="hidden"
            animate="show"
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "11px",
              color: "var(--accent-ink)",
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              marginBottom: "20px",
            }}
          >
            Blockchain Auditor &amp; Software Engineer
          </motion.div>

          <motion.h1
            custom={0.12}
            variants={fadeItem}
            initial="hidden"
            animate="show"
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(42px, 6vw, 68px)",
              color: "var(--text-primary)",
              lineHeight: 1.06,
              fontWeight: 400,
              marginBottom: "20px",
              letterSpacing: "-0.02em",
            }}
          >
            Securing Protocols. Building Websites, Mobile Apps &amp; AI Tools.
          </motion.h1>

          <motion.p
            custom={0.18}
            variants={fadeItem}
            initial="hidden"
            animate="show"
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: "17px",
              color: "var(--text-secondary)",
              lineHeight: 1.7,
              maxWidth: "480px",
              marginBottom: "32px",
            }}
          >
            I'm a Blockchain Auditor and Software Engineer. I audit smart contracts for security vulnerabilities, build fast websites and mobile apps, and create AI tools and automations that save teams hundreds of hours.
          </motion.p>

          <motion.div
            custom={0.24}
            variants={fadeItem}
            initial="hidden"
            animate="show"
            style={{ display: "flex", gap: "12px", flexWrap: "wrap", marginBottom: "28px" }}
          >
            <motion.button
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.97 }}
              transition={springPress}
              onClick={() => {
                triggerHapticTick();
                document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
              }}
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: "15px",
                fontWeight: 500,
                background: "var(--accent)",
                color: "#FFFFFF",
                border: "none",
                borderRadius: "var(--radius-control)",
                padding: "0 28px",
                minHeight: "48px",
                cursor: "pointer",
                boxShadow: "var(--shadow-sm)",
              }}
            >
              Start a Project →
            </motion.button>
            <motion.button
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.97 }}
              transition={springPress}
              onClick={() => {
                triggerHapticTick();
                document.getElementById("work")?.scrollIntoView({ behavior: "smooth" });
              }}
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: "15px",
                fontWeight: 500,
                background: "var(--surface)",
                color: "var(--text-primary)",
                border: "1px solid var(--hairline-strong)",
                borderRadius: "var(--radius-control)",
                padding: "0 28px",
                minHeight: "48px",
                cursor: "pointer",
                boxShadow: "var(--shadow-sm)",
              }}
            >
              See My Work
            </motion.button>
          </motion.div>

          <motion.div
            custom={0.3}
            variants={fadeItem}
            initial="hidden"
            animate="show"
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: "13px",
              color: "var(--text-tertiary)",
              display: "flex",
              flexWrap: "wrap",
              gap: "8px 0",
              alignItems: "center",
            }}
          >
            {[
              "✓ Smart contract security audits",
              "✓ Websites, mobile apps & AI tools",
              "✓ Custom workflow automations",
            ].map((item, i) => (
              <span key={i} style={{ display: "flex", alignItems: "center" }}>
                {i > 0 && (
                  <span style={{ color: "var(--accent-ink)", margin: "0 10px", fontSize: "8px" }}>●</span>
                )}
                {item}
              </span>
            ))}
          </motion.div>
        </div>

        {/* Right column — Browser Mockup */}
        <motion.div
          custom={0.2}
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
