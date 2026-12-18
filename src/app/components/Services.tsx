import { useRef } from "react";
import { motion, useInView } from "motion/react";
import { Monitor, FileText, Gauge } from "lucide-react";
import { cardRevealVariants, springDefault, springPress, triggerHapticTick } from "../lib/motion";

interface ServiceCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  tags: string[];
  index: number;
}

function ServiceCard({ icon, title, description, tags, index }: ServiceCardProps) {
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
        display: "flex",
        flexDirection: "column",
        gap: "20px",
      }}
    >
      <div
        style={{
          width: "48px",
          height: "48px",
          background: "var(--surface-raised)",
          borderRadius: "16px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "var(--accent-ink)",
          flexShrink: 0,
        }}
      >
        {icon}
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
      icon: <Monitor size={22} />,
      title: "Booking-First Clinic Website",
      description:
        "A full custom website built around one goal — getting consultations booked. Mobile-first, fast-loading, and connected directly to your scheduling system.",
      tags: ["Figma → Code", "Calendly / Acuity", "Mobile-first", "SEO-ready"],
    },
    {
      icon: <FileText size={22} />,
      title: "High-Converting Treatment Landing Pages",
      description:
        "Single-purpose pages for Botox, filler, laser, or any campaign. Built to run paid ads to and convert cold traffic into paying patients.",
      tags: ["Meta Ads Ready", "Google Ads", "A/B Tested", "Fast turnaround"],
    },
    {
      icon: <Gauge size={22} />,
      title: "Website Rescue & Speed Audit",
      description:
        "Already have a website that isn't performing? I'll diagnose it, rebuild the slow parts, fix the booking flow, and turn it into something patients actually trust.",
      tags: ["Core Web Vitals", "Lighthouse 90+", "CRO Focused"],
    },
  ];

  return (
    <section
      id="services"
      style={{
        background: "var(--bg)",
        padding: "96px clamp(20px, 5vw, 60px)",
      }}
    >
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <div ref={ref} style={{ marginBottom: "56px" }}>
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
            Three Ways I Fill Your Appointment Book
          </motion.h2>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "24px",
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
