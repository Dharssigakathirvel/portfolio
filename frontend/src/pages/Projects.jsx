import { useState } from "react";
import { motion } from "framer-motion";
import { projects } from "../data/projects";
import ProjectModal from "../components/ProjectModal";

export default function Projects({ onModalChange }) {
  const [selected, setSelected] = useState(null);

  const handleSelect = (project) => {
    setSelected(project);
    const isResearch = project.type === "R&D Project";
    const msg = isResearch
      ? "Here's a look at my technical research interests and contributions."
      : `Here's the technical breakdown for "${project.title}"!`;
    onModalChange?.(true, msg, { kind: isResearch ? "research" : "project", title: project.title });
  };

  const handleClose = () => {
    setSelected(null);
    onModalChange?.(false, null);
  };

  return (
    <section id="projects" className="dh-section">
      <p className="dh-eyebrow">What I've built</p>
      <h2 className="dh-section-title">Projects</h2>

      <div className="dh-projects__grid">
        {projects.map((p, i) => (
          <motion.div
            key={p.id}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.07 }}
            className="dh-card dh-card--interactive"
            role="button"
            tabIndex={0}
            aria-label={`Open case study for ${p.title}`}
            onClick={() => handleSelect(p)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                handleSelect(p);
              }
            }}
          >
            <span className="dh-card__hint" aria-hidden="true">View case study →</span>
            <p className="dh-project__type">{p.type}</p>
            <h3 className="dh-project__title">{p.title}</h3>
            <p className="dh-project__desc">{p.desc}</p>
            <div style={{ marginTop: "1rem" }}>
              {p.tech.map((t) => (
                <span key={t} className="dh-pill">{t}</span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      <ProjectModal project={selected} onClose={handleClose} />
    </section>
  );
}