import { useState, useRef, useEffect } from "react";
import { motion, useInView, AnimatePresence, type PanInfo } from "motion/react";
import { ExternalLink, Github, X, Sparkles, ArrowUpRight } from "lucide-react";
import { projects, palettes, type Project } from "../data/projects";
import {
  cardRevealVariants,
  springDefault,
  springPress,
  springSheet,
  triggerHapticTick,
} from "../lib/motion";

function MiniMockup({ palette, height = 128 }: { palette: number; height?: number }) {
  const bg = palettes[palette]?.bg ?? palettes[0].bg;
  return (
    <div
      style={{
        overflow: "hidden",
        borderBottom: "1px solid var(--hairline)",
      }}
    >
      <div
        style={{
          background: "var(--surface-raised)",
          padding: "8px 14px",
          display: "flex",
          alignItems: "center",
          gap: "8px",
          borderBottom: "1px solid var(--hairline)",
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
            background: "var(--surface)",
            border: "1px solid var(--hairline)",
            borderRadius: "var(--radius-pill)",
          }}
        />
      </div>
      <div
        style={{
          background: bg,
          height: `${height}px`,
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
            background: "rgba(255,255,255,0.75)",
            borderRadius: "var(--radius-pill)",
          }}
        />
        <div
          style={{
            width: "40%",
            height: "8px",
            background: "rgba(255,255,255,0.5)",
            borderRadius: "var(--radius-pill)",
          }}
        />
        <div
          style={{
            width: "84px",
            height: "22px",
            background: "var(--accent)",
            borderRadius: "var(--radius-pill)",
            marginTop: "4px",
            opacity: 0.9,
          }}
        />
      </div>
    </div>
  );
}

function ProjectCard({
  project,
  index,
  onSelect,
}: {
  project: Project;
  index: number;
  onSelect: (p: Project) => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      layoutId={`project-card-${project.id}`}
      custom={index}
      initial="hidden"
      animate={inView ? "show" : "hidden"}
      variants={cardRevealVariants}
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.97 }}
      transition={springDefault}
      onClick={() => {
        triggerHapticTick();
        onSelect(project);
      }}
      role="button"
      tabIndex={0}
      onKeyDown={e => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          triggerHapticTick();
          onSelect(project);
        }
      }}
      aria-label={`Inspect ${project.name} details`}
      style={{
        background: "var(--surface)",
        border: "1px solid var(--hairline)",
        borderRadius: "var(--radius-card)",
        overflow: "hidden",
        boxShadow: "var(--shadow-sm)",
        cursor: "pointer",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <MiniMockup palette={project.palette} />
      <div style={{ padding: "22px 24px 24px", display: "flex", flexDirection: "column", flex: 1 }}>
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
              fontFamily: "var(--font-sans)",
              fontSize: "16px",
              fontWeight: 600,
              color: "var(--text-primary)",
            }}
          >
            {project.name}
          </div>
          <span
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "10px",
              color: "var(--accent-ink)",
              background: "var(--accent-soft)",
              borderRadius: "var(--radius-pill)",
              padding: "4px 10px",
              whiteSpace: "nowrap",
              flexShrink: 0,
              letterSpacing: "0.03em",
            }}
          >
            {project.type}
          </span>
        </div>
        <p
          style={{
            fontFamily: "var(--font-sans)",
            fontSize: "14px",
            color: "var(--text-secondary)",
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
            className="tabular-nums"
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: "12px",
              color: "var(--accent-ink)",
              fontWeight: 500,
              marginBottom: "14px",
            }}
          >
            {project.result}
          </div>
        )}
        <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginBottom: "16px" }}>
          {project.tags.map(t => (
            <span
              key={t}
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "10px",
                color: "var(--text-secondary)",
                background: "var(--surface-raised)",
                borderRadius: "var(--radius-pill)",
                padding: "3px 10px",
              }}
            >
              {t}
            </span>
          ))}
        </div>
        <div
          style={{ display: "flex", gap: "12px", marginTop: "auto", alignItems: "center" }}
          onClick={e => e.stopPropagation()}
        >
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: "13px",
                color: "var(--accent-ink)",
                display: "inline-flex",
                alignItems: "center",
                gap: "4px",
                textDecoration: "none",
                fontWeight: 500,
                minHeight: "44px",
                padding: "0 4px",
              }}
            >
              View Live <ExternalLink size={13} />
            </a>
          )}
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: "13px",
                color: "var(--text-secondary)",
                display: "inline-flex",
                alignItems: "center",
                gap: "4px",
                textDecoration: "none",
                minHeight: "44px",
                padding: "0 4px",
              }}
            >
              <Github size={13} /> GitHub
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}

