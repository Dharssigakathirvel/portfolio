import { useState } from "react";
import { motion } from "framer-motion";
import { competitions, roles } from "../data/achievements";
import AchievementModal from "../components/AchievementModal";

function AchieveCard({ item, i, delay, onSelect }) {
  const handleKeyDown = (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onSelect(item);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: delay + i * 0.08 }}
      className="dh-card dh-card--interactive"
      role="button"
      tabIndex={0}
      aria-label={`View details and photographs for ${item.title}`}
      onClick={() => onSelect(item)}
      onKeyDown={handleKeyDown}
    >
      <span className="dh-card__hint" aria-hidden="true">View details →</span>
      <div style={{ fontSize: "1.75rem", marginBottom: "0.75rem" }}>{item.emoji}</div>
      <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.2rem", fontWeight: 600, margin: "0 0 0.2rem" }}>
        {item.title}
      </h3>
      <p style={{ fontSize: "0.8rem", color: "var(--rose)", fontWeight: 600, margin: "0 0 0.15rem", letterSpacing: "0.04em" }}>
        {item.event || item.org}
      </p>
      <p style={{ fontSize: "0.72rem", color: "var(--text-dim)", margin: "0 0 0.75rem", letterSpacing: "0.03em" }}>
        {item.where}
      </p>
      <p style={{ color: "var(--text-dim)", fontSize: "0.88rem", lineHeight: 1.65, margin: 0 }}>{item.desc}</p>
    </motion.div>
  );
}

const subTitle = {
  fontFamily: "'Cormorant Garamond', serif",
  fontSize: "1.3rem",
  fontWeight: 600,
  margin: "0 0 1.25rem",
  color: "var(--warm-white)",
};

const divider = {
  border: "none",
  borderTop: "1px solid rgba(232,164,192,0.1)",
  margin: "2.5rem 0",
};

const grid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
  gap: "1.25rem",
};

export default function Achievements({ onModalChange }) {
  const [selected, setSelected] = useState(null);

  const handleSelect = (item) => {
    setSelected(item);
    onModalChange?.(true, `Opening "${item.title}" — check out the details and media gallery!`, {
      kind: "achievement",
      title: item.title,
    });
  };

  const handleClose = () => {
    setSelected(null);
    onModalChange?.(false, null);
  };

  return (
    <section id="achievements" className="dh-section">
      <p className="dh-eyebrow">Recognition & Roles</p>
      <h2 className="dh-section-title">Achievements</h2>

      <h3 style={subTitle}>Competitions & Awards</h3>
      <div style={grid}>
        {competitions.map((item, i) => (
          <AchieveCard key={item.id} item={item} i={i} delay={0} onSelect={handleSelect} />
        ))}
      </div>

      <hr style={divider} />

      <div id="leadership" style={{ scrollMarginTop: "92px" }}>
        <h3 style={subTitle}>Positions of Responsibility</h3>
        <div style={grid}>
          {roles.map((item, i) => (
            <AchieveCard key={item.id} item={item} i={i} delay={0.05} onSelect={handleSelect} />
          ))}
        </div>
      </div>

      <AchievementModal item={selected} onClose={handleClose} />
    </section>
  );
}