import { Github, Linkedin, Mail } from "lucide-react";
import { XIcon } from "./XIcon";
import { motion } from "motion/react";
import { springPress, triggerHapticTick } from "../lib/motion";

export function Footer() {
  const socials = [
    { icon: <Github size={18} />, href: "https://github.com/GoodnessFx", label: "GitHub" },
    { icon: <Linkedin size={18} />, href: "https://linkedin.com/in/goodnessiyamah", label: "LinkedIn" },
    { icon: <XIcon size={16} />, href: "https://x.com/IGoodnessIyamah", label: "X" },
    { icon: <Mail size={18} />, href: "mailto:goodnessiyamah1@gmail.com", label: "Email" },
  ];

  return (
    <footer
      style={{
        background: "var(--bg)",
        borderTop: "1px solid var(--hairline)",
        padding: "32px clamp(20px, 4vw, 48px) calc(92px + env(safe-area-inset-bottom, 0px))",
        textAlign: "center",
      }}
    >
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <div style={{ display: "flex", justifyContent: "center", gap: "12px", marginBottom: "20px" }}>
          {socials.map(s => (
            <motion.a
              key={s.label}
              whileTap={{ scale: 0.97 }}
              transition={springPress}
              onClick={() => triggerHapticTick()}
              href={s.href}
              target={s.href.startsWith("mailto") ? undefined : "_blank"}
              rel="noopener noreferrer"
              aria-label={s.label}
              style={{
                width: "44px",
                height: "44px",
                borderRadius: "var(--radius-pill)",
                background: "var(--surface)",
                border: "1px solid var(--hairline)",
                color: "var(--text-secondary)",
                textDecoration: "none",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: "var(--shadow-sm)",
              }}
            >
              {s.icon}
            </motion.a>
          ))}
        </div>
        <p
          style={{
            fontFamily: "var(--font-sans)",
            fontSize: "12px",
            color: "var(--text-tertiary)",
            margin: 0,
          }}
        >
          © 2026 Goodness Iyamah · Blockchain Auditor &amp; Software Engineer
        </p>
      </div>
    </footer>
  );
}
