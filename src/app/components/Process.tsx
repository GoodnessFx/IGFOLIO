import { useRef } from "react";
import { motion, useInView } from "motion/react";
import { cardRevealVariants, springPress, triggerHapticTick } from "../lib/motion";

interface Step {
  number: string;
  title: string;
  description: string;
}

function StepCard({ step, index, isLast }: { step: Step; index: number; isLast: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      custom={index}
      initial="hidden"
      animate={inView ? "show" : "hidden"}
      variants={cardRevealVariants}
      style={{
        textAlign: "center",
        padding: "0 16px",
        position: "relative",
      }}
    >
      {!isLast && (
        <div
          className="hidden md:block"
          style={{
            position: "absolute",
            top: "24px",
            right: "-8%",
            width: "16%",
            height: "1px",
            background: "var(--hairline-strong)",
            zIndex: 0,
          }}
        />
      )}

      <div
        className="tabular-nums"
        style={{
          width: "48px",
          height: "48px",
          borderRadius: "var(--radius-pill)",
          border: "1.5px solid var(--accent-border)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          margin: "0 auto 20px",
          fontFamily: "var(--font-display)",
          fontSize: "17px",
          fontWeight: 600,
          color: "var(--accent-ink)",
          background: "var(--surface)",
          boxShadow: "var(--shadow-sm)",
          position: "relative",
          zIndex: 1,
        }}
      >
        {step.number}
      </div>

      <h3
        style={{
          fontFamily: "var(--font-display)",
          fontSize: "21px",
          color: "var(--text-primary)",
          fontWeight: 400,
          marginBottom: "10px",
          lineHeight: 1.3,
        }}
      >
        {step.title}
      </h3>
      <p
        style={{
          fontFamily: "var(--font-sans)",
          fontSize: "14px",
          color: "var(--text-secondary)",
          lineHeight: 1.7,
          margin: 0,
        }}
      >
        {step.description}
      </p>
    </motion.div>
  );
}

export function Process() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  const steps: Step[] = [
    {
      number: "01",
      title: "Discovery & Scope",
      description:
        "We align on your product goals, technical constraints, and timeline. No fluff. Just clarity.",
    },
    {
      number: "02",
      title: "Architecture & UI",
      description:
        "I design the system architecture, data models, and crisp interface before writing production code.",
    },
    {
      number: "03",
      title: "Build & Iterate",
      description:
        "Rapid, clean implementation with live staging previews so you can test every flow early.",
    },
    {
      number: "04",
      title: "Launch & Scale",
      description:
        "We ship to production with monitoring, performance tuning, and post-launch support.",
    },
  ];

  return (
    <section
      style={{
        background: "var(--surface)",
        padding: "96px clamp(20px, 5vw, 60px)",
        borderTop: "1px solid var(--hairline)",
      }}
    >
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <div ref={ref} style={{ textAlign: "center", marginBottom: "64px" }}>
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
            How It Works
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
            From Idea to Production Shipped
          </motion.h2>
        </div>

        <div className="spa-process-grid">
          {steps.map((step, i) => (
            <StepCard key={step.number} step={step} index={i} isLast={i === steps.length - 1} />
          ))}
        </div>

        <div style={{ textAlign: "center" }}>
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
              padding: "0 32px",
              minHeight: "48px",
              cursor: "pointer",
              boxShadow: "var(--shadow-sm)",
            }}
          >
            Start a Conversation →
          </motion.button>
        </div>
      </div>
    </section>
  );
}
