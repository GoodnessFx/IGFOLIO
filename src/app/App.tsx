import { Suspense, lazy, useEffect, useState } from "react";
import { MotionConfig } from "motion/react";
import { WifiOff } from "lucide-react";
import { Nav } from "./components/Nav";
import { Hero } from "./components/Hero";
import { TrustBar } from "./components/TrustBar";
import { Footer } from "./components/Footer";

const ProblemSection = lazy(() => import("./components/ProblemSection").then(m => ({ default: m.ProblemSection })));
const Services = lazy(() => import("./components/Services").then(m => ({ default: m.Services })));
const Projects = lazy(() => import("./components/Projects").then(m => ({ default: m.Projects })));
const About = lazy(() => import("./components/About").then(m => ({ default: m.About })));
const Testimonial = lazy(() => import("./components/Testimonial").then(m => ({ default: m.Testimonial })));
const Process = lazy(() => import("./components/Process").then(m => ({ default: m.Process })));
const Contact = lazy(() => import("./components/Contact").then(m => ({ default: m.Contact })));

function SectionFallback() {
  return (
    <section
      aria-busy="true"
      aria-label="Loading section"
      style={{
        padding: "72px clamp(20px, 5vw, 60px)",
        background: "var(--bg)",
      }}
    >
      <div style={{ maxWidth: "1100px", margin: "0 auto", display: "grid", gap: "20px" }}>
        <div
          className="shimmer-skeleton"
          style={{ height: "20px", width: "160px", borderRadius: "var(--radius-pill)" }}
        />
        <div
          className="shimmer-skeleton"
          style={{ height: "44px", width: "min(420px, 85%)", borderRadius: "var(--radius-sm)" }}
        />
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: "20px",
            marginTop: "12px",
          }}
        >
          {[0, 1, 2].map(i => (
            <div
              key={i}
              className="shimmer-skeleton"
              style={{ height: "180px", borderRadius: "var(--radius-card)" }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default function App() {
  const [isPageHidden, setIsPageHidden] = useState(
    typeof document !== "undefined" ? document.hidden : false
  );
  const [isOffline, setIsOffline] = useState(
    typeof navigator !== "undefined" ? !navigator.onLine : false
  );

  useEffect(() => {
    const onVisibility = () => setIsPageHidden(document.hidden);
    const onOnline = () => setIsOffline(false);
    const onOffline = () => setIsOffline(true);

    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("online", onOnline);
    window.addEventListener("offline", onOffline);
    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("online", onOnline);
      window.removeEventListener("offline", onOffline);
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div
        style={{
          minHeight: "100vh",
          background: "var(--bg)",
          position: "relative",
          overflowX: "clip",
        }}
      >
        {/* Soft ambient color glow behind content so Liquid Glass has depth to bend */}
        <div
          aria-hidden="true"
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 0,
            pointerEvents: "none",
            overflow: "hidden",
          }}
        >
          <div
            className={`ambient-glow${isPageHidden ? " paused" : ""}`}
            style={{
              position: "absolute",
              top: "-12%",
              right: "-8%",
              width: "min(620px, 75vw)",
              height: "min(620px, 75vw)",
              borderRadius: "50%",
              background:
                "radial-gradient(circle, rgba(232, 213, 183, 0.42) 0%, rgba(184, 147, 90, 0.12) 48%, rgba(255, 255, 255, 0) 72%)",
              filter: "blur(48px)",
            }}
          />
          <div
            className={`ambient-glow${isPageHidden ? " paused" : ""}`}
            style={{
              position: "absolute",
              bottom: "8%",
              left: "-10%",
              width: "min(560px, 70vw)",
              height: "min(560px, 70vw)",
              borderRadius: "50%",
              background:
                "radial-gradient(circle, rgba(214, 226, 240, 0.40) 0%, rgba(244, 241, 236, 0.28) 48%, rgba(255, 255, 255, 0) 72%)",
              filter: "blur(56px)",
              animationDelay: "-7s",
            }}
          />
        </div>

        {/* Kind offline banner */}
        {isOffline && (
          <div
            role="status"
            aria-live="polite"
            className="liquid-glass-strong"
            style={{
              position: "fixed",
              top: "76px",
              left: "50%",
              transform: "translateX(-50%)",
              zIndex: 95,
              borderRadius: "var(--radius-pill)",
              padding: "8px 16px",
              display: "flex",
              alignItems: "center",
              gap: "8px",
              fontFamily: "var(--font-sans)",
              fontSize: "13px",
              color: "var(--text-primary)",
            }}
          >
            <WifiOff size={14} style={{ color: "var(--accent-ink)" }} />
            <span>You're offline — browsing cached portfolio.</span>
          </div>
        )}

        <Nav />

        <main style={{ position: "relative", zIndex: 1 }}>
          <Hero />
          <TrustBar />
          <Suspense fallback={<SectionFallback />}>
            <ProblemSection />
          </Suspense>
          <Suspense fallback={<SectionFallback />}>
            <Services />
          </Suspense>
          <Suspense fallback={<SectionFallback />}>
            <Projects />
          </Suspense>
          <Suspense fallback={<SectionFallback />}>
            <About />
          </Suspense>
          <Suspense fallback={<SectionFallback />}>
            <Testimonial />
          </Suspense>
          <Suspense fallback={<SectionFallback />}>
            <Process />
          </Suspense>
          <Suspense fallback={<SectionFallback />}>
            <Contact />
          </Suspense>
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}
