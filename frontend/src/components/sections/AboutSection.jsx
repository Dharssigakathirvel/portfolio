import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import styles from "./AboutSection.module.css";

const STATS = [
  { value: "2+", label: "Years Experience" },
  { value: "20+", label: "Projects Built" },
  { value: "5+", label: "Happy Clients" },
  { value: "∞", label: "Cups of Coffee" },
];

export default function AboutSection() {
  const [ref, inView] = useInView({ threshold: 0.2, triggerOnce: true });

  return (
    <section className={`section ${styles.about}`} id="about" ref={ref}>
      <div className="container">
        <div className={styles.grid}>
          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            <p className="section-label">About Me</p>
            <h2 className="section-title">
              Crafting digital experiences <span className="gradient-text">that matter</span>
            </h2>
            <p className={styles.text}>
              I'm a full-stack developer specialising in the MERN stack — MongoDB Atlas,
              Express, React, and Node.js. I love pushing the web's creative limits by
              combining production-grade backends with immersive Three.js frontends.
            </p>
            <p className={styles.text}>
              When I'm not shipping features, I'm exploring shader programming, reading
              about distributed systems, or mentoring junior developers.
            </p>
            <a href="#contact" className="btn btn-primary" style={{ marginTop: "1.5rem" }}>
              Work With Me
            </a>
          </motion.div>

          {/* Stats */}
          <motion.div
            className={styles.statsGrid}
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            {STATS.map(({ value, label }) => (
              <div key={label} className={`card ${styles.statCard}`}>
                <span className={styles.statValue}>{value}</span>
                <span className={styles.statLabel}>{label}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
