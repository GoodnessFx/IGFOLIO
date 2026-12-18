import { useRef, useEffect, useState } from "react";
import { useInView } from "motion/react";

function easeOutQuart(t: number) {
  return 1 - Math.pow(1 - t, 4);
}

function useCountUp(target: number, duration: number, trigger: boolean) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!trigger) return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      setValue(target);
      return;
    }
    let startTime: number | null = null;
    const step = (ts: number) => {
      if (!startTime) startTime = ts;
      const elapsed = ts - startTime;
      const progress = Math.min(elapsed / duration, 1);
      setValue(Math.floor(easeOutQuart(progress) * target));
      if (progress < 1) requestAnimationFrame(step);
      else setValue(target);
    };
    requestAnimationFrame(step);
  }, [trigger, target, duration]);
  return value;
}

function Stat({ value, suffix, label, delay }: { value: number; suffix: string; label: string; delay: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [fired, setFired] = useState(false);
  useEffect(() => {
    if (inView) {
      const t = setTimeout(() => setFired(true), delay);
      return () => clearTimeout(t);
    }
  }, [inView, delay]);
  const count = useCountUp(value, 1400, fired);

  return (
    <div ref={ref} style={{ textAlign: "center", padding: "12px 32px" }}>
      <div
        className="tabular-nums"
        style={{
          fontFamily: "var(--font-display)",
          fontSize: "clamp(36px, 4vw, 52px)",
          color: "var(--text-primary)",
          lineHeight: 1,
          fontWeight: 400,
          marginBottom: "6px",
        }}
      >
        {count}
        <span style={{ color: "var(--accent-ink)" }}>{suffix}</span>
      </div>
      <div
        style={{
          fontFamily: "var(--font-sans)",
          fontSize: "13px",
          color: "var(--text-secondary)",
          lineHeight: 1.4,
        }}
      >
        {label}
      </div>
    </div>
  );
}

export function TrustBar() {
  const stats = [
    { value: 22, suffix: "+", label: "Projects Shipped" },
    { value: 8, suffix: "+", label: "Industries Served" },
    { value: 95, suffix: "+", label: "Average Lighthouse Score" },
    { value: 48, suffix: "hr", label: "Avg. Landing Page Turnaround" },
  ];

  return (
    <section
      style={{
        background: "var(--surface)",
        borderTop: "1px solid var(--hairline)",
        borderBottom: "1px solid var(--hairline)",
        padding: "56px clamp(20px, 5vw, 60px)",
      }}
    >
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "8px 0",
          }}
        >
          {stats.map((s, i) => (
            <div key={s.label} style={{ display: "flex", alignItems: "center" }}>
              {i > 0 && (
                <div
                  className="hidden md:block"
                  style={{
                    width: "1px",
                    height: "52px",
                    background: "var(--hairline-strong)",
                    flexShrink: 0,
                  }}
                />
              )}
              <Stat {...s} delay={i * 30} />
            </div>
          ))}
        </div>
        <div
          style={{
            textAlign: "center",
            fontFamily: "var(--font-mono)",
            fontSize: "11px",
            color: "var(--text-tertiary)",
            marginTop: "28px",
            letterSpacing: "0.05em",
          }}
        >
          3 years building. Nigeria-based. World-ready.
        </div>
      </div>
    </section>
  );
}
