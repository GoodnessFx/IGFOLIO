import { useRef, useEffect, useState } from "react";
import { useInView } from "motion/react";

function easeOutQuart(t: number) {
  return 1 - Math.pow(1 - t, 4);
}

function useCountUp(target: number, duration: number, trigger: boolean) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!trigger) return;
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

function Stat({ value, suffix, label, delay }: { value: number; suffix: string; label: string; delay: number; }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [fired, setFired] = useState(false);
  useEffect(() => { if (inView) setTimeout(() => setFired(true), delay); }, [inView, delay]);
  const count = useCountUp(value, 1500, fired);

  return (
    <div ref={ref} style={{ textAlign: "center", padding: "0 32px" }}>
      <div
        style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: "clamp(36px, 4vw, 52px)",
          color: "#141414",
          lineHeight: 1,
          fontWeight: 400,
          marginBottom: "6px",
        }}
      >
        {count}
        <span style={{ color: "#B8935A" }}>{suffix}</span>
      </div>
      <div
        style={{
          fontFamily: "'DM Sans', sans-serif",
          fontSize: "13px",
          color: "#717171",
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
        background: "#FFFFFF",
        borderTop: "1px solid #E5E1DA",
        borderBottom: "1px solid #E5E1DA",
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
            gap: "0",
          }}
        >
          {stats.map((s, i) => (
            <div key={s.label} style={{ display: "flex", alignItems: "center" }}>
              {i > 0 && (
                <div
                  style={{
                    width: "1px",
                    height: "52px",
                    background: "#B8935A",
                    opacity: 0.3,
                    flexShrink: 0,
                  }}
                />
              )}
              <Stat {...s} delay={i * 100} />
            </div>
          ))}
        </div>
        <div
          style={{
            textAlign: "center",
            fontFamily: "'DM Mono', monospace",
            fontSize: "11px",
            color: "#717171",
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
