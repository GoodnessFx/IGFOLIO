import { Github, Linkedin, Twitter, Mail } from "lucide-react";

export function Footer() {
  const socials = [
    { icon: <Github size={18} />, href: "https://github.com/GoodnessFx", label: "GitHub" },
    { icon: <Linkedin size={18} />, href: "https://linkedin.com/in/goodnessiyamah", label: "LinkedIn" },
    { icon: <Twitter size={18} />, href: "https://x.com/IGoodnessIyamah", label: "X/Twitter" },
    { icon: <Mail size={18} />, href: "mailto:goodnessiyamah1@gmail.com", label: "Email" },
  ];

  return (
    <footer
      style={{
        background: "#FAFAF8",
        borderTop: "1px solid #E5E1DA",
        padding: "40px clamp(20px, 5vw, 60px)",
        textAlign: "center",
      }}
    >
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <div style={{ display: "flex", justifyContent: "center", gap: "20px", marginBottom: "20px" }}>
          {socials.map(s => (
            <a
              key={s.label}
              href={s.href}
              target={s.href.startsWith("mailto") ? undefined : "_blank"}
              rel="noopener noreferrer"
              aria-label={s.label}
              style={{
                color: "#717171",
                textDecoration: "none",
                transition: "color 0.2s",
                display: "flex",
                alignItems: "center",
              }}
              onMouseEnter={e => (e.currentTarget.style.color = "#B8935A")}
              onMouseLeave={e => (e.currentTarget.style.color = "#717171")}
            >
              {s.icon}
            </a>
          ))}
        </div>
        <p
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: "12px",
            color: "#717171",
            margin: 0,
          }}
        >
          © 2026 Goodness Iyamah — Websites That Book Patients
        </p>
      </div>
    </footer>
  );
}
