import { Suspense, lazy } from "react";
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
    <div
      style={{
        height: "200px",
        background: "#FAFAF8",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    />
  );
}

export default function App() {
  return (
    <div style={{ minHeight: "100vh", background: "#FAFAF8" }}>
      <Nav />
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
      <Footer />
    </div>
  );
}
