import { useRef } from "react";
import { motion, useInView } from "motion/react";
import { cardRevealVariants, springDefault, springPress, triggerHapticTick } from "../lib/motion";

interface ServiceCardProps {
  indexLabel: string;
  category: string;
  title: string;
  description: string;
  tags: string[];
  index: number;
}

function ServiceCard({ indexLabel, category, title, description, tags, index }: ServiceCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      custom={index}
      initial="hidden"
      animate={inView ? "show" : "hidden"}
      variants={cardRevealVariants}
      whileHover={{ y: -4 }}
      transition={springDefault}
      style={{
        background: "var(--surface)",
        border: "1px solid var(--hairline)",
        borderRadius: "var(--radius-card)",
        padding: "26px 24px",
        boxShadow: "var(--shadow-sm)",
        display: "flex",
        flexDirection: "column",
        gap: "16px",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          paddingBottom: "12px",
          borderBottom: "1px solid var(--hairline)",
        }}
      >
        <span
          className="tabular-nums"
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "28px",
            fontWeight: 600,
            color: "var(--accent-ink)",
            lineHeight: 1,
          }}
        >
          {indexLabel}
        </span>
        <span
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "10px",
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            color: "var(--text-tertiary)",
          }}
        >
          {category}
        </span>
      </div>

      <div>
        <h3
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "24px",
            color: "var(--text-primary)",
            fontWeight: 400,
            marginBottom: "10px",
            lineHeight: 1.3,
          }}
        >
          {title}
        </h3>
        <p
          style={{
            fontFamily: "var(--font-sans)",
            fontSize: "14px",
            color: "var(--text-secondary)",
            lineHeight: 1.75,
            margin: 0,
          }}
        >
          {description}
        </p>
      </div>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
        {tags.map(t => (
          <span
            key={t}
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "11px",
              color: "var(--text-secondary)",
              background: "var(--surface-raised)",
              borderRadius: "var(--radius-pill)",
              padding: "4px 12px",
              letterSpacing: "0.02em",
            }}
          >
            {t}
          </span>
        ))}
      </div>

      <div style={{ marginTop: "auto", paddingTop: "4px" }}>
        <motion.button
          whileTap={{ scale: 0.97 }}
          transition={springPress}
          onClick={() => {
            triggerHapticTick();
            document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
          }}
          style={{
            fontFamily: "var(--font-sans)",
            fontSize: "13px",
            fontWeight: 500,
            color: "var(--accent-ink)",
            background: "var(--accent-soft)",
            border: "1px solid var(--accent-border)",
            borderRadius: "var(--radius-control)",
            padding: "0 20px",
            minHeight: "44px",
            cursor: "pointer",
          }}
        >
          Get a Quote →
        </motion.button>
      </div>
    </motion.div>
  );
}

export function Services() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  const services = [
    {
      indexLabel: "01",
      category: "Security",
      title: "Blockchain & Smart Contract Audits",
      description:
        "Deep manual line-by-line review, invariant and fuzz testing, and actionable remediation reports to secure Solidity protocols before mainnet.",
      tags: ["Solidity", "Foundry Fuzzing", "Threat Modeling", "Audit Reports"],
    },
    {
      indexLabel: "02",
      category: "Web & Mobile",
      title: "Websites & Mobile Apps",
      description:
        "High-converting websites, cross-platform mobile apps, and Web3 frontends engineered with React, Next.js, and React Native for speed and reliability.",
      tags: ["Websites", "Mobile Apps", "React / Next.js", "TypeScript"],
    },
    {
      indexLabel: "03",
      category: "AI Automation",
      title: "AI Tools & Workflow Automations",
      description:
        "Custom AI agents, internal developer tools, and automated pipelines using Claude, OpenAI, and Playwright to eliminate manual bottlenecks.",
      tags: ["Claude API", "AI Agents", "Playwright", "Node.js"],
    },
  ];

  return (
    <section
      id="services"
      style={{
        background: "var(--bg)",
        padding: "60px clamp(20px, 4vw, 48px)",
      }}
    >
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <div ref={ref} style={{ marginBottom: "36px" }}>
          <motion.div
            custom={0}
            initial="hidden"
            animate={inView ? "show" : "hidden"}
            variants={cardRevealVariants}
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "11px",
              color: "var(--accent-ink)",
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              marginBottom: "12px",
            }}
          >
            What I Build for You
          </motion.div>
          <motion.h2
            custom={1}
            initial="hidden"
            animate={inView ? "show" : "hidden"}
            variants={cardRevealVariants}
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(32px, 4vw, 44px)",
              color: "var(--text-primary)",
              fontWeight: 400,
              lineHeight: 1.2,
              letterSpacing: "-0.01em",
            }}
          >
            Audits, Websites, Mobile Apps &amp; AI Automation
          </motion.h2>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "18px",
          }}
        >
          {services.map((s, i) => (
            <ServiceCard key={s.title} {...s} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
