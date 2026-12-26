import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import styles from "./SkillsSection.module.css";

const SKILLS = [
  { group: "Frontend", items: ["React", "Three.js", "Vite", "Framer Motion", "CSS Modules", "GLSL"] },
  { group: "Backend",  items: ["Node.js", "Express", "REST API", "JWT Auth", "Helmet", "Nodemailer"] },
  { group: "Database", items: ["MongoDB Atlas", "Mongoose", "Indexing", "Aggregation"] },
  { group: "DevOps",   items: ["Vercel", "Render", "GitHub Actions", "Docker (basics)", "Nginx"] },
];

export default function SkillsSection() {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section className="section" id="skills" ref={ref}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ textAlign: "center", marginBottom: "3rem" }}
        >
          <p className="section-label">Tech Stack</p>
          <h2 className="section-title">Tools I work with</h2>
        </motion.div>

        <div className={styles.grid}>
          {SKILLS.map(({ group, items }, gi) => (
            <motion.div
              key={group}
              className="card"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: gi * 0.1 }}
            >
              <h3 className={styles.groupTitle}>{group}</h3>
              <div className={styles.tags}>
                {items.map((item) => (
                  <span key={item} className="tag">{item}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
