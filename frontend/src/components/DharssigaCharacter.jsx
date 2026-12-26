import { useEffect, useId, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Award, BookOpen, Compass, Cpu, Sparkles, Users } from "lucide-react";

import { AVATAR_SRC } from "../data/avatarAsset";
import ponytailImg from "../assets/avatar/layers/ponytail.png";
import leftHandImg from "../assets/avatar/layers/left-hand.png";
import leftForearmOnlyImg from "../assets/avatar/layers/left-forearm-only.png";
import bodyImg from "../assets/avatar/layers/body.png";
import headImg from "../assets/avatar/layers/head.png";

/**
 * Per-pose articulated animation targets built strictly around the ORIGINAL
 * restored Dharssiga artwork sliced into 5 seamless transparent PNG layers:
 *   - ponytail.png          (pivots at hair tie: 76px, 72px)
 *   - left-forearm-only.png (pivots inside rolled cuff: 280px, 256px)
 *   - left-hand.png         (pivots strictly inside silver bracelet: 296px, 228px!)
 *   - body.png              (blazer, trousers, white sneakers, rolled sleeve cuff)
 *   - head.png              (pivots at chin/neck socket: 178px, 170px)
 */
// Exact 2.65s welcoming wave sequence: raise -> 4 crisp left/right waves -> smoothly rest at (0, 0)
const WAVE_ARM_KEYS = [0, -14, -12, -14, -11, -14, -11, -13, -7, 0];
const WAVE_HAND_KEYS = [0, -18, 22, -26, 22, -24, 18, -16, -6, 0];
const WAVE_TIMES = [0, 0.13, 0.25, 0.37, 0.49, 0.61, 0.72, 0.82, 0.91, 1];
const WAVE_DURATION = 2.65;

