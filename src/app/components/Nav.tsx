import { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Briefcase, Sparkles, User, Mail, Search, X, ArrowUpRight } from "lucide-react";
import { springPress, springDefault, springSheet, triggerHapticTick } from "../lib/motion";
import { projects } from "../data/projects";

const NAV_ITEMS = [
  { label: "Work", href: "work", icon: Briefcase },
  { label: "Services", href: "services", icon: Sparkles },
  { label: "About", href: "about", icon: User },
  { label: "Contact", href: "contact", icon: Mail },
] as const;

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("work");
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map(item => item.href);
    const elements = sectionIds
      .map(id => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      entries => {
        const visible = entries
          .filter(e => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: "-30% 0px -45% 0px", threshold: [0.1, 0.3, 0.6] }
    );

    elements.forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen(prev => !prev);
      }
      if (e.key === "Escape") {
        setSearchOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const scrollTo = (id: string) => {
    triggerHapticTick();
    setActiveSection(id);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setSearchOpen(false);
  };

  const filteredProjects = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return projects.slice(0, 5);
    return projects
      .filter(
        p =>
          p.name.toLowerCase().includes(q) ||
          p.type.toLowerCase().includes(q) ||
          p.tags.some(t => t.toLowerCase().includes(q))
      )
      .slice(0, 6);
  }, [query]);

  return (
    <>
      {/* Hidden SVG filter for subtle Liquid Glass optical refraction on supporting browsers */}
      <svg
        aria-hidden="true"
        width="0"
        height="0"
        style={{ position: "absolute", pointerEvents: "none" }}
      >
        <defs>
          <filter id="liquid-glass-refract" x="-10%" y="-10%" width="120%" height="120%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.012 0.012"
              numOctaves="2"
              seed="7"
              result="noise"
            />
            <feGaussianBlur in="noise" stdDeviation="2" result="softNoise" />
            <feDisplacementMap
              in="SourceGraphic"
              in2="softNoise"
              scale="6"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>

      {/* Top Header — clean at top, shrinks into Liquid Glass top bar on scroll */}
      <header
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 90,
          padding: scrolled
            ? "10px clamp(16px, 4vw, 40px)"
            : "18px clamp(20px, 5vw, 60px)",
          transition: "padding 0.28s ease",
          pointerEvents: "none",
        }}
      >
        <motion.div
          layout
          transition={springDefault}
          className={scrolled ? "liquid-glass liquid-glass-refract" : undefined}
          style={{
            maxWidth: scrolled ? "1120px" : "1160px",
            margin: "0 auto",
            borderRadius: scrolled ? "var(--radius-pill)" : "0px",
            padding: scrolled ? "8px 12px 8px 20px" : "4px 0",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            pointerEvents: "auto",
            background: scrolled ? undefined : "transparent",
          }}
        >
          <motion.button
            whileTap={{ scale: 0.97 }}
            transition={springPress}
            onClick={() => {
              triggerHapticTick();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-start",
              background: "none",
              border: "none",
              cursor: "pointer",
              padding: "6px 4px",
              minHeight: "44px",
              justifyContent: "center",
              textAlign: "left",
            }}
          >
            <span
              style={{
                fontFamily: "var(--font-display)",
                fontSize: scrolled ? "18px" : "22px",
                fontStyle: "italic",
                fontWeight: 600,
                color: "var(--text-primary)",
                lineHeight: 1.1,
                transition: "font-size 0.25s ease",
              }}
            >
              Goodness Iyamah
            </span>
            {!scrolled && (
              <span
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "10px",
                  color: "var(--accent-ink)",
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  marginTop: "2px",
                }}
              >
                Full-Stack · AI & Web3 Engineer · Available
              </span>
            )}
          </motion.button>

          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <motion.button
              whileTap={{ scale: 0.97 }}
              transition={springPress}
              onClick={() => scrollTo("contact")}
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: "13px",
                fontWeight: 500,
                background: "var(--text-primary)",
                color: "var(--surface)",
                border: "none",
                borderRadius: "var(--radius-pill)",
                padding: "0 18px",
                minHeight: "44px",
                cursor: "pointer",
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
              }}
            >
              Get in Touch
            </motion.button>

            <motion.button
              whileTap={{ scale: 0.97 }}
              transition={springPress}
              onClick={() => scrollTo("about")}
              aria-label="About Goodness Iyamah"
              style={{
                width: "44px",
                height: "44px",
                borderRadius: "var(--radius-pill)",
                border: "1.5px solid var(--accent-border)",
                padding: "2px",
                background: "var(--surface)",
                cursor: "pointer",
                overflow: "hidden",
                flexShrink: 0,
              }}
            >
              <img
                src="https://avatars.githubusercontent.com/u/111782624?v=4"
                alt="Goodness Iyamah"
                width={40}
                height={40}
                style={{
                  width: "100%",
                  height: "100%",
                  borderRadius: "var(--radius-pill)",
                  objectFit: "cover",
                  display: "block",
                }}
              />
            </motion.button>
          </div>
        </motion.div>
      </header>

      {/* Floating Bottom Liquid Glass Navigation Dock */}
      <nav
        aria-label="Primary navigation"
        style={{
          position: "fixed",
          bottom: "max(16px, env(safe-area-inset-bottom, 16px))",
          left: "50%",
          transform: "translateX(-50%)",
          zIndex: 100,
          display: "flex",
          alignItems: "center",
          gap: "10px",
          maxWidth: "calc(100vw - 24px)",
          pointerEvents: "none",
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={springDefault}
          className="liquid-glass-strong liquid-glass-refract"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "4px",
            padding: "6px",
            borderRadius: "var(--radius-pill)",
            pointerEvents: "auto",
          }}
        >
          {NAV_ITEMS.map(({ label, href, icon: Icon }) => {
            const isActive = activeSection === href;
            return (
              <motion.button
                key={href}
                whileTap={{ scale: 0.97 }}
                transition={springPress}
                onClick={() => scrollTo(href)}
                aria-current={isActive ? "page" : undefined}
                style={{
                  position: "relative",
                  display: "flex",
                  flexDirection: "row",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "6px",
                  minHeight: "44px",
                  padding: "0 clamp(12px, 2.5vw, 18px)",
                  borderRadius: "var(--radius-pill)",
                  border: "none",
                  background: "transparent",
                  cursor: "pointer",
                  fontFamily: "var(--font-sans)",
                  fontSize: "13px",
                  fontWeight: isActive ? 600 : 500,
                  color: isActive ? "var(--text-primary)" : "var(--text-secondary)",
                  transition: "color 0.2s ease",
                  whiteSpace: "nowrap",
                }}
              >
                {isActive && (
                  <motion.span
                    layoutId="bottom-nav-active"
                    transition={springDefault}
                    style={{
                      position: "absolute",
                      inset: 0,
                      borderRadius: "var(--radius-pill)",
                      background: "rgba(0, 0, 0, 0.06)",
                      border: "1px solid rgba(255, 255, 255, 0.7)",
                      zIndex: -1,
                    }}
                  />
                )}
                <Icon size={16} strokeWidth={isActive ? 2.2 : 1.8} />
                <span>{label}</span>
              </motion.button>
            );
          })}
        </motion.div>

        {/* Separate round Liquid Glass Search / Quick Jump button */}
        <motion.button
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          whileTap={{ scale: 0.97 }}
          transition={springPress}
          onClick={() => {
            triggerHapticTick();
            setSearchOpen(true);
          }}
          aria-label="Search projects and sections"
          className="liquid-glass-strong liquid-glass-refract"
          style={{
            width: "56px",
            height: "56px",
            borderRadius: "var(--radius-pill)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "var(--text-primary)",
            cursor: "pointer",
            pointerEvents: "auto",
            flexShrink: 0,
          }}
        >
          <Search size={19} strokeWidth={2} />
        </motion.button>
      </nav>

      {/* Quick Search / Jump Glass Modal */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSearchOpen(false)}
            style={{
              position: "fixed",
              inset: 0,
              zIndex: 120,
              background: "rgba(0, 0, 0, 0.24)",
              backdropFilter: "blur(8px)",
              WebkitBackdropFilter: "blur(8px)",
              display: "flex",
              alignItems: "flex-end",
              justifyContent: "center",
              padding: "16px",
            }}
            className="md:items-center"
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.98 }}
              transition={springSheet}
              onClick={e => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-label="Quick search"
              className="liquid-glass-strong"
              style={{
                width: "100%",
                maxWidth: "520px",
                borderRadius: "var(--radius-card)",
                padding: "20px",
                background: "rgba(255, 255, 255, 0.9)",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "16px" }}>
                <Search size={18} style={{ color: "var(--text-tertiary)", flexShrink: 0 }} />
                <input
                  type="text"
                  autoFocus
                  value={query}
                  onChange={e => setQuery(e.target.value)}
                  placeholder="Search projects, tech, or jump to section..."
                  aria-label="Search projects or sections"
                  style={{
                    flex: 1,
                    border: "none",
                    background: "transparent",
                    fontFamily: "var(--font-sans)",
                    fontSize: "15px",
                    color: "var(--text-primary)",
                    padding: "8px 0",
                    minHeight: "44px",
                  }}
                />
                <motion.button
                  whileTap={{ scale: 0.97 }}
                  transition={springPress}
                  onClick={() => setSearchOpen(false)}
                  aria-label="Close search"
                  style={{
                    width: "44px",
                    height: "44px",
                    borderRadius: "var(--radius-pill)",
                    border: "1px solid var(--hairline)",
                    background: "var(--surface-raised)",
                    color: "var(--text-primary)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    cursor: "pointer",
                  }}
                >
                  <X size={16} />
                </motion.button>
              </div>

              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginBottom: "16px" }}>
                {NAV_ITEMS.map(item => (
                  <motion.button
                    key={item.href}
                    whileTap={{ scale: 0.97 }}
                    transition={springPress}
                    onClick={() => scrollTo(item.href)}
                    style={{
                      minHeight: "44px",
                      padding: "0 14px",
                      borderRadius: "var(--radius-pill)",
                      border: "1px solid var(--hairline)",
                      background: "var(--surface)",
                      color: "var(--text-primary)",
                      fontFamily: "var(--font-sans)",
                      fontSize: "13px",
                      fontWeight: 500,
                      cursor: "pointer",
                    }}
                  >
                    {item.label}
                  </motion.button>
                ))}
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: "6px", maxHeight: "260px", overflowY: "auto" }}>
                {filteredProjects.length > 0 ? (
                  filteredProjects.map(p => (
                    <motion.button
                      key={p.id}
                      whileTap={{ scale: 0.97 }}
                      transition={springPress}
                      onClick={() => scrollTo("work")}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        width: "100%",
                        minHeight: "48px",
                        padding: "10px 14px",
                        borderRadius: "var(--radius-sm)",
                        border: "1px solid var(--hairline)",
                        background: "var(--surface)",
                        cursor: "pointer",
                        textAlign: "left",
                      }}
                    >
                      <div>
                        <div style={{ fontSize: "14px", fontWeight: 500, color: "var(--text-primary)" }}>
                          {p.name}
                        </div>
                        <div style={{ fontSize: "12px", color: "var(--text-tertiary)" }}>
                          {p.type}
                        </div>
                      </div>
                      <ArrowUpRight size={16} style={{ color: "var(--accent-ink)" }} />
                    </motion.button>
                  ))
                ) : (
                  <p style={{ fontSize: "13px", color: "var(--text-tertiary)", textAlign: "center", padding: "16px 0" }}>
                    No matching projects found.
                  </p>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
