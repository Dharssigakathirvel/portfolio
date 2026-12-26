import { useState } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { FiSend, FiCheckCircle, FiAlertCircle } from "react-icons/fi";
import { sendContact } from "../../utils/api";
import styles from "./ContactSection.module.css";

const INITIAL = { name: "", email: "", subject: "", message: "" };

export default function ContactSection() {
  const [form, setForm] = useState(INITIAL);
  const [status, setStatus] = useState("idle"); // idle | loading | success | error
  const [errMsg, setErrMsg] = useState("");
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });

  const handle = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    setStatus("loading");
    try {
      await sendContact(form);
      setStatus("success");
      setForm(INITIAL);
    } catch (err) {
      setStatus("error");
      setErrMsg(err.response?.data?.error || "Something went wrong. Please try again.");
    }
  };

  return (
    <section className="section" id="contact" ref={ref}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className={styles.header}
        >
          <p className="section-label">Contact</p>
          <h2 className="section-title">
            Let's <span className="gradient-text">work together</span>
          </h2>
          <p className={styles.sub}>
            Have a project in mind? Drop a message — I respond within 24 hours.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.15 }}
          className={`card ${styles.formCard}`}
        >
          {status === "success" ? (
            <div className={styles.success}>
              <FiCheckCircle size={48} color="var(--green)" />
              <h3>Message sent!</h3>
              <p>Thanks for reaching out. I'll get back to you soon.</p>
              <button className="btn btn-outline" onClick={() => setStatus("idle")}>
                Send another
              </button>
            </div>
          ) : (
            <form onSubmit={submit} noValidate>
              <div className={styles.row}>
                <div className={styles.field}>
                  <label htmlFor="name">Name</label>
                  <input id="name" name="name" type="text" required
                    placeholder="Your Name" value={form.name} onChange={handle} />
                </div>
                <div className={styles.field}>
                  <label htmlFor="email">Email</label>
                  <input id="email" name="email" type="email" required
                    placeholder="your@email.com" value={form.email} onChange={handle} />
                </div>
              </div>
              <div className={styles.field}>
                <label htmlFor="subject">Subject</label>
                <input id="subject" name="subject" type="text" required
                  placeholder="Project collaboration" value={form.subject} onChange={handle} />
              </div>
              <div className={styles.field}>
                <label htmlFor="message">Message</label>
                <textarea id="message" name="message" rows={5} required
                  placeholder="Tell me about your project..."
                  value={form.message} onChange={handle} />
              </div>

              {status === "error" && (
                <div className={styles.error}>
                  <FiAlertCircle size={16} /> {errMsg}
                </div>
              )}

              <button type="submit" className="btn btn-primary"
                disabled={status === "loading"} style={{ width: "100%", justifyContent: "center" }}>
                {status === "loading" ? "Sending…" : <><FiSend size={16} /> Send Message</>}
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
