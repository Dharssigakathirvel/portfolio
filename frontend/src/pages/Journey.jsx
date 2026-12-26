import { motion } from "framer-motion";
import { ArrowRight, Compass } from "lucide-react";
import { Link } from "react-router-dom";

/**
 * Minimal, handcrafted Journey entrance matching the main black-and-pink portfolio.
 * Acts as the single entry point to the interactive world map (/world).
 */
export default function Journey() {
  return (
    <section id="journey" className="dh-section">
      <p className="dh-eyebrow">Journey</p>

      <motion.div
        className="dh-journey-minimal"
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="dh-journey-minimal__emblem" aria-hidden="true">
          <Compass size={22} strokeWidth={1.6} />
        </div>

        <h2 className="dh-journey-minimal__title">Enter my world</h2>

        <p className="dh-journey-minimal__sub">
          A little world of stories, music, memories and imagination.
        </p>

        <Link to="/world" className="dh-journey-minimal__btn">
          Explore My World <ArrowRight size={16} />
        </Link>
      </motion.div>
    </section>
  );
}
