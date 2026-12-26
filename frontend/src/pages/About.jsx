import { motion } from "framer-motion";
import { aboutHighlights, aboutIntro } from "../data/about";

export default function About() {
  return (
    <section id="about" className="dh-section">
      <p className="dh-eyebrow">Who I am</p>
      <h2 className="dh-section-title">About Me</h2>

      <p style={{ color: "var(--text-dim)", fontSize: "1.05rem", lineHeight: 1.8, maxWidth: 640 }}>
        {aboutIntro}
      </p>

      <div className="dh-about__grid">
        {aboutHighlights.map((c, i) => (
          <motion.div
            key={c.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="dh-card"
          >
            <div className="dh-about__card-icon">{c.icon}</div>
            <div className="dh-about__card-title">{c.title}</div>
            <div className="dh-about__card-sub">{c.sub}</div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