function ProjectDetailSheet({
  project,
  onClose,
}: {
  project: Project;
  onClose: () => void;
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.y > 90 || info.velocity.y > 500) {
      triggerHapticTick();
      onClose();
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 130,
        background: "rgba(0, 0, 0, 0.28)",
        backdropFilter: "blur(10px)",
        WebkitBackdropFilter: "blur(10px)",
        display: "flex",
        alignItems: "flex-end",
        justifyContent: "center",
        padding: "12px",
      }}
      className="md:items-center"
    >
      <motion.div
        layoutId={`project-card-${project.id}`}
        transition={springSheet}
        drag="y"
        dragConstraints={{ top: 0, bottom: 0 }}
        dragElastic={{ top: 0.08, bottom: 0.45 }}
        onDragEnd={handleDragEnd}
        onClick={e => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="sheet-project-title"
        className="liquid-glass-strong"
        style={{
          width: "100%",
          maxWidth: "580px",
          borderRadius: "var(--radius-sheet)",
          overflow: "hidden",
          background: "rgba(255, 255, 255, 0.94)",
          boxShadow: "var(--shadow-lg)",
          maxHeight: "90vh",
          overflowY: "auto",
        }}
      >
        {/* Drag handle (mobile) + round close button */}
        <div
          style={{
            position: "relative",
            padding: "12px 16px 0",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <div
            aria-hidden="true"
            className="md:hidden"
            style={{
              width: "40px",
              height: "5px",
              borderRadius: "var(--radius-pill)",
              background: "var(--hairline-strong)",
            }}
          />
          <motion.button
            whileTap={{ scale: 0.97 }}
            transition={springPress}
            onClick={() => {
              triggerHapticTick();
              onClose();
            }}
            aria-label="Close project details"
            style={{
              position: "absolute",
              right: "16px",
              top: "12px",
              width: "44px",
              height: "44px",
              borderRadius: "var(--radius-pill)",
              border: "1px solid var(--hairline)",
              background: "var(--surface)",
              color: "var(--text-primary)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              zIndex: 2,
              boxShadow: "var(--shadow-sm)",
            }}
          >
            <X size={18} />
          </motion.button>
        </div>

        <div style={{ padding: "12px 24px 28px" }}>
          <div style={{ borderRadius: "var(--radius-control)", overflow: "hidden", border: "1px solid var(--hairline)", marginBottom: "20px" }}>
            <MiniMockup palette={project.palette} height={160} />
          </div>

          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px", marginBottom: "10px", flexWrap: "wrap" }}>
            <h3
              id="sheet-project-title"
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "28px",
                fontWeight: 400,
                color: "var(--text-primary)",
                margin: 0,
              }}
            >
              {project.name}
            </h3>
            <span
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "11px",
                color: "var(--accent-ink)",
                background: "var(--accent-soft)",
                borderRadius: "var(--radius-pill)",
                padding: "4px 12px",
              }}
            >
              {project.type}
            </span>
          </div>

          <p
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: "15px",
              color: "var(--text-secondary)",
              lineHeight: 1.7,
              marginBottom: "16px",
            }}
          >
            {project.description}
          </p>

          {project.result && (
            <div
              className="tabular-nums"
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: "14px",
                fontWeight: 500,
                color: "var(--accent-ink)",
                background: "var(--accent-soft)",
                padding: "12px 16px",
                borderRadius: "var(--radius-sm)",
                marginBottom: "18px",
              }}
            >
              {project.result}
            </div>
          )}

          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginBottom: "24px" }}>
            {project.tags.map(t => (
              <span
                key={t}
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "11px",
                  color: "var(--text-secondary)",
                  background: "var(--surface-raised)",
                  borderRadius: "var(--radius-pill)",
                  padding: "5px 12px",
                }}
              >
                {t}
              </span>
            ))}
          </div>

          <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
            {project.live && (
              <motion.a
                whileTap={{ scale: 0.97 }}
                transition={springPress}
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  flex: 1,
                  minWidth: "160px",
                  minHeight: "48px",
                  borderRadius: "var(--radius-control)",
                  background: "var(--accent)",
                  color: "#FFFFFF",
                  fontFamily: "var(--font-sans)",
                  fontSize: "14px",
                  fontWeight: 500,
                  textDecoration: "none",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "6px",
                }}
              >
                View Live <ArrowUpRight size={16} />
              </motion.a>
            )}
            {project.github && (
              <motion.a
                whileTap={{ scale: 0.97 }}
                transition={springPress}
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  flex: 1,
                  minWidth: "160px",
                  minHeight: "48px",
                  borderRadius: "var(--radius-control)",
                  background: "var(--surface-raised)",
                  border: "1px solid var(--hairline-strong)",
                  color: "var(--text-primary)",
                  fontFamily: "var(--font-sans)",
                  fontSize: "14px",
                  fontWeight: 500,
                  textDecoration: "none",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "6px",
                }}
              >
                <Github size={16} /> GitHub
              </motion.a>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

