import { useState, useRef, useEffect } from "react";
import { motion, useInView, AnimatePresence } from "motion/react";
import { ExternalLink, Github } from "lucide-react";
import { projects, palettes, type Category } from "../data/projects";

const reveal = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.25, 0.1, 0.25, 1] } },
};

function MiniMockup({ palette }: { palette: number }) {
  const bg = palettes[palette]?.bg ?? palettes[0].bg;
  return (
    <div
      style={{
        borderRadius: "10px 10px 0 0",
        overflow: "hidden",
        borderBottom: "1px solid #E5E1DA",
      }}
    >
      <div
        style={{
          background: "#252525",
          padding: "8px 12px",
          display: "flex",
          alignItems: "center",
          gap: "8px",
        }}
      >
        <div style={{ display: "flex", gap: "5px" }}>
          {["#FF5F57", "#FEBC2E", "#28C840"].map(c => (
            <div key={c} style={{ width: 9, height: 9, borderRadius: "50%", background: c }} />
          ))}
        </div>
        <div
          style={{
            flex: 1,
            height: "14px",
            background: "#3A3A3A",
            borderRadius: "4px",
          }}
        />
      </div>
      <div
        style={{
          background: bg,
          height: "120px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "16px",
          gap: "8px",
        }}
      >
        <div
          style={{
            width: "60%",
            height: "10px",
            background: "rgba(255,255,255,0.55)",
            borderRadius: "4px",
          }}
        />
        <div
          style={{
            width: "40%",
            height: "8px",
            background: "rgba(255,255,255,0.35)",
            borderRadius: "4px",
          }}
        />
        <div
          style={{
            width: "80px",
            height: "22px",
            background: "#B8935A",
            borderRadius: "4px",
            marginTop: "4px",
            opacity: 0.85,
          }}
        />
      </div>
    </div>
  );
}

function ProjectCard({ project, featured }: { project: typeof projects[0]; featured?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={inView ? "show" : "hidden"}
      variants={reveal}
      style={{
        background: "#FFFFFF",
        border: "1px solid #E5E1DA",
        borderRadius: "14px",
        overflow: "hidden",
        boxShadow: "0 2px 24px rgba(0,0,0,0.07)",
        transition: "transform 0.2s ease, box-shadow 0.2s ease",
        gridColumn: featured ? "1 / -1" : undefined,
      }}
      onMouseEnter={e => {
        const el = e.currentTarget as HTMLDivElement;
        el.style.transform = "translateY(-6px)";
        el.style.boxShadow = "0 12px 40px rgba(0,0,0,0.12)";
      }}
      onMouseLeave={e => {
        const el = e.currentTarget as HTMLDivElement;
        el.style.transform = "translateY(0)";
        el.style.boxShadow = "0 2px 24px rgba(0,0,0,0.07)";
      }}
    >
      <MiniMockup palette={project.palette} />
      <div style={{ padding: "20px 22px 24px" }}>
        <div
          style={{
            display: "flex",
            alignItems: "flex-start",
            justifyContent: "space-between",
            gap: "12px",
            marginBottom: "8px",
          }}
        >
          <div
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: "15px",
              fontWeight: 500,
              color: "#141414",
            }}
          >
            {project.name}
          </div>
          <span
            style={{
              fontFamily: "'DM Mono', monospace",
              fontSize: "9px",
              color: "#B8935A",
              border: "1px solid #E8D5B7",
              borderRadius: "20px",
              padding: "3px 9px",
              whiteSpace: "nowrap",
              flexShrink: 0,
              letterSpacing: "0.04em",
            }}
          >
            {project.type}
          </span>
        </div>
        <p
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: "13px",
            color: "#717171",
            lineHeight: 1.65,
            marginBottom: "12px",
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
          }}
        >
          {project.description}
        </p>
        {project.result && (
          <div
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: "12px",
              color: "#B8935A",
              fontWeight: 500,
              marginBottom: "12px",
            }}
          >
            {project.result}
          </div>
        )}
        <div
          style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginBottom: "16px" }}
        >
          {project.tags.map(t => (
            <span
              key={t}
              style={{
                fontFamily: "'DM Mono', monospace",
                fontSize: "9px",
                color: "#717171",
                border: "1px solid #E5E1DA",
                borderRadius: "20px",
                padding: "2px 8px",
              }}
            >
              {t}
            </span>
          ))}
        </div>
        <div style={{ display: "flex", gap: "12px" }}>
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: "12px",
                color: "#B8935A",
                display: "flex",
                alignItems: "center",
                gap: "4px",
                textDecoration: "none",
                fontWeight: 500,
              }}
            >
              View Live <ExternalLink size={12} />
            </a>
          )}
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: "12px",
                color: "#717171",
                display: "flex",
                alignItems: "center",
                gap: "4px",
                textDecoration: "none",
              }}
            >
              <Github size={12} /> GitHub
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}

