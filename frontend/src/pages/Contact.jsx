import { useState } from "react";
import { AlertCircle, CheckCircle2, ExternalLink, Loader2, Mail, Send } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";
import { PROFILE_LINKS } from "../data/profileLinks";

const FORMSPREE_ENDPOINT = "https://formspree.io/f/maejaepy";
const INITIAL = { name: "", email: "", message: "" };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Contact() {
  const [form, setForm] = useState(INITIAL);
  const [status, setStatus] = useState("idle"); // "idle" | "submitting" | "success" | "error"
  const [feedback, setFeedback] = useState("");

  const isSubmitting = status === "submitting";

  const handleChange = (e) => {
    if (status === "error" || status === "success") {
      setStatus("idle");
      setFeedback("");
    }
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    const name = form.name.trim();
    const email = form.email.trim();
    const message = form.message.trim();

    if (!name || !email || !message) {
      setStatus("error");
      setFeedback("Please fill in your name, email address, and message.");
      return;
    }
    if (!EMAIL_RE.test(email)) {
      setStatus("error");
      setFeedback("Please enter a valid email address so Dharssiga can reply to you.");
      return;
    }

    setStatus("submitting");
    setFeedback("");

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          _replyto: email,
          _subject: `Portfolio Contact – ${name}`,
          message,
        }),
      });

      let data = null;
      try {
        data = await response.json();
      } catch {
        data = null;
      }

      if (!response.ok || (data && data.ok === false)) {
        const apiErrors = Array.isArray(data?.errors)
          ? data.errors.map((err) => err?.message).filter(Boolean).join(" ")
          : "";
        const errorMessage =
          apiErrors ||
          data?.error ||
          `Submission failed (HTTP ${response.status}). Please try again later or email ${PROFILE_LINKS.email} directly.`;
        setStatus("error");
        setFeedback(errorMessage);
        return;
      }

      setStatus("success");
      setFeedback(
        "Thank you for reaching out! Your message has been sent successfully. I'll get back to you soon."
      );
      setForm(INITIAL);
    } catch {
      setStatus("error");
      setFeedback(
        `Could not reach the form service. Please check your internet connection and try again or email ${PROFILE_LINKS.email} directly.`
      );
    }
  };

  return (
    <section id="contact" className="dh-section">
      <p className="dh-eyebrow">Get in touch</p>
      <h2 className="dh-section-title">Contact</h2>

      <p style={{ color: "var(--text-dim)", marginBottom: "2rem", maxWidth: 540, lineHeight: 1.7 }}>
        Have a project in mind or want to connect? Send a message using the form below, or reach out directly at{" "}
        <a href={`mailto:${PROFILE_LINKS.email}`} style={{ color: "var(--rose)", textDecoration: "none" }}>
          {PROFILE_LINKS.email}
        </a>
        .
      </p>

      <div className="dh-contact__layout">
        <form onSubmit={handleSubmit} className="dh-contact__form" noValidate aria-busy={isSubmitting}>
          <input
            className="dh-input"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Your name"
            aria-label="Your name"
            disabled={isSubmitting}
            required
          />
          <input
            className="dh-input"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            placeholder="your@email.com"
            aria-label="Your email address"
            disabled={isSubmitting}
            required
          />
          <textarea
            className="dh-input"
            name="message"
            value={form.message}
            onChange={handleChange}
            placeholder="Your message..."
            aria-label="Your message"
            rows={5}
            disabled={isSubmitting}
            required
            style={{ resize: "vertical" }}
          />

          <button
            type="submit"
            className="dh-btn dh-btn--primary"
            disabled={isSubmitting}
            style={{
              alignSelf: "flex-start",
              border: "none",
              display: "inline-flex",
              alignItems: "center",
              gap: "0.48rem",
              opacity: isSubmitting ? 0.72 : 1,
              cursor: isSubmitting ? "not-allowed" : "pointer",
            }}
          >
            {isSubmitting ? (
              <>
                <Loader2 size={15} className="dh-spin" />
                Sending...
              </>
            ) : (
              <>
                <Send size={15} />
                Send Message
              </>
            )}
          </button>

          {status === "error" && feedback && (
            <div
              role="alert"
              style={{
                display: "flex",
                alignItems: "flex-start",
                gap: "0.5rem",
                color: "#fca5a5",
                background: "rgba(239, 68, 68, 0.1)",
                border: "1px solid rgba(239, 68, 68, 0.35)",
                borderRadius: "10px",
                padding: "0.75rem 0.9rem",
                fontSize: "0.86rem",
                lineHeight: 1.5,
              }}
            >
              <AlertCircle size={16} style={{ flexShrink: 0, marginTop: 2 }} />
              <span>{feedback}</span>
            </div>
          )}

          {status === "success" && feedback && (
            <div
              role="status"
              style={{
                display: "flex",
                alignItems: "flex-start",
                gap: "0.5rem",
                color: "#86efac",
                background: "rgba(34, 197, 94, 0.1)",
                border: "1px solid rgba(34, 197, 94, 0.35)",
                borderRadius: "10px",
                padding: "0.75rem 0.9rem",
                fontSize: "0.86rem",
                lineHeight: 1.5,
              }}
            >
              <CheckCircle2 size={16} style={{ flexShrink: 0, marginTop: 2 }} />
              <span>{feedback}</span>
            </div>
          )}
        </form>

        <div className="dh-contact__profiles">
          <p style={{ margin: "0 0 0.75rem", fontSize: "0.78rem", letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--rose)", fontWeight: 600 }}>
            Direct Links
          </p>
          <a href={`mailto:${PROFILE_LINKS.email}`} className="dh-contact__profile-link">
            <Mail size={16} />
            <span>{PROFILE_LINKS.email}</span>
          </a>
          <a href={PROFILE_LINKS.linkedin} target="_blank" rel="noreferrer" className="dh-contact__profile-link">
            <FaLinkedin size={16} />
            <span>LinkedIn</span>
            <ExternalLink size={12} style={{ marginLeft: "auto", opacity: 0.6 }} />
          </a>
          <a href={PROFILE_LINKS.github} target="_blank" rel="noreferrer" className="dh-contact__profile-link">
            <FaGithub size={16} />
            <span>GitHub</span>
            <ExternalLink size={12} style={{ marginLeft: "auto", opacity: 0.6 }} />
          </a>
          <a href={PROFILE_LINKS.leetcode} target="_blank" rel="noreferrer" className="dh-contact__profile-link">
            <SiLeetcode size={16} />
            <span>LeetCode</span>
            <ExternalLink size={12} style={{ marginLeft: "auto", opacity: 0.6 }} />
          </a>
        </div>
      </div>
    </section>
  );
}
