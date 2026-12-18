import { useRef } from "react";
import { motion, useInView } from "motion/react";

const reveal = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.25, 0.1, 0.25, 1] } },
};

interface Step {
  number: string;
  title: string;
  description: string;
}

function StepCard({ step, delay, isLast }: { step: Step; delay: number; isLast: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={inView ? "show" : "hidden"}
      variants={reveal}
      transition={{ delay }}
      style={{
        textAlign: "center",
        padding: "0 16px",
        position: "relative",
      }}
    >
      {/* Connector line — right side on desktop */}
      {!isLast && (
        <div
          className="hidden md:block"
          style={{
            position: "absolute",
            top: "23px",
            right: "-8%",
            width: "16%",
            height: "1px",
            background: "linear-gradient(to right, #B8935A40, #B8935A80, #B8935A40)",
            zIndex: 0,
          }}
        />
      )}

      <div
        style={{
          width: "48px",
          height: "48px",
          borderRadius: "50%",
          border: "2px solid #B8935A",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          margin: "0 auto 20px",
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: "16px",
          color: "#B8935A",
          background: "#FAFAF8",
          position: "relative",
          zIndex: 1,
        }}
      >
        {step.number}
      </div>

      <h3
        style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: "20px",
          color: "#141414",
          fontWeight: 400,
          marginBottom: "10px",
          lineHeight: 1.3,
        }}
      >
        {step.title}
      </h3>
      <p
        style={{
          fontFamily: "'DM Sans', sans-serif",
          fontSize: "14px",
          color: "#717171",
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
        background: "#FFFFFF",
        padding: "100px clamp(20px, 5vw, 60px)",
        borderTop: "1px solid #E5E1DA",
      }}
    >
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <div ref={ref} style={{ textAlign: "center", marginBottom: "64px" }}>
          <motion.div
            initial="hidden"
            animate={inView ? "show" : "hidden"}
            variants={reveal}
            style={{
              fontFamily: "'DM Mono', monospace",
              fontSize: "11px",
              color: "#B8935A",
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              marginBottom: "12px",
            }}
          >
            How It Works
          </motion.div>
          <motion.h2
            initial="hidden"
            animate={inView ? "show" : "hidden"}
            variants={reveal}
            transition={{ delay: 0.08 }}
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "clamp(32px, 4vw, 44px)",
              color: "#141414",
              fontWeight: 400,
              lineHeight: 1.2,
              letterSpacing: "-0.01em",
            }}
          >
            From Discovery to a Site That Books
          </motion.h2>
        </div>

        <div
          className="spa-process-grid"
        >
          {steps.map((step, i) => (
            <StepCard key={step.number} step={step} delay={i * 0.1} isLast={i === steps.length - 1} />
          ))}
        </div>

        <div style={{ textAlign: "center" }}>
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
              padding: "14px 32px",
              cursor: "pointer",
              transition: "opacity 0.2s",
            }}
            onMouseEnter={e => (e.currentTarget.style.opacity = "0.87")}
            onMouseLeave={e => (e.currentTarget.style.opacity = "1")}
          >
            Start With a Free Call →
          </button>
        </div>
      </div>
    </section>
  );
}
