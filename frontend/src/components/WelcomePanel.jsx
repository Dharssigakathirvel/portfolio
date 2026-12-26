import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Compass, X } from "lucide-react";
import { Link } from "react-router-dom";
import DharssigaCharacter from "./DharssigaCharacter";

const WELCOME_STORAGE_KEY = "dh-welcome-dismissed-v1";

/**
 * Friendly personal Welcome Panel displaying the actual animated Dharssiga
 * character visibly waving beside "Hii!!".
 */
export default function WelcomePanel() {
  const prefersReducedMotion = useReducedMotion();
  const [open, setOpen] = useState(() => {
    if (typeof window === "undefined") return true;
    try {
      return window.sessionStorage.getItem(WELCOME_STORAGE_KEY) !== "1";
    } catch {
      return true;
    }
  });
  const [isWaving, setIsWaving] = useState(false);
  const [waveKey, setWaveKey] = useState(0);
  const timerRef = useRef(null);
  const wavingRef = useRef(false);

  const playWave = () => {
    if (prefersReducedMotion || wavingRef.current) return;
    wavingRef.current = true;
    setWaveKey((k) => k + 1);
    setIsWaving(true);
    window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      wavingRef.current = false;
      setIsWaving(false);
    }, 2720);
  };

  useEffect(() => {
    if (!open) return undefined;
    const t = window.setTimeout(() => playWave(), 380);
    return () => {
      window.clearTimeout(t);
      window.clearTimeout(timerRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  const handleClose = () => {
    setOpen(false);
    try {
      window.sessionStorage.setItem(WELCOME_STORAGE_KEY, "1");
    } catch {
      // ignore
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.aside
          className="dh-welcome-panel"
          role="dialog"
          aria-label="Welcome to Dharssiga's portfolio"
          initial={{ opacity: 0, y: 20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 14, scale: 0.95 }}
          transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
        >
          <button
            type="button"
            className="dh-welcome-panel__close"
            onClick={handleClose}
            aria-label="Dismiss welcome panel"
          >
            <X size={14} />
          </button>

          <button
            type="button"
            className="dh-welcome-panel__char-btn"
            onClick={playWave}
            aria-label="Wave Dharssiga character"
            title="Click to wave!"
          >
            <DharssigaCharacter
              pose={isWaving ? "welcome" : "wave"}
              isWaving={isWaving}
              waveKey={waveKey}
              blinkOffsetMs={400}
              alt="Animated Dharssiga character waving hello"
            />
          </button>

          <div className="dh-welcome-panel__body">
            <div className="dh-welcome-panel__hi">Hii!!</div>
            <p className="dh-welcome-panel__text">
              Welcome to my portfolio! I&apos;m Dharssiga — explore my projects here or step into my interactive 3D world.
            </p>
            <div className="dh-welcome-panel__actions">
              <button
                type="button"
                className="dh-btn dh-btn--primary dh-welcome-panel__cta"
                onClick={handleClose}
              >
                Explore
              </button>
              <Link
                to="/world"
                className="dh-btn dh-btn--ghost dh-welcome-panel__cta"
                onClick={handleClose}
              >
                <Compass size={14} /> MY WORLD
              </Link>
            </div>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
