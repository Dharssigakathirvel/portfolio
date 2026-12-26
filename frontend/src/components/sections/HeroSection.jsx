import { motion } from "framer-motion";
import { FiGithub, FiLinkedin, FiArrowDown } from "react-icons/fi";
import HeroCanvas from "../3d/HeroCanvas";
import styles from "./HeroSection.module.css";

const SOCIALS = [
  { icon: <FiGithub size={20} />, href: "https://github.com", label: "GitHub" },
  { icon: <FiLinkedin size={20} />, href: "https://linkedin.com", label: "LinkedIn" },
];

export default function HeroSection() {
  return (
    <section className={styles.hero} id="home">
      {/* Three.js background */}
      <HeroCanvas />

      {/* Gradient overlay */}
      <div className={styles.overlay} />

      {/* Content */}
      <div className={`container ${styles.content}`}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
        >
          <p className={styles.greeting}>
            <span className={styles.dot} /> Available for work
          </p>

          <h1 className={styles.name}>
            Hi, I'm <span className="gradient-text">Your Name</span>
          </h1>

          <h2 className={styles.role}>
            Full-Stack Developer &amp; <span className="gradient-text">3D Web Enthusiast</span>
          </h2>

          <p className={styles.bio}>
            I build performant, scalable MERN applications and bring them to life
            with immersive Three.js experiences. Deployed on Vercel &amp; Render.
          </p>

          <div className={styles.ctas}>
            <a href="#projects" className="btn btn-primary">View My Work</a>
            <a href="#contact" className="btn btn-outline">Get In Touch</a>
          </div>

          <div className={styles.socials}>
            {SOCIALS.map(({ icon, href, label }) => (
              <a key={label} href={href} target="_blank" rel="noreferrer"
                aria-label={label} className={styles.socialLink}>
                {icon}
              </a>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <a href="#about" className={styles.scroll} aria-label="Scroll down">
        <FiArrowDown size={22} />
      </a>
    </section>
  );
}