const POSE_MOTION = {
  welcome: {
    headRot: [-2, 3, -1],
    headY: [0, -1.5, 0],
    armRot: [-9, 3, -9],
    armDur: 1.8,
    ptRot: [-2, 4, -2],
    bodyY: [0, -4, 0],
    bodyRot: [-1.1, 1.3, -1.1],
    blushOpacity: 0.25,
    gazeX: 1.4,
    gazeY: 0,
    squint: false,
  },
  wave: {
    headRot: [-1.5, 3.2, -1.5],
    headY: [0, -1.5, 0],
    armRot: [-10, 4, -10],
    armDur: 1.3,
    ptRot: [-2.5, 4.5, -2.5],
    bodyY: [0, -4.5, 0],
    bodyRot: [-1, 1.5, -1],
    blushOpacity: 0.28,
    gazeX: 1.2,
    gazeY: 0,
    squint: false,
  },
  relaxed: {
    headRot: [-1.8, 1.4, -1.8],
    headY: [0, 0.8, 0],
    armRot: [-3.5, 1.8, -3.5],
    armDur: 3.8,
    ptRot: [-1.2, 2.2, -1.2],
    bodyY: [0, -2.5, 0],
    bodyRot: [-0.8, 0.8, -0.8],
    blushOpacity: 0.12,
    gazeX: -1.4,
    gazeY: 0,
    squint: false,
  },
  pointing: {
    headRot: [1, 3.8, 1],
    headY: [0, -1, 0],
    armRot: [-8, -2.5, -8],
    armDur: 2.2,
    ptRot: [-2, 2.8, -2],
    bodyY: [0, -3, 0],
    bodyRot: [0.2, 1.8, 0.2],
    blushOpacity: 0.18,
    gazeX: 2.2,
    gazeY: -0.4,
    squint: false,
  },
  presenting: {
    headRot: [-1.2, 2.6, -1.2],
    headY: [0, -1.8, 0],
    armRot: [-8.5, 1.2, -8.5],
    armDur: 2.0,
    ptRot: [-2.5, 3.5, -2.5],
    bodyY: [0, -4.5, 0],
    bodyRot: [-0.8, 1.4, -0.8],
    blushOpacity: 0.3,
    gazeX: -1.6,
    gazeY: -0.3,
    squint: false,
  },
  excited: {
    headRot: [-2, 3.5, -2],
    headY: [0, -2.5, 0],
    armRot: [-10, 2, -10],
    armDur: 1.5,
    ptRot: [-3.5, 4.5, -3.5],
    bodyY: [0, -6.5, 0],
    bodyRot: [-1.2, 1.8, -1.2],
    blushOpacity: 0.36,
    gazeX: 0.8,
    gazeY: -0.6,
    squint: false,
  },
  book: {
    headRot: [-3.2, 0.8, -3.2],
    headY: [0, 2.2, 0], // gentle thoughtful nod
    armRot: [-3, 1.2, -3],
    armDur: 3.4,
    ptRot: [-1, 2.6, -1],
    bodyY: [0, -2, 0],
    bodyRot: [-0.9, 0.4, -0.9],
    blushOpacity: 0.1,
    gazeX: 1.2,
    gazeY: 0.8,
    squint: false,
  },
  thinking: {
    headRot: [-4.2, -1.5, -4.2],
    headY: [0, 1.8, 0],
    armRot: [-4.5, 0, -4.5],
    armDur: 3.6,
    ptRot: [0, 3.5, 0],
    bodyY: [0, -2, 0],
    bodyRot: [-1.1, 0.3, -1.1],
    blushOpacity: 0.08,
    gazeX: -1.8,
    gazeY: -1.2,
    squint: false,
  },
  trophy: {
    headRot: [-1.8, 3.2, -1.8],
    headY: [0, -2, 0],
    armRot: [-10.5, 2.5, -10.5],
    armDur: 1.4,
    ptRot: [-3, 4.5, -3],
    bodyY: [0, -6, 0],
    bodyRot: [-1.2, 1.8, -1.2],
    blushOpacity: 0.38,
    gazeX: 0,
    gazeY: -0.5,
    squint: true,
  },
  celebrate: {
    headRot: [-2.2, 3.6, -2.2],
    headY: [0, -2.5, 0],
    armRot: [-11, 3, -11],
    armDur: 1.1,
    ptRot: [-3.5, 5, -3.5],
    bodyY: [0, -7, 0],
    bodyRot: [-1.5, 2, -1.5],
    blushOpacity: 0.42,
    gazeX: 0,
    gazeY: -0.5,
    squint: true,
  },
  leadership: {
    headRot: [-1, 2.4, -1],
    headY: [0, 1.6, 0],
    armRot: [-6.5, 0.5, -6.5],
    armDur: 2.6,
    ptRot: [-1.8, 2.6, -1.8],
    bodyY: [0, -3, 0],
    bodyRot: [-0.6, 1.2, -0.6],
    blushOpacity: 0.2,
    gazeX: 1.8,
    gazeY: 0,
    squint: false,
  },
};

