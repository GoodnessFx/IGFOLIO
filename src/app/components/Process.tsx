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
      title: "Free Strategy Call",
      description:
        "We talk about your clinic, your patients, and what's not working. No pitch. Just clarity.",
    },
    {
      number: "02",
      title: "Research & Design",
      description:
        "I study your market, your competitors, and your ideal patient — then design a site around them.",
    },
    {
      number: "03",
      title: "Build & Review",
      description:
        "Full build, typically 7–14 days. You see it before it goes live. Revisions included.",
    },
    {
      number: "04",
      title: "Launch & You Get Bookings",
      description:
        "We go live. I monitor the first 30 days. You focus on your patients.",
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
            From Discovery to a Site That Books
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
            Start With a Free Call →
          </motion.button>
        </div>
      </div>
    </section>
  );
}
