import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Minus, Plus, RotateCcw, SlidersHorizontal, Sparkles, X } from "lucide-react";
import DharssigaCharacter from "./DharssigaCharacter";
import { AVATAR_SRC } from "../data/avatarAsset";

const POS_STORAGE_KEY = "dh-avatar-pos-v1";
const SIZE_STORAGE_KEY = "dh-avatar-size-v1";
const DRAG_THRESHOLD_PX = 5;
const EDGE_MARGIN = 10;
const NAV_SAFE_TOP = 68;
const SIZE_STEP = 12;
const MIN_SIZE = 48;
const MAX_SIZE_DESKTOP = 148;
const MAX_SIZE_MOBILE = 112;

function isMobileViewport() {
  if (typeof window === "undefined") return false;
  return window.innerWidth <= 768;
}

function getDefaultSize() {
  return isMobileViewport() ? 58 : 76;
}

function getMaxSize() {
  return isMobileViewport() ? MAX_SIZE_MOBILE : MAX_SIZE_DESKTOP;
}

function clampSize(val) {
  return Math.min(Math.max(MIN_SIZE, Math.round(val)), getMaxSize());
}

function loadSavedSize() {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.sessionStorage.getItem(SIZE_STORAGE_KEY);
    if (!raw) return null;
    const parsed = Number(raw);
    if (Number.isFinite(parsed) && parsed >= MIN_SIZE && parsed <= MAX_SIZE_DESKTOP) {
      return clampSize(parsed);
    }
  } catch {
    // ignore storage errors
  }
  return null;
}

function getDefaultPos() {
  if (typeof window === "undefined") return { left: 16, bottom: 14 };
  const isMobile = isMobileViewport();
  return { left: isMobile ? 10 : 14, bottom: isMobile ? 10 : 12 };
}

function loadSavedPos() {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.sessionStorage.getItem(POS_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (
      typeof parsed?.left === "number" &&
      Number.isFinite(parsed.left) &&
      typeof parsed?.bottom === "number" &&
      Number.isFinite(parsed.bottom)
    ) {
      return parsed;
    }
  } catch {
    // ignore storage errors
  }
  return null;
}

function clampPos(pos, width, height) {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const maxLeft = Math.max(EDGE_MARGIN, vw - width - EDGE_MARGIN);
  const maxBottom = Math.max(EDGE_MARGIN, vh - height - NAV_SAFE_TOP);
  return {
    left: Math.min(Math.max(EDGE_MARGIN, Math.round(pos.left)), maxLeft),
    bottom: Math.min(Math.max(EDGE_MARGIN, Math.round(pos.bottom)), maxBottom),
  };
}

const SECTION_MESSAGES = [
  { id: "about", label: "About", text: "Here's a little about me, my interests and the journey that brought me here." },
  { id: "skills", label: "Skills", text: "These are the technical skills and tools I work with, from embedded systems to software development." },
  { id: "projects", label: "Projects", text: "Explore the projects I've worked on and the ideas I've been bringing to life." },
  { id: "academic", label: "Academic", text: "Here's a look at my academic journey and engineering education." },
  { id: "achievements", label: "Achievements", text: "Take a look at my achievements and milestones." },
  { id: "journey", label: "Journey", text: "This is where you can explore my journey and enter my interactive world." },
  { id: "contact", label: "Contact", text: "Have an idea or want to collaborate? Here's how you can reach me." },
];

function detectVisibleSection() {
  if (typeof window === "undefined") return SECTION_MESSAGES[0];
  const probeY = window.innerHeight * 0.42;
  let best = SECTION_MESSAGES[0];
  let bestDist = Infinity;

  for (const item of SECTION_MESSAGES) {
    const el = document.getElementById(item.id);
    if (!el) continue;
    const rect = el.getBoundingClientRect();
    if (rect.top <= probeY && rect.bottom >= probeY) return item;
    const dist = Math.min(Math.abs(rect.top - probeY), Math.abs(rect.bottom - probeY));
    if (dist < bestDist) {
      bestDist = dist;
      best = item;
    }
  }
  return best;
}