const TABS: { label: string; value: Category }[] = [
  { label: "All", value: "all" },
  { label: "Clinic Websites", value: "clinic-websites" },
  { label: "Landing Pages", value: "landing-pages" },
  { label: "Web Apps", value: "web-apps" },
];

export function Projects() {
  const [active, setActive] = useState<Category>("all");
  const [showAll, setShowAll] = useState(false);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [indicator, setIndicator] = useState({ left: 0, width: 0 });
  const headingRef = useRef<HTMLDivElement>(null);
  const inView = useInView(headingRef, { once: true, margin: "-60px" });

  const activeIdx = TABS.findIndex(t => t.value === active);

  useEffect(() => {
    const el = tabRefs.current[activeIdx];
    if (el) {
      setIndicator({ left: el.offsetLeft, width: el.offsetWidth });
    }
  }, [activeIdx]);

  const featured = projects.filter(p => p.featured);
  const standard = projects.filter(p => !p.featured);

  const filteredStandard =
    active === "all"
      ? standard
      : standard.filter(p => p.category === active);

  const visibleStandard = showAll ? filteredStandard : filteredStandard.slice(0, 6);

  return (
    <section
      id="work"
      style={{
        background: "#FFFFFF",
        padding: "100px clamp(20px, 5vw, 60px)",
      }}
    >
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <div ref={headingRef} style={{ marginBottom: "48px" }}>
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
            Selected Work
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
              marginBottom: "36px",
            }}
          >
            Sites Built to Book
          </motion.h2>

          {/* Filter tabs */}
          <div style={{ position: "relative", display: "inline-flex", gap: "4px" }}>
            <div
              style={{
                position: "absolute",
                bottom: "-2px",
                left: 0,
                height: "2px",
                background: "#B8935A",
                borderRadius: "2px",
                transition: "left 0.25s cubic-bezier(0.4,0,0.2,1), width 0.25s cubic-bezier(0.4,0,0.2,1)",
                transform: `translateX(${indicator.left}px)`,
                width: `${indicator.width}px`,
              }}
            />
            {TABS.map((tab, i) => (
              <button
                key={tab.value}
                ref={el => { tabRefs.current[i] = el; }}
                onClick={() => { setActive(tab.value); setShowAll(false); }}
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: "13px",
                  color: active === tab.value ? "#141414" : "#717171",
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  padding: "6px 12px",
                  transition: "color 0.2s",
                  fontWeight: active === tab.value ? 500 : 400,
                  position: "relative",
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Featured projects */}
        {(active === "all" || active === "web-apps") && (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))",
              gap: "24px",
              marginBottom: "24px",
            }}
          >
            {featured.map(p => (
              <ProjectCard key={p.id} project={p} />
            ))}
          </div>
        )}

        {/* Standard grid */}
        <AnimatePresence mode="wait">
          <div
            key={active}
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
              gap: "24px",
            }}
          >
            {visibleStandard.length > 0 ? (
              visibleStandard.map(p => <ProjectCard key={p.id} project={p} />)
            ) : (
              <div
                style={{
                  gridColumn: "1 / -1",
                  textAlign: "center",
                  padding: "60px 20px",
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: "15px",
                  color: "#717171",
                }}
              >
                <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "22px", display: "block", marginBottom: "8px" }}>
                  Coming Soon
                </span>
                Med spa projects launching shortly. Book a free call to discuss your clinic.
              </div>
            )}
          </div>
        </AnimatePresence>

        {/* Load more */}
        {filteredStandard.length > 6 && !showAll && (
          <div style={{ textAlign: "center", marginTop: "40px" }}>
            <button
              onClick={() => setShowAll(true)}
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: "14px",
                fontWeight: 500,
                color: "#141414",
                background: "transparent",
                border: "1.5px solid #E5E1DA",
                borderRadius: "8px",
                padding: "12px 28px",
                cursor: "pointer",
                transition: "border-color 0.2s, color 0.2s",
              }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = "#B8935A";
                e.currentTarget.style.color = "#B8935A";
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = "#E5E1DA";
                e.currentTarget.style.color = "#141414";
              }}
            >
              Load More Projects
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
