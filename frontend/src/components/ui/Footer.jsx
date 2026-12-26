import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <p className={styles.copy}>
          © {new Date().getFullYear()} Your Name. Built with MERN + Three.js.
        </p>
        <p className={styles.stack}>
          <span className="tag">React</span>
          <span className="tag">Node.js</span>
          <span className="tag">MongoDB Atlas</span>
          <span className="tag">Three.js</span>
        </p>
      </div>
    </footer>
  );
}
