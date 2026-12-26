import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { FiExternalLink, FiGithub } from "react-icons/fi";
import { getProjects } from "../../utils/api";
import styles from "./ProjectsSection.module.css";

// Fallback data while API loads / for dev
const FALLBACK = [
  {
    _id: "1",
    title: "E-Commerce Platform",
    description: "Full-stack MERN e-commerce with Stripe payments, JWT auth, and admin dashboard.",
    techStack: ["React", "Node.js", "MongoDB", "Stripe"],
    liveUrl: "#",
    githubUrl: "#",
    featured: true,
  },
  {
    _id: "2",
    title: "Real-Time Chat App",
    description: "WebSocket-powered chat with rooms, typing indicators, and persistent history.",
    techStack: ["React", "Socket.io", "Node.js", "MongoDB"],
    liveUrl: "#",
    githubUrl: "#",
    featured: true,
  },
  {
    _id: "3",
    title: "3D Portfolio Scene",
    description: "Interactive Three.js particle field with post-processing and GLSL shaders.",
    techStack: ["Three.js", "React", "GLSL", "Vite"],
    liveUrl: "#",
    githubUrl: "#",
    featured: false,
  },
];

export default function ProjectsSection() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [ref, inView] = useInView({ threshold: 0.05, triggerOnce: true });

  useEffect(() => {
    getProjects()
      .then((res) => setProjects(res.data.data?.length ? res.data.data : FALLBACK))
      .catch(() => setProjects(FALLBACK))
      .finally(() => setLoading(false));
  }, []);

  return (
    <section className={`section ${styles.projects}`} id="projects" ref={ref}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ marginBottom: "3rem" }}
        >
          <p className="section-label">Portfolio</p>
          <h2 className="section-title">
            Things I've <span className="gradient-text">built</span>
          </h2>
        </motion.div>

        {loading ? (
          <div className={styles.skeletonGrid}>
            {[1, 2, 3].map((n) => <div key={n} className={styles.skeleton} />)}
          </div>
        ) : (
          <div className={styles.grid}>
            {projects.map((project, i) => (
              <motion.article
                key={project._id}
                className={`card ${styles.card}`}
                initial={{ opacity: 0, y: 40 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                {project.featured && (
                  <span className={styles.badge}>Featured</span>
                )}
                <h3 className={styles.title}>{project.title}</h3>
                <p className={styles.desc}>{project.description}</p>
                <div className={styles.tags}>
                  {project.techStack?.map((t) => (
                    <span key={t} className="tag">{t}</span>
                  ))}
                </div>
                <div className={styles.links}>
                  {project.liveUrl && (
                    <a href={project.liveUrl} target="_blank" rel="noreferrer"
                      className="btn btn-primary" style={{ fontSize: "0.82rem", padding: "0.55rem 1.1rem" }}>
                      <FiExternalLink size={14} /> Live
                    </a>
                  )}
                  {project.githubUrl && (
                    <a href={project.githubUrl} target="_blank" rel="noreferrer"
                      className="btn btn-outline" style={{ fontSize: "0.82rem", padding: "0.55rem 1.1rem" }}>
                      <FiGithub size={14} /> Code
                    </a>
                  )}
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
