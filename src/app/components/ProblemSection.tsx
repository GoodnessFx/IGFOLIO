import { useRef } from "react";
import { motion, useInView } from "motion/react";

const reveal = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.25, 0.1, 0.25, 1] },
  },
};

function ProblemCard({ number, title, desc, delay }: { number: string; title: string; desc: string; delay: number; }) {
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
        background: "#FFFFFF",
        border: "1px solid #E5E1DA",
        borderRadius: "14px",
        padding: "36px 32px",
        boxShadow: "0 2px 24px rgba(0,0,0,0.07)",
        transition: "transform 0.2s ease, box-shadow 0.2s ease",
      }}
      onMouseEnter={e => {
        (e.currentTarget as HTMLDivElement).style.transform = "translateY(-6px)";
        (e.currentTarget as HTMLDivElement).style.boxShadow = "0 8px 32px rgba(0,0,0,0.11)";
      }}
      onMouseLeave={e => {
        (e.currentTarget as HTMLDivElement).style.transform = "translateY(0)";
        (e.currentTarget as HTMLDivElement).style.boxShadow = "0 2px 24px rgba(0,0,0,0.07)";
      }}
    >
      <div
        style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: "56px",
          color: "#B8935A",
          opacity: 0.18,
          lineHeight: 1,
          marginBottom: "16px",
          fontWeight: 600,
        }}
      >
        {number}
      </div>
      <h3
        style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: "22px",
          color: "#141414",
          fontWeight: 400,
          marginBottom: "10px",
          lineHeight: 1.3,
        }}
      >
        {title}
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
      title: "It loads too slow.",
      desc: "60% of patients leave if your site takes more than 3 seconds. Every second costs bookings.",
    },
    {
      number: "02",
      title: "There's no clear path to book.",
      desc: "Visitors land, browse, and leave. No urgency. No obvious next step. No booking.",
    },
    {
      number: "03",
      title: "It doesn't look like a place they'd trust with their face.",
      desc: "Premium treatments need a premium first impression. If the site looks cheap, you look cheap.",
    },
  ];

  return (
    <section
      style={{
        background: "#F4F1EC",
        padding: "100px clamp(20px, 5vw, 60px)",
      }}
    >
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <div ref={headingRef} style={{ textAlign: "center", marginBottom: "56px" }}>
          <motion.h2
            initial="hidden"
            animate={inView ? "show" : "hidden"}
            variants={reveal}
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "clamp(32px, 4vw, 44px)",
              color: "#141414",
              fontWeight: 400,
              lineHeight: 1.2,
              marginBottom: "16px",
              letterSpacing: "-0.01em",
            }}
          >
            Most Clinic Websites Are Quietly Losing You Patients.
          </motion.h2>
          <motion.p
            initial="hidden"
            animate={inView ? "show" : "hidden"}
            variants={reveal}
            transition={{ delay: 0.1 }}
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: "16px",
              color: "#717171",
              lineHeight: 1.7,
              maxWidth: "560px",
              margin: "0 auto",
            }}
          >
            It's not your treatments. It's not your prices. It's what happens in the 3 seconds after someone lands on your website.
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
            <ProblemCard key={p.number} {...p} delay={i * 0.1} />
          ))}
        </div>
      </div>
    </section>
  );
}
