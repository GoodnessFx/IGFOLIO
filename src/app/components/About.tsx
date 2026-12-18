import { useRef } from "react";
import { motion, useInView } from "motion/react";
import { Github, Linkedin, Twitter, Mail } from "lucide-react";

const reveal = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.25, 0.1, 0.25, 1] } },
};

export function About() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  const socials = [
    {
      label: "GitHub",
      icon: <Github size={14} />,
      href: "https://github.com/GoodnessFx",
    },
    {
      label: "LinkedIn",
      icon: <Linkedin size={14} />,
      href: "https://linkedin.com/in/goodnessiyamah",
    },
    {
      label: "X / Twitter",
      icon: <Twitter size={14} />,
      href: "https://x.com/IGoodnessIyamah",
    },
    {
      label: "Email",
      icon: <Mail size={14} />,
      href: "mailto:goodnessiyamah1@gmail.com",
    },
  ];

  return (
    <section
      id="about"
      style={{
        background: "#F4F1EC",
        padding: "100px clamp(20px, 5vw, 60px)",
      }}
    >
      <div
        ref={ref}
        className="spa-about-grid"
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
        }}
      >
        {/* Photo column */}
        <motion.div
          initial="hidden"
          animate={inView ? "show" : "hidden"}
          variants={reveal}
          style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "24px" }}
        >
          <div
            style={{
              width: "280px",
              height: "280px",
              borderRadius: "50%",
              overflow: "hidden",
              border: "3px solid #E8D5B7",
              boxShadow: "0 8px 40px rgba(184,147,90,0.18)",
              transition: "transform 0.3s ease",
            }}
            onMouseEnter={e => ((e.currentTarget as HTMLDivElement).style.transform = "scale(1.02)")}
            onMouseLeave={e => ((e.currentTarget as HTMLDivElement).style.transform = "scale(1)")}
          >
            <img
              src="https://avatars.githubusercontent.com/u/111782624?v=4"
              alt="Goodness Iyamah"
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          </div>

          {/* Social links */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", justifyContent: "center" }}>
            {socials.map(s => (
              <a
                key={s.label}
                href={s.href}
                target={s.href.startsWith("mailto") ? undefined : "_blank"}
                rel="noopener noreferrer"
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: "12px",
                  color: "#717171",
                  border: "1px solid #E5E1DA",
                  borderRadius: "20px",
                  padding: "5px 12px",
                  textDecoration: "none",
                  display: "flex",
                  alignItems: "center",
                  gap: "5px",
                  transition: "border-color 0.2s, color 0.2s",
                }}
                onMouseEnter={e => {
                  const el = e.currentTarget as HTMLAnchorElement;
                  el.style.borderColor = "#B8935A";
                  el.style.color = "#B8935A";
                }}
                onMouseLeave={e => {
                  const el = e.currentTarget as HTMLAnchorElement;
                  el.style.borderColor = "#E5E1DA";
                  el.style.color = "#717171";
                }}
              >
                {s.icon} {s.label} ↗
              </a>
            ))}
          </div>
        </motion.div>

        {/* Copy column */}
        <div>
          <motion.div
            initial="hidden"
            animate={inView ? "show" : "hidden"}
            variants={reveal}
            transition={{ delay: 0.1 }}
            style={{
              fontFamily: "'DM Mono', monospace",
              fontSize: "11px",
              color: "#B8935A",
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              marginBottom: "20px",
            }}
          >
            Who I Am
          </motion.div>

          <motion.p
            initial="hidden"
            animate={inView ? "show" : "hidden"}
            variants={reveal}
            transition={{ delay: 0.15 }}
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "clamp(18px, 2.5vw, 22px)",
              color: "#141414",
              lineHeight: 1.85,
              marginBottom: "20px",
              fontWeight: 400,
            }}
          >
            "I'm Goodness — a web developer who stopped building generic sites and started building booking machines."
          </motion.p>

          <motion.div
            initial="hidden"
            animate={inView ? "show" : "hidden"}
            variants={reveal}
            transition={{ delay: 0.22 }}
          >
            <p
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: "15px",
                color: "#717171",
                lineHeight: 1.85,
                marginBottom: "16px",
              }}
            >
              I study what makes patients trust a clinic online. I know which layouts convert cold traffic into consultations, which colors signal 'premium', and what first-time visitors need to see before they'll hand over their phone number.
            </p>
            <p
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: "15px",
                color: "#717171",
                lineHeight: 1.85,
                marginBottom: "16px",
              }}
            >
              I work with med spas and aesthetic clinics across the US, UAE, and Australia. I'm timezone-flexible, I respond within hours, and I don't disappear after launch.
            </p>
            <p
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: "15px",
                color: "#717171",
                lineHeight: 1.85,
                marginBottom: "32px",
              }}
            >
              You don't get a contractor. You get a partner who thinks about what your website needs six months from now.
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            animate={inView ? "show" : "hidden"}
            variants={reveal}
            transition={{ delay: 0.3 }}
            style={{ display: "flex", flexDirection: "column", gap: "10px" }}
          >
            <div
              style={{
                fontFamily: "'DM Mono', monospace",
                fontSize: "11px",
                color: "#B8935A",
                letterSpacing: "0.06em",
              }}
            >
              AVAILABLE FOR:{" "}
              <span style={{ color: "#717171" }}>Contract · Full-time retainer · One-off projects</span>
            </div>
            <div
              style={{
                fontFamily: "'DM Mono', monospace",
                fontSize: "11px",
                color: "#B8935A",
                letterSpacing: "0.06em",
              }}
            >
              RESPONSE TIME:{" "}
              <span style={{ color: "#717171" }}>Under 12 hours</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
