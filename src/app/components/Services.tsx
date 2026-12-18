import { useRef } from "react";
import { motion, useInView } from "motion/react";
import { Monitor, FileText, Gauge } from "lucide-react";

const reveal = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.25, 0.1, 0.25, 1] } },
};

interface ServiceCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  tags: string[];
  delay: number;
}

function ServiceCard({ icon, title, description, tags, delay }: ServiceCardProps) {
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
        borderRadius: "16px",
        padding: "36px 32px",
        boxShadow: "0 2px 24px rgba(0,0,0,0.07)",
        display: "flex",
        flexDirection: "column",
        gap: "20px",
        transition: "border-color 0.2s ease, box-shadow 0.2s ease, transform 0.2s ease",
        cursor: "default",
      }}
      onMouseEnter={e => {
        const el = e.currentTarget as HTMLDivElement;
        el.style.borderColor = "#B8935A";
        el.style.boxShadow = "0 8px 40px rgba(184,147,90,0.14)";
        el.style.transform = "translateY(-6px)";
      }}
      onMouseLeave={e => {
        const el = e.currentTarget as HTMLDivElement;
        el.style.borderColor = "#E5E1DA";
        el.style.boxShadow = "0 2px 24px rgba(0,0,0,0.07)";
        el.style.transform = "translateY(0)";
      }}
    >
      <div
        style={{
          width: "48px",
          height: "48px",
          background: "#F4F1EC",
          borderRadius: "12px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#B8935A",
          flexShrink: 0,
        }}
      >
        {icon}
      </div>

      <div>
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
              fontFamily: "'DM Mono', monospace",
              fontSize: "10px",
              color: "#717171",
              border: "1px solid #E5E1DA",
              borderRadius: "20px",
              padding: "3px 10px",
              letterSpacing: "0.03em",
            }}
          >
            {t}
          </span>
        ))}
      </div>

      <div style={{ marginTop: "auto", paddingTop: "4px" }}>
        <button
          onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: "13px",
            fontWeight: 500,
            color: "#B8935A",
            background: "transparent",
            border: "1.5px solid #B8935A",
            borderRadius: "8px",
            padding: "9px 20px",
            cursor: "pointer",
            transition: "background 0.2s, color 0.2s",
          }}
          onMouseEnter={e => {
            e.currentTarget.style.background = "#B8935A";
            e.currentTarget.style.color = "#fff";
          }}
          onMouseLeave={e => {
            e.currentTarget.style.background = "transparent";
            e.currentTarget.style.color = "#B8935A";
          }}
        >
          Get a Quote →
        </button>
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
        background: "#FAFAF8",
        padding: "100px clamp(20px, 5vw, 60px)",
      }}
    >
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <div ref={ref} style={{ marginBottom: "56px" }}>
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
            What I Build for You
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
            <ServiceCard key={s.title} {...s} delay={i * 0.1} />
          ))}
        </div>
      </div>
    </section>
  );
}
