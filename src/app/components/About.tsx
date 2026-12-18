import { useRef } from "react";
import { motion, useInView } from "motion/react";
import { Github, Linkedin, Mail } from "lucide-react";
import { XIcon } from "./XIcon";
import { cardRevealVariants, springPress, triggerHapticTick } from "../lib/motion";

export function About() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  const socials = [
    {
      label: "GitHub",
      icon: <Github size={14} />,
      href: "https://github.com/GoodnessFx",
    },
    {
      label: "LinkedIn",
      icon: <Linkedin size={14} />,
      href: "https://linkedin.com/in/goodnessiyamah",
    },
    {
      label: "X",
      icon: <XIcon size={13} />,
      href: "https://x.com/IGoodnessIyamah",
    },
    {
      label: "Email",
      icon: <Mail size={14} />,
      href: "mailto:goodnessiyamah1@gmail.com",
    },
  ];

  return (
    <section
      id="about"
      style={{
        background: "var(--surface-raised)",
        padding: "60px clamp(20px, 4vw, 48px)",
      }}
    >
      <div
        ref={ref}
        className="spa-about-grid"
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
        }}
      >
        {/* Photo column */}
        <motion.div
          custom={0}
          initial="hidden"
          animate={inView ? "show" : "hidden"}
          variants={cardRevealVariants}
          style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "24px" }}
        >
          <div
            style={{
              width: "280px",
              height: "280px",
              borderRadius: "var(--radius-pill)",
              overflow: "hidden",
              border: "3px solid var(--surface)",
              boxShadow: "var(--shadow-md)",
              background: "var(--surface)",
            }}
          >
            <img
              src="https://avatars.githubusercontent.com/u/111782624?v=4"
              alt="Goodness Iyamah"
              loading="lazy"
              width={280}
              height={280}
              style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
            />
          </div>

          {/* Social links */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", justifyContent: "center" }}>
            {socials.map(s => (
              <motion.a
                key={s.label}
                whileTap={{ scale: 0.97 }}
                transition={springPress}
                onClick={() => triggerHapticTick()}
                href={s.href}
                target={s.href.startsWith("mailto") ? undefined : "_blank"}
                rel="noopener noreferrer"
                style={{
                  fontFamily: "var(--font-sans)",
                  fontSize: "12px",
                  fontWeight: 500,
                  color: "var(--text-secondary)",
                  background: "var(--surface)",
                  border: "1px solid var(--hairline)",
                  borderRadius: "var(--radius-pill)",
                  padding: "0 14px",
                  minHeight: "44px",
                  textDecoration: "none",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "6px",
                  boxShadow: "var(--shadow-sm)",
                }}
              >
                {s.icon} {s.label} ↗
              </motion.a>
            ))}
          </div>
        </motion.div>

        {/* Copy column */}
        <div>
          <motion.div
            custom={1}
            initial="hidden"
            animate={inView ? "show" : "hidden"}
            variants={cardRevealVariants}
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "11px",
              color: "var(--accent-ink)",
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              marginBottom: "20px",
            }}
          >
            Who I Am
          </motion.div>

          <motion.p
            custom={2}
            initial="hidden"
            animate={inView ? "show" : "hidden"}
            variants={cardRevealVariants}
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(20px, 2.5vw, 24px)",
              color: "var(--text-primary)",
              lineHeight: 1.75,
              marginBottom: "20px",
              fontWeight: 400,
            }}
          >
            "I'm Goodness, a Blockchain Auditor and Software Engineer who builds websites, mobile apps, AI tools, and automations."
          </motion.p>

          <motion.div
            custom={3}
            initial="hidden"
            animate={inView ? "show" : "hidden"}
            variants={cardRevealVariants}
          >
            <p
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: "15px",
                color: "var(--text-secondary)",
                lineHeight: 1.85,
                marginBottom: "16px",
              }}
            >
              I audit smart contracts and decentralized protocols to catch critical vulnerabilities early, and I build fast websites, mobile apps, and AI-powered tools and automations that turn complex workflows into reliable products.
            </p>
            <p
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: "15px",
                color: "var(--text-secondary)",
                lineHeight: 1.85,
                marginBottom: "16px",
              }}
            >
              Based in Nigeria and working with founders, security teams, and startups across the US, UAE, and Europe. I'm timezone-flexible, respond within hours, and own the work from start to finish.
            </p>
            <p
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: "15px",
                color: "var(--text-secondary)",
                lineHeight: 1.85,
                marginBottom: "32px",
              }}
            >
              Whether you need a protocol audited, a website or mobile app shipped, or an AI automation built, you get an engineer focused on security, speed, and scale.
            </p>
          </motion.div>

          <motion.div
            custom={4}
            initial="hidden"
            animate={inView ? "show" : "hidden"}
            variants={cardRevealVariants}
            style={{ display: "flex", flexDirection: "column", gap: "10px" }}
          >
            <div
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "11px",
                color: "var(--accent-ink)",
                letterSpacing: "0.06em",
              }}
            >
              AVAILABLE FOR:{" "}
              <span style={{ color: "var(--text-secondary)" }}>Contract · Full-time retainer · Custom builds</span>
            </div>
            <div
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "11px",
                color: "var(--accent-ink)",
                letterSpacing: "0.06em",
              }}
            >
              RESPONSE TIME:{" "}
              <span style={{ color: "var(--text-secondary)" }}>Under 12 hours</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
