import { useState, useRef } from "react";
import { motion, useInView } from "motion/react";
import emailjs from "@emailjs/browser";

const reveal = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.25, 0.1, 0.25, 1] } },
};

const inputStyle: React.CSSProperties = {
  fontFamily: "'DM Sans', sans-serif",
  fontSize: "15px",
  color: "#141414",
  background: "#FFFFFF",
  border: "1px solid #E5E1DA",
  borderRadius: "8px",
  padding: "12px 16px",
  width: "100%",
  outline: "none",
  transition: "border-color 0.2s",
  boxSizing: "border-box",
};

export function Contact() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  const [name, setName] = useState("");
  const [clinic, setClinic] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(false);
    try {
      await emailjs.send(
        "YOUR_SERVICE_ID",
        "YOUR_TEMPLATE_ID",
        { name, clinic, email, message },
        "YOUR_PUBLIC_KEY"
      );
      setSubmitted(true);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="contact"
      style={{
        background: "#F4F1EC",
        padding: "100px clamp(20px, 5vw, 60px)",
      }}
    >
      <div
        ref={ref}
        className="spa-contact-grid"
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
        }}
      >
        {/* Left */}
        <div>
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
              marginBottom: "16px",
            }}
          >
            Connect
          </motion.div>

          <motion.h2
            initial="hidden"
            animate={inView ? "show" : "hidden"}
            variants={reveal}
            transition={{ delay: 0.08 }}
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "clamp(32px, 4vw, 48px)",
              color: "#141414",
              fontWeight: 400,
              lineHeight: 1.15,
              letterSpacing: "-0.02em",
              marginBottom: "20px",
            }}
          >
            Let's Fill Your Appointment Book.
          </motion.h2>

          <motion.p
            initial="hidden"
            animate={inView ? "show" : "hidden"}
            variants={reveal}
            transition={{ delay: 0.16 }}
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: "16px",
              color: "#717171",
              lineHeight: 1.75,
              marginBottom: "36px",
            }}
          >
            Book a free 30-minute strategy call. I'll audit your current site (or lack of one) and tell you exactly what's costing you bookings.
          </motion.p>

          <motion.div
            initial="hidden"
            animate={inView ? "show" : "hidden"}
            variants={reveal}
            transition={{ delay: 0.24 }}
            style={{ display: "flex", flexDirection: "column", gap: "14px" }}
          >
            <a
              href="#"
              onClick={e => { e.preventDefault(); document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" }); }}
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: "15px",
                fontWeight: 500,
                background: "#B8935A",
                color: "#FFFFFF",
                border: "none",
                borderRadius: "8px",
                padding: "13px 24px",
                textDecoration: "none",
                display: "inline-block",
                transition: "opacity 0.2s",
                width: "fit-content",
              }}
              onMouseEnter={e => (e.currentTarget.style.opacity = "0.87")}
              onMouseLeave={e => (e.currentTarget.style.opacity = "1")}
            >
              Book a Free Call →
            </a>

            <a
              href="mailto:goodnessiyamah1@gmail.com"
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: "14px",
                color: "#717171",
                textDecoration: "none",
                display: "flex",
                alignItems: "center",
                gap: "6px",
                transition: "color 0.2s",
              }}
              onMouseEnter={e => (e.currentTarget.style.color = "#141414")}
              onMouseLeave={e => (e.currentTarget.style.color = "#717171")}
            >
              goodnessiyamah1@gmail.com →
            </a>

            <a
              href="https://linkedin.com/in/goodnessiyamah"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: "14px",
                color: "#717171",
                textDecoration: "none",
                transition: "color 0.2s",
              }}
              onMouseEnter={e => (e.currentTarget.style.color = "#141414")}
              onMouseLeave={e => (e.currentTarget.style.color = "#717171")}
            >
              LinkedIn →
            </a>
          </motion.div>
        </div>

        {/* Right — Form */}
        <motion.div
          initial="hidden"
          animate={inView ? "show" : "hidden"}
          variants={reveal}
          transition={{ delay: 0.12 }}
          style={{
            background: "#FFFFFF",
            borderRadius: "16px",
            padding: "clamp(24px, 4vw, 40px)",
            boxShadow: "0 2px 24px rgba(0,0,0,0.07)",
            border: "1px solid #E5E1DA",
          }}
        >
          {submitted ? (
            <div style={{ textAlign: "center", padding: "40px 20px" }}>
              <p
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: "22px",
                  color: "#B8935A",
                  lineHeight: 1.5,
                  margin: 0,
                }}
              >
                Message received. I'll respond within 12 hours.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              <div>
                <input
                  type="text"
                  placeholder="Your Name"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  required
                  style={inputStyle}
                  onFocus={e => (e.currentTarget.style.borderColor = "#B8935A")}
                  onBlur={e => (e.currentTarget.style.borderColor = "#E5E1DA")}
                />
              </div>

              <div>
                <input
                  type="text"
                  placeholder="Clinic Name"
                  value={clinic}
                  onChange={e => setClinic(e.target.value)}
                  style={inputStyle}
                  onFocus={e => (e.currentTarget.style.borderColor = "#B8935A")}
                  onBlur={e => (e.currentTarget.style.borderColor = "#E5E1DA")}
                />
              </div>

              <div>
                <input
                  type="email"
                  placeholder="Email Address"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  required
                  style={inputStyle}
                  onFocus={e => (e.currentTarget.style.borderColor = "#B8935A")}
                  onBlur={e => (e.currentTarget.style.borderColor = "#E5E1DA")}
                />
              </div>

              <div>
                <textarea
                  placeholder="What do you need?"
                  value={message}
                  onChange={e => setMessage(e.target.value)}
                  required
                  rows={5}
                  style={{ ...inputStyle, resize: "vertical", minHeight: "120px" }}
                  onFocus={e => (e.currentTarget.style.borderColor = "#B8935A")}
                  onBlur={e => (e.currentTarget.style.borderColor = "#E5E1DA")}
                />
              </div>

              {error && (
                <p
                  style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: "13px",
                    color: "#c0392b",
                    margin: 0,
                  }}
                >
                  Something went wrong. Please email me directly at goodnessiyamah1@gmail.com
                </p>
              )}

              <button
                type="submit"
                disabled={loading}
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: "15px",
                  fontWeight: 500,
                  background: loading ? "#c8a87a" : "#B8935A",
                  color: "#FFFFFF",
                  border: "none",
                  borderRadius: "8px",
                  padding: "14px",
                  cursor: loading ? "not-allowed" : "pointer",
                  transition: "opacity 0.2s",
                  width: "100%",
                }}
                onMouseEnter={e => { if (!loading) e.currentTarget.style.opacity = "0.87"; }}
                onMouseLeave={e => (e.currentTarget.style.opacity = "1")}
              >
                {loading ? "Sending..." : "Send Message →"}
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