export default function DharssigaCharacter({
  pose = "welcome",
  leanDir = 1,
  isWaving = false,
  waveKey = 0,
  isWalking = false,
  isDragging = false,
  showPoseProp = false,
  blinkOffsetMs = 0,
  className = "",
  alt = "Animated avatar of Dharssiga K",
}) {
  const uid = useId().replace(/:/g, "");
  const prefersReducedMotion = useReducedMotion();
  const [isBlinking, setIsBlinking] = useState(false);
  const [isPageHidden, setIsPageHidden] = useState(false);
  const [glance, setGlance] = useState({ x: 0, y: 0 });
  const [squintPulse, setSquintPulse] = useState(false);
  const [layerFailed, setLayerFailed] = useState(false);

  const cfg = POSE_MOTION[pose] || POSE_MOTION.relaxed;

  // Pause nonessential timers when tab is backgrounded
  useEffect(() => {
    const onVis = () => setIsPageHidden(document.hidden);
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  // Irregular natural blinking (+ occasional double-blink)
  useEffect(() => {
    if (prefersReducedMotion || isPageHidden) return;
    let t1, t2, t3, t4;
    let cancelled = false;

    const schedule = (init) => {
      if (cancelled) return;
      t1 = window.setTimeout(() => {
        if (cancelled) return;
        setIsBlinking(true);
        t2 = window.setTimeout(() => {
          setIsBlinking(false);
          if (Math.random() < 0.25) {
            t3 = window.setTimeout(() => {
              if (cancelled) return;
              setIsBlinking(true);
              t4 = window.setTimeout(() => {
                setIsBlinking(false);
                schedule();
              }, 115);
            }, 130);
          } else {
            schedule();
          }
        }, 145);
      }, init ?? 3000 + Math.random() * 2600);
    };

    schedule(1300 + blinkOffsetMs);
    return () => {
      cancelled = true;
      [t1, t2, t3, t4].forEach((id) => window.clearTimeout(id));
    };
  }, [prefersReducedMotion, isPageHidden, blinkOffsetMs]);

  // Subtle natural eye catchlight gaze shifts
  useEffect(() => {
    if (prefersReducedMotion || isPageHidden) return;
    const id = window.setInterval(() => {
      if (Math.random() < 0.5) {
        setGlance({ x: 0, y: 0 });
      } else {
        setGlance({
          x: (Math.random() - 0.5) * 2.2,
          y: (Math.random() - 0.5) * 0.9,
        });
      }
    }, 3400 + blinkOffsetMs * 0.5);
    return () => window.clearInterval(id);
  }, [prefersReducedMotion, isPageHidden, blinkOffsetMs]);

  // Brief happy eye-squint moment during proud / celebratory poses
  useEffect(() => {
    if (!cfg.squint || prefersReducedMotion || isPageHidden) {
      return;
    }
    const start = window.setTimeout(() => setSquintPulse(true), 120);
    const end = window.setTimeout(() => setSquintPulse(false), 1250);
    return () => {
      window.clearTimeout(start);
      window.clearTimeout(end);
    };
  }, [cfg.squint, pose, prefersReducedMotion, isPageHidden]);

  const eyesClosed = isBlinking || (cfg.squint && squintPulse);
  const effectiveGazeX = (cfg.gazeX * (leanDir < 0 ? -1 : 1) + glance.x) * 0.65;
  const effectiveGazeY = (cfg.gazeY + glance.y) * 0.65;

  const still = Boolean(prefersReducedMotion || isDragging);

  const bodyAnimate = still
    ? { y: isDragging ? -3 : 0, rotate: 0, scaleY: isDragging ? 1.02 : 1 }
    : isWalking
    ? { y: [0, -7, 0, -6, 0], rotate: [-2.4, 2.4, -2.4], scaleY: [1, 1.016, 0.992, 1.016, 1] }
    : isWaving
    ? { y: [0, -4, 0, -3, 0], rotate: [0, 1.3, -0.8, 1.2, 0], scaleY: [1, 1.01, 1] }
    : { y: cfg.bodyY, rotate: cfg.bodyRot.map((r) => r * (leanDir < 0 ? -0.8 : 1)), scaleY: [1, 1.012, 1] };

  const armAnimate = still
    ? { rotate: 0 }
    : isWalking
    ? { rotate: [-8, 5, -8] }
    : isWaving
    ? { rotate: WAVE_ARM_KEYS }
    : { rotate: cfg.armRot };

  const handAnimate = still
    ? { rotate: 0 }
    : isWalking
    ? { rotate: [-6, 8, -6] }
    : isWaving
    ? { rotate: WAVE_HAND_KEYS }
    : { rotate: [cfg.armRot[0] * 0.45, cfg.armRot[1] * 0.45, cfg.armRot[0] * 0.45] };

  const headAnimate = still
    ? { rotate: 0, y: 0 }
    : isWalking
    ? { rotate: [-1.8, 1.8, -1.8], y: [0, -1, 0] }
    : isWaving
    ? { rotate: [0, 2.8, 1.2, 3.0, 1.4, 2.6, 0], y: [0, -1.5, 0] }
    : { rotate: cfg.headRot.map((r) => r * (leanDir < 0 ? -0.85 : 1)), y: cfg.headY };

  const ponytailAnimate = still
    ? { rotate: 0 }
    : isWalking
    ? { rotate: [-4.5, 5.5, -4.5] }
    : isWaving
    ? { rotate: [0, -2.5, 3.8, -2.8, 3.5, -2, 0] }
    : { rotate: cfg.ptRot };

  return (
    <span className={`dh-char dh-layered-char ${className}`}>
      <motion.span
        className="dh-avatar-rig dh-layer-stack"
        animate={bodyAnimate}
        transition={{
          duration: isWalking ? 0.62 : isWaving ? WAVE_DURATION : 4.2,
          repeat: still || isWaving ? 0 : Infinity,
          ease: "easeInOut",
        }}
      >
        {layerFailed ? (
          <img
            src={AVATAR_SRC}
            alt={alt}
            className="dh-layer-img dh-layer-body"
            draggable={false}
          />
        ) : (
        <>
        {/* LAYER 1: Real painted ponytail (pivots at hair tie: 76px, 72px) */}
        <motion.img
          key={`pt-${isWaving ? waveKey : "idle"}`}
          src={ponytailImg}
          alt=""
          aria-hidden="true"
          className="dh-layer-img dh-layer-ponytail"
          style={{ transformOrigin: "20.43% 10.56%" }}
          animate={ponytailAnimate}
          transition={{
            duration: isWalking ? 0.62 : isWaving ? WAVE_DURATION : 3.7,
            repeat: still || isWaving ? 0 : Infinity,
            ease: "easeInOut",
          }}
          onError={() => setLayerFailed(true)}
          draggable={false}
        />

        {/* LAYER 2: Double-jointed real painted left forearm (cuff pivot) + hand (silver bracelet wrist pivot!) */}
        <motion.span
          key={`arm-${isWaving ? waveKey : "idle"}`}
          className="dh-layer-forearm-group"
          style={{ transformOrigin: "75.27% 37.54%" }}
          animate={armAnimate}
          transition={
            isWaving && !still
              ? { duration: WAVE_DURATION, times: WAVE_TIMES, ease: "easeInOut" }
              : {
                  duration: isWalking ? 0.62 : cfg.armDur,
                  repeat: still ? 0 : Infinity,
                  ease: "easeInOut",
                }
          }
        >
          {/* Hand rotates strictly behind the glinting silver bracelet at (296px, 228px) */}
          <motion.img
            src={leftHandImg}
            alt=""
            aria-hidden="true"
            className="dh-layer-img dh-layer-hand"
            style={{ transformOrigin: "79.57% 33.43%" }}
            animate={handAnimate}
            transition={
              isWaving && !still
                ? { duration: WAVE_DURATION, times: WAVE_TIMES, ease: "easeInOut" }
                : {
                    duration: isWalking ? 0.62 : cfg.armDur,
                    repeat: still ? 0 : Infinity,
                    ease: "easeInOut",
                  }
            }
            draggable={false}
          />
          <img
            src={leftForearmOnlyImg}
            alt=""
            aria-hidden="true"
            className="dh-layer-img dh-layer-forearm-piece"
            onError={() => setLayerFailed(true)}
            draggable={false}
          />
        </motion.span>

        {/* LAYER 3: Real painted torso, navy blazer, trousers, white sneakers, rolled sleeve cuff */}
        <img
          src={bodyImg}
          alt={alt}
          className="dh-layer-img dh-layer-body"
          onError={() => setLayerFailed(true)}
          draggable={false}
        />

        {/* LAYER 4: Real painted head + lockstep facial overlays (pivots at chin/neck: 178px, 170px) */}
        <motion.span
          className="dh-layer-head-group"
          style={{ transformOrigin: "47.85% 24.93%" }}
          animate={headAnimate}
          transition={{
            duration: isWalking ? 0.62 : isWaving ? 2.4 : 3.9,
            repeat: still || isWaving ? 0 : Infinity,
            ease: "easeInOut",
          }}
        >
          <img
            src={headImg}
            alt=""
            aria-hidden="true"
            className="dh-layer-img"
            onError={() => setLayerFailed(true)}
            draggable={false}
          />

          {/* Lockstep facial overlays mapped strictly to original 372x682 face coordinates */}
          <svg
            className="dh-avatar-blink-svg"
            viewBox="0 0 372 682"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id={`dhLidL-${uid}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#de9872" />
                <stop offset="55%" stopColor="#eda782" />
                <stop offset="100%" stopColor="#f6b593" />
              </linearGradient>
              <linearGradient id={`dhLidR-${uid}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#df9973" />
                <stop offset="55%" stopColor="#efa985" />
                <stop offset="100%" stopColor="#f7b795" />
              </linearGradient>
              <radialGradient id={`dhCheek-${uid}`} cx="0.5" cy="0.5" r="0.5">
                <stop offset="0%" stopColor="#f08276" stopOpacity="0.65" />
                <stop offset="100%" stopColor="#f08276" stopOpacity="0" />
              </radialGradient>
              <filter id={`dhLidSoft-${uid}`} x="-15%" y="-15%" width="130%" height="130%">
                <feGaussianBlur stdDeviation="1.4" />
              </filter>
            </defs>

            {/* Warm dynamic cheek blush reaction */}
            <g
              style={{
                opacity: cfg.blushOpacity,
                transition: "opacity 450ms ease",
              }}
            >
              <ellipse cx="144" cy="136" rx="18" ry="10" fill={`url(#dhCheek-${uid})`} />
              <ellipse cx="212" cy="122" rx="16" ry="9" fill={`url(#dhCheek-${uid})`} />
            </g>

            {/* Subtle eye catchlight gaze shimmer (tracks visitor/content!) */}
            {!eyesClosed && !prefersReducedMotion && (
              <g
                style={{
                  transform: `translate(${effectiveGazeX}px, ${effectiveGazeY}px)`,
                  transition: "transform 420ms cubic-bezier(0.22, 1, 0.36, 1)",
                }}
              >
                <circle cx="148" cy="112" r="2.2" fill="#ffffff" fillOpacity="0.82" />
                <circle cx="204" cy="99" r="2.0" fill="#ffffff" fillOpacity="0.82" />
              </g>
            )}

            {/* Feathered skin-matched eyelids for natural blink & happy squint */}
            <g
              style={{
                opacity: eyesClosed ? 1 : 0,
                transition: "opacity 60ms ease-in-out",
              }}
            >
              <path
                d="M125,127 C131,106 155,100 172,115 C175,128 162,137 146,136 C133,136 125,133 125,127 Z"
                fill={`url(#dhLidL-${uid})`}
                filter={`url(#dhLidSoft-${uid})`}
              />
              <path
                d="M188,109 C194,89 212,83 225,96 C227,111 218,120 205,120 C193,119 187,115 188,109 Z"
                fill={`url(#dhLidR-${uid})`}
                filter={`url(#dhLidSoft-${uid})`}
              />
              <path
                d={cfg.squint && squintPulse
                  ? "M125,125 Q148,113 169,122"
                  : "M124,127 Q148,128 168,122 Q148,123 124,127 Z"}
                fill={cfg.squint && squintPulse ? "none" : "#241411"}
                stroke={cfg.squint && squintPulse ? "#241411" : "none"}
                strokeWidth="3.2"
                strokeLinecap="round"
              />
              <path
                d={cfg.squint && squintPulse
                  ? "M191,109 Q208,97 224,104"
                  : "M190,111 Q208,111 225,103 Q208,106 190,111 Z"}
                fill={cfg.squint && squintPulse ? "none" : "#241411"}
                stroke={cfg.squint && squintPulse ? "#241411" : "none"}
                strokeWidth="3.0"
                strokeLinecap="round"
              />
              <path
                d="M124,127 Q122,126 120,124"
                fill="none"
                stroke="#241411"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
              <path
                d="M225,103 Q227,101 229,99"
                fill="none"
                stroke="#241411"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </g>
          </svg>
        </motion.span>
        </>
        )}

        {/* Contextual rose-lavender prop badge hovering softly near her raised left palm */}
        <AnimatePresence mode="wait">
          {showPoseProp && (
            <motion.span
              key={pose}
              className="dh-char-prop"
              aria-hidden="true"
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.65, y: 6 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.7, y: -6 }}
              transition={{ duration: 0.28, ease: "easeOut" }}
            >
              {(pose === "book" || pose === "thinking") && <BookOpen size={15} />}
              {(pose === "trophy" || pose === "celebrate") && <Award size={15} />}
              {(pose === "presenting" || pose === "excited") && <Cpu size={15} />}
              {pose === "pointing" && <Compass size={15} />}
              {pose === "leadership" && <Users size={15} />}
              {(pose === "welcome" || pose === "wave" || pose === "relaxed") && (
                <Sparkles size={14} />
              )}
            </motion.span>
          )}
        </AnimatePresence>
      </motion.span>
    </span>
  );
}
