import { useRef } from "react";
import { motion, useInView } from "motion/react";
import { Star } from "lucide-react";

const reveal = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.25, 0.1, 0.25, 1] } },
};

export function Testimonial() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section
      style={{
        background: "#FFFFFF",
        padding: "100px clamp(20px, 5vw, 60px)",
      }}
    >
      <div
        ref={ref}
        style={{
          maxWidth: "800px",
          margin: "0 auto",
          textAlign: "center",
        }}
      >
        <motion.div
          initial="hidden"
          animate={inView ? "show" : "hidden"}
          variants={reveal}
          style={{
            background: "#FAFAF8",
            border: "1px solid #E5E1DA",
            borderRadius: "16px",
            padding: "clamp(32px, 5vw, 60px)",
            boxShadow: "0 2px 24px rgba(0,0,0,0.07)",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: "4px",
              marginBottom: "24px",
            }}
          >
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                size={18}
                style={{ fill: "#B8935A", color: "#B8935A" }}
              />
            ))}
          </div>

          <blockquote
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "clamp(20px, 3vw, 28px)",
              fontStyle: "italic",
              color: "#141414",
              lineHeight: 1.6,
              margin: "0 0 24px",
              fontWeight: 400,
            }}
          >
            "Early client feedback available on request."
          </blockquote>

          <p
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: "13px",
              color: "#717171",
              marginBottom: "24px",
            }}
          >
            — Dr. [Name], Aesthetic Clinic Owner, [City]
          </p>

          <a
            href="mailto:goodnessiyamah1@gmail.com?subject=References Request"
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: "13px",
              fontWeight: 500,
              color: "#B8935A",
              border: "1.5px solid #B8935A",
              borderRadius: "8px",
              padding: "9px 20px",
              textDecoration: "none",
              display: "inline-block",
              transition: "background 0.2s, color 0.2s",
            }}
            onMouseEnter={e => {
              const el = e.currentTarget as HTMLAnchorElement;
              el.style.background = "#B8935A";
              el.style.color = "#fff";
            }}
            onMouseLeave={e => {
              const el = e.currentTarget as HTMLAnchorElement;
              el.style.background = "transparent";
              el.style.color = "#B8935A";
            }}
          >
            Request References →
          </a>
        </motion.div>
      </div>
    </section>
  );
}