/**
 * Small draggable, user-resizable bottom-left Dharssiga avatar.
 * Clicking or tapping it toggles a small contextual speech bubble explaining
 * the currently visible portfolio section — no chatbot, forms, links, or nav menus.
 */
export default function AvatarAssistant({ isModalOpen = false }) {
  const prefersReducedMotion = useReducedMotion();

  const [isMinimized, setIsMinimized] = useState(false);
  const [isBubbleOpen, setIsBubbleOpen] = useState(false);
  const [activeSection, setActiveSection] = useState(() => SECTION_MESSAGES[0]);
  const [isSizeOpen, setIsSizeOpen] = useState(false);
  const [isWaving, setIsWaving] = useState(false);
  const [waveKey, setWaveKey] = useState(0);
  const [sparkleBurst, setSparkleBurst] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [isResetting, setIsResetting] = useState(false);

  const [avatarSize, setAvatarSize] = useState(() => loadSavedSize() ?? getDefaultSize());
  const [position, setPosition] = useState(() => loadSavedPos());
  const [popoverPlacement, setPopoverPlacement] = useState({ side: "right", vert: "top" });

  const rootRef = useRef(null);
  const posRef = useRef(position || getDefaultPos());
  const isWavingRef = useRef(false);
  const waveEndTimerRef = useRef(null);
  const sparkleTimerRef = useRef(null);
  const suppressClickRef = useRef(false);

  const dragRef = useRef({
    active: false,
    moved: false,
    pointerId: null,
    startX: 0,
    startY: 0,
    startLeft: 0,
    startBottom: 0,
    width: 76,
    height: 140,
    rafId: null,
    pendingPos: null,
  });

  const hasCustomPosition = position !== null;
  const maxSize = getMaxSize();
  const isDefaultSize = avatarSize === getDefaultSize();

  const updatePopoverPlacement = useCallback((pos) => {
    if (typeof window === "undefined") return;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const side = pos.left > vw * 0.55 ? "left" : "right";
    const vert = pos.bottom > vh - 220 ? "bottom" : "top";
    setPopoverPlacement((prev) =>
      prev.side === side && prev.vert === vert ? prev : { side, vert }
    );
  }, []);

  const triggerWave = useCallback(() => {
    if (prefersReducedMotion || isWavingRef.current) return;
    isWavingRef.current = true;
    setWaveKey((k) => k + 1);
    setIsWaving(true);
    setSparkleBurst(true);
    window.clearTimeout(sparkleTimerRef.current);
    sparkleTimerRef.current = window.setTimeout(() => setSparkleBurst(false), 900);
    window.clearTimeout(waveEndTimerRef.current);
    waveEndTimerRef.current = window.setTimeout(() => {
      isWavingRef.current = false;
      setIsWaving(false);
    }, 2720);
  }, [prefersReducedMotion]);

  const applySize = useCallback((nextOrUpdater) => {
    setAvatarSize((prev) => {
      const raw = typeof nextOrUpdater === "function" ? nextOrUpdater(prev) : nextOrUpdater;
      const clamped = clampSize(raw);
      try {
        window.sessionStorage.setItem(SIZE_STORAGE_KEY, String(clamped));
      } catch {
        // ignore storage errors
      }
      return clamped;
    });
  }, []);

  const handleResetSize = useCallback(() => {
    setAvatarSize(getDefaultSize());
    try {
      window.sessionStorage.removeItem(SIZE_STORAGE_KEY);
    } catch {
      // ignore storage errors
    }
  }, []);

  useEffect(() => {
    const syncBounds = () => {
      setAvatarSize((prev) => {
        const clampedSize = clampSize(prev);
        if (clampedSize !== prev) {
          try {
            window.sessionStorage.setItem(SIZE_STORAGE_KEY, String(clampedSize));
          } catch {
            // ignore
          }
        }
        return clampedSize;
      });
      const el = rootRef.current;
      const effectiveSize = clampSize(avatarSize);
      const estimatedH = Math.round(effectiveSize * (682 / 372));
      const rect = el ? el.getBoundingClientRect() : { width: effectiveSize, height: estimatedH };
      const current = posRef.current || getDefaultPos();
      const clamped = clampPos(current, rect.width || effectiveSize, rect.height || estimatedH);
      posRef.current = clamped;
      updatePopoverPlacement(clamped);

      if (position !== null) {
        if (clamped.left !== position.left || clamped.bottom !== position.bottom) {
          setPosition(clamped);
          try {
            window.sessionStorage.setItem(POS_STORAGE_KEY, JSON.stringify(clamped));
          } catch {
            // ignore
          }
        }
      }
    };

    const raf = window.requestAnimationFrame(syncBounds);
    window.addEventListener("resize", syncBounds);
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("resize", syncBounds);
    };
  }, [position, isMinimized, avatarSize, updatePopoverPlacement]);

  useEffect(() => {
    return () => {
      window.clearTimeout(sparkleTimerRef.current);
      window.clearTimeout(waveEndTimerRef.current);
    };
  }, []);

  // Gentle welcoming wave shortly after mount
  useEffect(() => {
    const startT = window.setTimeout(() => triggerWave(), 650);
    return () => window.clearTimeout(startT);
  }, [triggerWave]);

  // Smooth pointer dragging
  useEffect(() => {
    const onMove = (e) => {
      const d = dragRef.current;
      if (!d.active || d.pointerId !== e.pointerId) return;

      const dx = e.clientX - d.startX;
      const dy = e.clientY - d.startY;
      if (!d.moved && Math.hypot(dx, dy) < DRAG_THRESHOLD_PX) return;

      if (!d.moved) {
        d.moved = true;
        setIsDragging(true);
        setIsResetting(false);
        setIsSizeOpen(false);
      }

      const next = clampPos(
        { left: d.startLeft + dx, bottom: d.startBottom - dy },
        d.width,
        d.height
      );
      d.pendingPos = next;

      if (d.rafId === null) {
        d.rafId = window.requestAnimationFrame(() => {
          d.rafId = null;
          if (!d.pendingPos || !rootRef.current) return;
          const p = d.pendingPos;
          rootRef.current.style.left = `${p.left}px`;
          rootRef.current.style.bottom = `${p.bottom}px`;
          posRef.current = p;
          updatePopoverPlacement(p);
        });
      }
    };

    const onUp = (e) => {
      const d = dragRef.current;
      if (!d.active || d.pointerId !== e.pointerId) return;
      if (d.rafId !== null) {
        window.cancelAnimationFrame(d.rafId);
        d.rafId = null;
      }

      const wasMoved = d.moved;
      const finalPos = d.pendingPos || posRef.current;
      d.active = false;
      d.moved = false;
      d.pointerId = null;
      d.pendingPos = null;

      if (wasMoved) {
        suppressClickRef.current = true;
        window.setTimeout(() => {
          suppressClickRef.current = false;
        }, 160);

        setIsDragging(false);
        const clamped = clampPos(finalPos, d.width, d.height);
        posRef.current = clamped;
        setPosition(clamped);
        updatePopoverPlacement(clamped);
        try {
          window.sessionStorage.setItem(POS_STORAGE_KEY, JSON.stringify(clamped));
        } catch {
          // ignore
        }
      }
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
    };
  }, [updatePopoverPlacement]);

  const handlePointerDown = (e) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    const rootEl = rootRef.current;
    if (!rootEl) return;
    const rect = rootEl.getBoundingClientRect();
    dragRef.current = {
      active: true,
      moved: false,
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      startLeft: rect.left,
      startBottom: window.innerHeight - rect.bottom,
      width: rect.width || avatarSize,
      height: rect.height || Math.round(avatarSize * (682 / 372)),
      rafId: null,
      pendingPos: null,
    };
  };

  const handleResetPosition = (e) => {
    e?.stopPropagation();
    const def = getDefaultPos();
    setIsResetting(true);
    setPosition(null);
    posRef.current = def;
    updatePopoverPlacement(def);
    try {
      window.sessionStorage.removeItem(POS_STORAGE_KEY);
    } catch {
      // ignore
    }
    window.setTimeout(() => setIsResetting(false), 380);
  };

  // Close bubble when clicking elsewhere on the page
  useEffect(() => {
    if (!isBubbleOpen) return;
    const onOutside = (e) => {
      if (rootRef.current && !rootRef.current.contains(e.target)) {
        setIsBubbleOpen(false);
      }
    };
    document.addEventListener("pointerdown", onOutside);
    return () => document.removeEventListener("pointerdown", onOutside);
  }, [isBubbleOpen]);

  // Keep visible section explanation updated while scrolling when bubble is open
  useEffect(() => {
    if (!isBubbleOpen) return;
    const sync = () => setActiveSection(detectVisibleSection());
    sync();
    window.addEventListener("scroll", sync, { passive: true });
    return () => window.removeEventListener("scroll", sync);
  }, [isBubbleOpen]);

  const handleAvatarClick = () => {
    if (suppressClickRef.current) return;
    setIsSizeOpen(false);
    setActiveSection(detectVisibleSection());
    setIsBubbleOpen((open) => !open);
    triggerWave();
  };

  const handleChipClick = () => {
    if (suppressClickRef.current) return;
    setIsMinimized(false);
    triggerWave();
  };

  const rootStyle = position
    ? { left: `${position.left}px`, bottom: `${position.bottom}px` }
    : undefined;

  return (
    <aside
      ref={rootRef}
      style={rootStyle}
      className={[
        "dh-avatar-root",
        "dh-avatar-root--mini",
        isModalOpen ? "is-dimmed" : "",
        isDragging ? "is-dragging" : "",
        isResetting ? "is-resetting" : "",
      ]
        .filter(Boolean)
        .join(" ")}
      aria-label="Animated Dharssiga companion"
    >
      <AnimatePresence mode="wait">
        {isMinimized ? (
          <motion.button
            key="avatar-chip"
            type="button"
            className="dh-avatar-chip dh-drag-handle"
            onPointerDown={handlePointerDown}
            onClick={handleChipClick}
            initial={{ opacity: 0, scale: 0.85, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 10 }}
            transition={{ duration: 0.22 }}
            aria-label="Show animated avatar companion"
            title="Click to show · Drag to move"
          >
            <img src={AVATAR_SRC} alt="" className="dh-avatar-chip__img" draggable={false} />
            <span className="dh-avatar-chip__label">Show</span>
          </motion.button>
        ) : (
          <motion.div
            key="avatar-active"
            className="dh-avatar-character-wrap"
            style={{ width: `${avatarSize}px` }}
            initial={{ opacity: 0, y: 18, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.9 }}
            transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Small contextual speech bubble explaining the visible section only */}
            <AnimatePresence>
              {isBubbleOpen && !isSizeOpen && !isModalOpen && (
                <motion.div
                  className={`dh-avatar-bubble dh-avatar-bubble--tip dh-bubble--${popoverPlacement.side} dh-bubble--${popoverPlacement.vert}`}
                  role="status"
                  aria-live="polite"
                  initial={{ opacity: 0, y: 6, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 4, scale: 0.96 }}
                  transition={{ duration: 0.16 }}
                >
                  <div className="dh-avatar-bubble__head">
                    <span className="dh-avatar-bubble__name">
                      <span className="dh-avatar-dot" aria-hidden="true" />
                      {activeSection.label}
                    </span>
                    <button
                      type="button"
                      className="dh-avatar-icon-btn"
                      onClick={() => setIsBubbleOpen(false)}
                      aria-label="Close message"
                    >
                      <X size={12} />
                    </button>
                  </div>
                  <p className="dh-avatar-bubble__text">{activeSection.text}</p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Optional size-adjustment control only (no chat, contact, or nav menus) */}
            <AnimatePresence>
              {isSizeOpen && (
                <motion.div
                  className={`dh-size-popover dh-bubble--${popoverPlacement.side} dh-bubble--${popoverPlacement.vert}`}
                  role="dialog"
                  aria-label="Adjust avatar size"
                  initial={{ opacity: 0, y: 6, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 4, scale: 0.96 }}
                  transition={{ duration: 0.16 }}
                >
                  <div className="dh-size-popover__head">
                    <span>Avatar Size</span>
                    <span className="dh-size-popover__val">{avatarSize}px</span>
                    <button
                      type="button"
                      className="dh-avatar-icon-btn"
                      onClick={() => setIsSizeOpen(false)}
                      aria-label="Close size controls"
                    >
                      <X size={12} />
                    </button>
                  </div>
                  <div className="dh-size-popover__controls">
                    <button
                      type="button"
                      className="dh-size-step-btn"
                      onClick={() => applySize((prev) => prev - SIZE_STEP)}
                      disabled={avatarSize <= MIN_SIZE}
                      aria-label="Decrease avatar size"
                    >
                      <Minus size={12} />
                    </button>
                    <input
                      type="range"
                      min={MIN_SIZE}
                      max={maxSize}
                      step={2}
                      value={avatarSize}
                      onChange={(e) => applySize(Number(e.target.value))}
                      className="dh-size-slider"
                      aria-label="Avatar size slider"
                    />
                    <button
                      type="button"
                      className="dh-size-step-btn"
                      onClick={() => applySize((prev) => prev + SIZE_STEP)}
                      disabled={avatarSize >= maxSize}
                      aria-label="Increase avatar size"
                    >
                      <Plus size={12} />
                    </button>
                  </div>
                  {!isDefaultSize && (
                    <button
                      type="button"
                      className="dh-size-reset-btn"
                      onClick={handleResetSize}
                    >
                      Reset size
                    </button>
                  )}
                </motion.div>
              )}
            </AnimatePresence>

            <div className="dh-avatar-glow" aria-hidden="true" />

            <button
              type="button"
              className="dh-avatar-minimize"
              onClick={() => {
                setIsMinimized(true);
                setIsSizeOpen(false);
                setIsBubbleOpen(false);
              }}
              aria-label="Minimize avatar"
              title="Minimize"
            >
              <Minus size={11} />
            </button>

            <button
              type="button"
              className={`dh-avatar-resize-mini ${isSizeOpen ? "is-active" : ""}`}
              onClick={() => {
                setIsBubbleOpen(false);
                setIsSizeOpen((v) => !v);
              }}
              aria-label="Adjust avatar size"
              title="Resize avatar"
            >
              <SlidersHorizontal size={10} />
            </button>

            {hasCustomPosition && (
              <button
                type="button"
                className="dh-avatar-reset-mini"
                onClick={handleResetPosition}
                aria-label="Reset avatar position"
                title="Reset to default corner"
              >
                <RotateCcw size={11} />
              </button>
            )}

            <AnimatePresence>
              {sparkleBurst && !prefersReducedMotion && !isDragging && (
                <motion.span
                  className="dh-avatar-sparkle"
                  aria-hidden="true"
                  initial={{ opacity: 0, scale: 0.5, y: 4 }}
                  animate={{ opacity: 1, scale: 1.02, y: -5 }}
                  exit={{ opacity: 0, scale: 0.6, y: -10 }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                >
                  <Sparkles size={12} />
                </motion.span>
              )}
            </AnimatePresence>

            {/* Decorative animated original Dharssiga avatar (click to wave, drag to move) */}
            <button
              type="button"
              className={`dh-avatar-button dh-drag-handle ${isDragging ? "is-dragging" : ""}`}
              onPointerDown={handlePointerDown}
              onClick={handleAvatarClick}
              aria-label="Animated avatar of Dharssiga — click for section info, drag to move"
              title="Click for section note · Drag to move"
            >
              <motion.span
                style={{ display: "block" }}
                animate={{ scale: isDragging ? 1.06 : 1 }}
                transition={{ type: "spring", stiffness: 280, damping: 18 }}
              >
                <DharssigaCharacter
                  pose={isWaving ? "welcome" : "relaxed"}
                  leanDir={popoverPlacement.side === "left" ? -1 : 1}
                  isDragging={isDragging}
                  isWaving={isWaving}
                  waveKey={waveKey}
                  blinkOffsetMs={1400}
                  alt="Dharssiga K"
                />
              </motion.span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </aside>
  );
}
