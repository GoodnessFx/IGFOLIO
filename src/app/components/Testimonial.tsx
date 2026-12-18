import { useRef } from "react";
import { motion, useInView } from "motion/react";
import { Star } from "lucide-react";
import { cardRevealVariants, springPress, triggerHapticTick } from "../lib/motion";

export function Testimonial() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section
      style={{
        background: "var(--bg)",
        padding: "96px clamp(20px, 5vw, 60px)",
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
          custom={0}
          initial="hidden"
          animate={inView ? "show" : "hidden"}
          variants={cardRevealVariants}
          style={{
            background: "var(--surface)",
            border: "1px solid var(--hairline)",
            borderRadius: "var(--radius-card)",
            padding: "clamp(32px, 5vw, 56px)",
            boxShadow: "var(--shadow-md)",
          }}
        >
          <div
            aria-label="5 out of 5 stars"
            style={{
              display: "flex",
              justifyContent: "center",
              gap: "6px",
              marginBottom: "24px",
            }}
          >
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                size={18}
                style={{ fill: "var(--accent)", color: "var(--accent)" }}
              />
            ))}
          </div>

          <blockquote
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(22px, 3vw, 28px)",
              fontStyle: "italic",
              color: "var(--text-primary)",
              lineHeight: 1.6,
              margin: "0 0 24px",
              fontWeight: 400,
            }}
          >
            "Early client feedback available on request."
          </blockquote>

          <p
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: "13px",
              color: "var(--text-tertiary)",
              marginBottom: "28px",
            }}
          >
            — Founder & Engineering Lead, Client References Available
          </p>

          <motion.a
            whileTap={{ scale: 0.97 }}
            transition={springPress}
            onClick={() => triggerHapticTick()}
            href="mailto:goodnessiyamah1@gmail.com?subject=References Request"
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: "13px",
              fontWeight: 500,
              color: "var(--accent-ink)",
              background: "var(--accent-soft)",
              border: "1px solid var(--accent-border)",
              borderRadius: "var(--radius-control)",
              padding: "0 22px",
              minHeight: "44px",
              textDecoration: "none",
              display: "inline-flex",
              alignItems: "center",
            }}
          >
            Request References →
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
