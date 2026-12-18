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
        padding: "26px 24px",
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
      title: "Unchecked smart contract risk.",
      desc: "A single overlooked reentrancy, access-control, or logic flaw can drain a protocol in seconds.",
    },
    {
      number: "02",
      title: "Manual workflows slowing teams down.",
      desc: "Repetitive engineering, ops, and research tasks burn hours that AI tools and automations should handle.",
    },
    {
      number: "03",
      title: "Fragile software under real load.",
      desc: "Hacked prototypes break in production. Systems need clean architecture, tests, and observability from day one.",
    },
  ];

  return (
    <section
      style={{
        background: "var(--surface-raised)",
        padding: "60px clamp(20px, 4vw, 48px)",
      }}
    >
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <div ref={headingRef} style={{ textAlign: "center", marginBottom: "36px" }}>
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
            Where Protocols &amp; Engineering Teams Lose Edge.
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
            Security gaps, manual bottlenecks, and brittle code cost more than time — they cost trust and momentum.
          </motion.p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "18px",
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
