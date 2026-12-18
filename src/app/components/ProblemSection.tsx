import { useRef } from "react";
import { motion, useInView } from "motion/react";
import { cardRevealVariants, springDefault } from "../lib/motion";

function ProblemCard({ number, title, desc, index }: { number: string; title: string; desc: string; index: number }) {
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
        padding: "36px 32px",
        boxShadow: "var(--shadow-sm)",
      }}
    >
      <div
        className="tabular-nums"
        style={{
          fontFamily: "var(--font-display)",
          fontSize: "52px",
          color: "var(--accent)",
          opacity: 0.3,
          lineHeight: 1,
          marginBottom: "16px",
          fontWeight: 600,
        }}
      >
        {number}
      </div>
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
          lineHeight: 1.7,
          margin: 0,
        }}
      >
        {desc}
      </p>
    </motion.div>
  );
}

export function ProblemSection() {
  const headingRef = useRef<HTMLDivElement>(null);
  const inView = useInView(headingRef, { once: true, margin: "-60px" });

  const problems = [
    {
      number: "01",
      title: "Slow, fragile MVPs.",
      desc: "60% of users bounce when a product feels sluggish or broken. Speed and polish are non-negotiable.",
    },
    {
      number: "02",
      title: "Disconnected AI & Web3 flows.",
      desc: "Great models and smart contracts fail when the interface creates friction instead of clarity.",
    },
    {
      number: "03",
      title: "Built to demo, not to scale.",
      desc: "Hacked prototypes break under real traffic. Production systems need clean architecture from day one.",
    },
  ];

  return (
    <section
      style={{
        background: "var(--surface-raised)",
        padding: "96px clamp(20px, 5vw, 60px)",
      }}
    >
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <div ref={headingRef} style={{ textAlign: "center", marginBottom: "56px" }}>
          <motion.h2
            custom={0}
            initial="hidden"
            animate={inView ? "show" : "hidden"}
            variants={cardRevealVariants}
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(32px, 4vw, 44px)",
              color: "var(--text-primary)",
              fontWeight: 400,
              lineHeight: 1.2,
              marginBottom: "16px",
              letterSpacing: "-0.01em",
            }}
          >
            Most Products Fail Between Idea and Production.
          </motion.h2>
          <motion.p
            custom={1}
            initial="hidden"
            animate={inView ? "show" : "hidden"}
            variants={cardRevealVariants}
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: "16px",
              color: "var(--text-secondary)",
              lineHeight: 1.7,
              maxWidth: "560px",
              margin: "0 auto",
            }}
          >
            It's not the vision. It's the execution gap — slow interfaces, brittle architecture, and flows that lose users before they convert.
          </motion.p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "24px",
          }}
        >
          {problems.map((p, i) => (
            <ProblemCard key={p.number} {...p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