type FilterTab = "all" | "web-apps" | "ai-agents" | "web3";

const TABS: { label: string; value: FilterTab }[] = [
  { label: "All", value: "all" },
  { label: "AI & Agents", value: "ai-agents" },
  { label: "Web3 & DeFi", value: "web3" },
  { label: "Web Apps", value: "web-apps" },
];

function matchesFilter(project: Project, tab: FilterTab): boolean {
  if (tab === "all" || tab === "web-apps") return true;
  const hay = `${project.type} ${project.tags.join(" ")}`.toLowerCase();
  if (tab === "ai-agents") {
    return hay.includes("ai") || hay.includes("gpt") || hay.includes("claude") || hay.includes("langgraph");
  }
  if (tab === "web3") {
    return hay.includes("solidity") || hay.includes("blockchain") || hay.includes("on-chain") || hay.includes("zk") || hay.includes("smart contract") || hay.includes("polygon");
  }
  return true;
}

export function Projects() {
  const [active, setActive] = useState<FilterTab>("all");
  const [showAll, setShowAll] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const inView = useInView(headingRef, { once: true, margin: "-60px" });

  const featured = projects.filter(p => p.featured);
  const standard = projects.filter(p => !p.featured);

  const filteredStandard = standard.filter(p => matchesFilter(p, active));

  const visibleStandard = showAll ? filteredStandard : filteredStandard.slice(0, 6);

  return (
    <section
      id="work"
      style={{
        background: "var(--surface)",
        padding: "96px clamp(20px, 5vw, 60px)",
        borderTop: "1px solid var(--hairline)",
        borderBottom: "1px solid var(--hairline)",
      }}
    >
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <div ref={headingRef} style={{ marginBottom: "48px" }}>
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
            Selected Work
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
              marginBottom: "28px",
            }}
          >
            Products & Protocols Shipped
          </motion.h2>

          {/* Filter pills */}
          <div
            role="tablist"
            aria-label="Project categories"
            style={{
              display: "inline-flex",
              flexWrap: "wrap",
              gap: "6px",
              padding: "4px",
              background: "var(--surface-raised)",
              borderRadius: "var(--radius-pill)",
              border: "1px solid var(--hairline)",
            }}
          >
            {TABS.map(tab => {
              const isSelected = active === tab.value;
              return (
                <motion.button
                  key={tab.value}
                  role="tab"
                  aria-selected={isSelected}
                  whileTap={{ scale: 0.97 }}
                  transition={springPress}
                  onClick={() => {
                    triggerHapticTick();
                    setActive(tab.value);
                    setShowAll(false);
                  }}
                  style={{
                    position: "relative",
                    fontFamily: "var(--font-sans)",
                    fontSize: "13px",
                    color: isSelected ? "var(--text-primary)" : "var(--text-secondary)",
                    background: "transparent",
                    border: "none",
                    cursor: "pointer",
                    padding: "0 16px",
                    minHeight: "44px",
                    borderRadius: "var(--radius-pill)",
                    fontWeight: isSelected ? 600 : 500,
                    zIndex: 1,
                  }}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="projects-filter-pill"
                      transition={springDefault}
                      style={{
                        position: "absolute",
                        inset: 0,
                        borderRadius: "var(--radius-pill)",
                        background: "var(--surface)",
                        boxShadow: "var(--shadow-sm)",
                        zIndex: -1,
                      }}
                    />
                  )}
                  {tab.label}
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Featured projects */}
        {(active === "all" || active === "web-apps" || active === "web3") && (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: "24px",
              marginBottom: "24px",
            }}
          >
            {featured.map((p, i) => (
              <ProjectCard key={p.id} project={p} index={i} onSelect={setSelectedProject} />
            ))}
          </div>
        )}

        {/* Standard grid */}
        <AnimatePresence mode="wait">
          <div
            key={active}
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: "24px",
            }}
          >
            {visibleStandard.length > 0 ? (
              visibleStandard.map((p, i) => (
                <ProjectCard key={p.id} project={p} index={i} onSelect={setSelectedProject} />
              ))
            ) : (
              <div
                style={{
                  gridColumn: "1 / -1",
                  textAlign: "center",
                  padding: "64px 24px",
                  background: "var(--surface-raised)",
                  borderRadius: "var(--radius-card)",
                  border: "1px solid var(--hairline)",
                }}
              >
                <div
                  style={{
                    width: "48px",
                    height: "48px",
                    borderRadius: "var(--radius-pill)",
                    background: "var(--surface)",
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "var(--accent-ink)",
                    marginBottom: "16px",
                    boxShadow: "var(--shadow-sm)",
                  }}
                >
                  <Sparkles size={20} />
                </div>
                <div
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "24px",
                    color: "var(--text-primary)",
                    marginBottom: "8px",
                  }}
                >
                  Coming Soon
                </div>
                <p
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontSize: "15px",
                    color: "var(--text-secondary)",
                    marginBottom: "20px",
                  }}
                >
                  Med spa projects launching shortly. Book a free call to discuss your clinic.
                </p>
                <motion.button
                  whileTap={{ scale: 0.97 }}
                  transition={springPress}
                  onClick={() => {
                    triggerHapticTick();
                    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
                  }}
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontSize: "14px",
                    fontWeight: 500,
                    background: "var(--accent)",
                    color: "#FFFFFF",
                    border: "none",
                    borderRadius: "var(--radius-control)",
                    padding: "0 24px",
                    minHeight: "44px",
                    cursor: "pointer",
                  }}
                >
                  Book a Free Call →
                </motion.button>
              </div>
            )}
          </div>
        </AnimatePresence>

        {/* Load more */}
        {filteredStandard.length > 6 && !showAll && (
          <div style={{ textAlign: "center", marginTop: "40px" }}>
            <motion.button
              whileTap={{ scale: 0.97 }}
              transition={springPress}
              onClick={() => {
                triggerHapticTick();
                setShowAll(true);
              }}
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: "14px",
                fontWeight: 500,
                color: "var(--text-primary)",
                background: "var(--surface)",
                border: "1px solid var(--hairline-strong)",
                borderRadius: "var(--radius-control)",
                padding: "0 28px",
                minHeight: "48px",
                cursor: "pointer",
                boxShadow: "var(--shadow-sm)",
              }}
            >
              Load More Projects
            </motion.button>
          </div>
        )}
      </div>

      <AnimatePresence>
        {selectedProject && (
          <ProjectDetailSheet
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
