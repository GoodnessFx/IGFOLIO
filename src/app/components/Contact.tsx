import { useState, useRef } from "react";
import { motion, useInView } from "motion/react";
import emailjs from "@emailjs/browser";
import { cardRevealVariants, springPress, triggerHapticTick } from "../lib/motion";

const inputStyle: React.CSSProperties = {
  fontFamily: "var(--font-sans)",
  fontSize: "15px",
  color: "var(--text-primary)",
  background: "var(--surface-raised)",
  border: "1px solid var(--hairline)",
  borderRadius: "var(--radius-sm)",
  padding: "12px 16px",
  minHeight: "48px",
  width: "100%",
  boxSizing: "border-box",
  transition: "border-color 0.2s, background 0.2s",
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

  const mailtoHref = `mailto:goodnessiyamah1@gmail.com?subject=${encodeURIComponent(
    `Portfolio Inquiry from ${name || "Visitor"}`
  )}&body=${encodeURIComponent(
    `Name: ${name}\nCompany/Project: ${clinic || "N/A"}\nEmail: ${email}\n\n${message}`
  )}`;

  const submitForm = async () => {
    setLoading(true);
    setError(false);
    try {
      const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
      const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
      const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

      if (serviceId && templateId && publicKey) {
        await emailjs.send(
          serviceId,
          templateId,
          { name, clinic, email, message },
          publicKey
        );
      } else {
        const controller = new AbortController();
        const timeoutId = window.setTimeout(() => controller.abort(), 8000);
        try {
          const res = await fetch("https://formsubmit.co/ajax/goodnessiyamah1@gmail.com", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Accept: "application/json",
            },
            signal: controller.signal,
            body: JSON.stringify({
              name,
              company: clinic || "Not specified",
              email,
              message,
              _subject: `Portfolio Message from ${name}`,
              _template: "table",
            }),
          });
          if (!res.ok) throw new Error("Form submission failed");
          const data = await res.json().catch(() => null);
          if (data && (data.success === false || data.success === "false")) {
            throw new Error(data.message || "Form submission rejected");
          }
        } finally {
          window.clearTimeout(timeoutId);
        }
      }
      setSubmitted(true);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    triggerHapticTick();
    await submitForm();
  };

  return (
    <section
      id="contact"
      style={{
        background: "var(--surface-raised)",
        padding: "60px clamp(20px, 4vw, 48px)",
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
              marginBottom: "16px",
            }}
          >
            Connect
          </motion.div>

          <motion.h2
            custom={1}
            initial="hidden"
            animate={inView ? "show" : "hidden"}
            variants={cardRevealVariants}
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(32px, 4vw, 48px)",
              color: "var(--text-primary)",
              fontWeight: 400,
              lineHeight: 1.15,
              letterSpacing: "-0.02em",
              marginBottom: "20px",
            }}
          >
            Let's Build Something Great.
          </motion.h2>

          <motion.p
            custom={2}
            initial="hidden"
            animate={inView ? "show" : "hidden"}
            variants={cardRevealVariants}
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: "16px",
              color: "var(--text-secondary)",
              lineHeight: 1.75,
              marginBottom: "36px",
            }}
          >
            Have a protocol to audit, a website or mobile app to build, or an AI automation in mind? Tell me what you're working on and I'll reply within 12 hours.
          </motion.p>

          <motion.div
            custom={3}
            initial="hidden"
            animate={inView ? "show" : "hidden"}
            variants={cardRevealVariants}
            style={{ display: "flex", flexDirection: "column", gap: "12px" }}
          >
            <motion.a
              whileTap={{ scale: 0.97 }}
              transition={springPress}
              href="#contact"
              onClick={e => {
                e.preventDefault();
                triggerHapticTick();
                document.getElementById("contact-name")?.focus();
              }}
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: "15px",
                fontWeight: 500,
                background: "var(--accent)",
                color: "#FFFFFF",
                border: "none",
                borderRadius: "var(--radius-control)",
                padding: "0 24px",
                minHeight: "48px",
                textDecoration: "none",
                display: "inline-flex",
                alignItems: "center",
                width: "fit-content",
                boxShadow: "var(--shadow-sm)",
              }}
            >
              Start a Conversation →
            </motion.a>

            <a
              href="mailto:goodnessiyamah1@gmail.com"
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: "14px",
                color: "var(--text-secondary)",
                textDecoration: "none",
                display: "inline-flex",
                alignItems: "center",
                minHeight: "44px",
                gap: "6px",
              }}
            >
              goodnessiyamah1@gmail.com →
            </a>

            <a
              href="https://linkedin.com/in/goodnessiyamah"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: "14px",
                color: "var(--text-secondary)",
                textDecoration: "none",
                display: "inline-flex",
                alignItems: "center",
                minHeight: "44px",
              }}
            >
              LinkedIn →
            </a>
          </motion.div>
        </div>

        {/* Right — Matte Form Card */}
        <motion.div
          custom={1}
          initial="hidden"
          animate={inView ? "show" : "hidden"}
          variants={cardRevealVariants}
          style={{
            background: "var(--surface)",
            borderRadius: "var(--radius-card)",
            padding: "clamp(20px, 3.5vw, 32px)",
            boxShadow: "var(--shadow-md)",
            border: "1px solid var(--hairline)",
          }}
        >
          {submitted ? (
            <div style={{ textAlign: "center", padding: "40px 20px" }}>
              <p
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "24px",
                  color: "var(--accent-ink)",
                  lineHeight: 1.5,
                  margin: "0 0 16px",
                }}
              >
                Message received. I'll respond within 12 hours.
              </p>
              <motion.button
                whileTap={{ scale: 0.97 }}
                transition={springPress}
                type="button"
                onClick={() => {
                  triggerHapticTick();
                  setSubmitted(false);
                  setName("");
                  setClinic("");
                  setEmail("");
                  setMessage("");
                }}
                style={{
                  fontFamily: "var(--font-sans)",
                  fontSize: "13px",
                  fontWeight: 500,
                  color: "var(--text-primary)",
                  background: "var(--surface-raised)",
                  border: "1px solid var(--hairline)",
                  borderRadius: "var(--radius-pill)",
                  padding: "0 20px",
                  minHeight: "44px",
                  cursor: "pointer",
                }}
              >
                Send Another Message
              </motion.button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              <div>
                <label htmlFor="contact-name" className="sr-only">Your Name</label>
                <input
                  id="contact-name"
                  type="text"
                  placeholder="Your Name"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  required
                  style={inputStyle}
                />
              </div>

              <div>
                <label htmlFor="contact-clinic" className="sr-only">Company or Project</label>
                <input
                  id="contact-clinic"
                  type="text"
                  placeholder="Company or Project Name"
                  value={clinic}
                  onChange={e => setClinic(e.target.value)}
                  style={inputStyle}
                />
              </div>

              <div>
                <label htmlFor="contact-email" className="sr-only">Email Address</label>
                <input
                  id="contact-email"
                  type="email"
                  placeholder="Email Address"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  required
                  style={inputStyle}
                />
              </div>

              <div>
                <label htmlFor="contact-message" className="sr-only">What do you need?</label>
                <textarea
                  id="contact-message"
                  placeholder="What do you need?"
                  value={message}
                  onChange={e => setMessage(e.target.value)}
                  required
                  rows={5}
                  style={{ ...inputStyle, resize: "vertical", minHeight: "120px" }}
                />
              </div>

              {error && (
                <div
                  role="alert"
                  style={{
                    background: "var(--danger-soft)",
                    borderRadius: "var(--radius-sm)",
                    padding: "12px 14px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: "12px",
                    flexWrap: "wrap",
                  }}
                >
                  <p
                    style={{
                      fontFamily: "var(--font-sans)",
                      fontSize: "13px",
                      color: "var(--danger)",
                      margin: 0,
                    }}
                  >
                    Couldn't send right now. Please try again or email goodnessiyamah1@gmail.com.
                  </p>
                  <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                    <motion.button
                      whileTap={{ scale: 0.97 }}
                      transition={springPress}
                      type="button"
                      onClick={() => {
                        triggerHapticTick();
                        submitForm();
                      }}
                      style={{
                        fontFamily: "var(--font-sans)",
                        fontSize: "12px",
                        fontWeight: 600,
                        color: "var(--danger)",
                        background: "var(--surface)",
                        border: "1px solid var(--danger)",
                        borderRadius: "var(--radius-pill)",
                        padding: "0 14px",
                        minHeight: "36px",
                        cursor: "pointer",
                      }}
                    >
                      Retry
                    </motion.button>
                    <a
                      href={mailtoHref}
                      style={{
                        fontFamily: "var(--font-sans)",
                        fontSize: "12px",
                        fontWeight: 600,
                        color: "var(--text-primary)",
                        background: "var(--surface)",
                        border: "1px solid var(--hairline-strong)",
                        borderRadius: "var(--radius-pill)",
                        padding: "0 14px",
                        minHeight: "36px",
                        display: "inline-flex",
                        alignItems: "center",
                        textDecoration: "none",
                      }}
                    >
                      Open Email App
                    </a>
                  </div>
                </div>
              )}

              <motion.button
                whileTap={{ scale: 0.97 }}
                transition={springPress}
                type="submit"
                disabled={loading}
                style={{
                  fontFamily: "var(--font-sans)",
                  fontSize: "15px",
                  fontWeight: 500,
                  background: "var(--accent)",
                  opacity: loading ? 0.7 : 1,
                  color: "#FFFFFF",
                  border: "none",
                  borderRadius: "var(--radius-control)",
                  minHeight: "48px",
                  padding: "0 20px",
                  cursor: loading ? "not-allowed" : "pointer",
                  width: "100%",
                  boxShadow: "var(--shadow-sm)",
                }}
              >
                {loading ? "Sending..." : "Send Message →"}
              </motion.button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
