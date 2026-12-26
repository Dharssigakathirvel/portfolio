import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { GripHorizontal, RotateCcw } from "lucide-react";

const EDGE_PAD = 12;
const TOP_SAFE = 68;

function clampToViewport(pos, el) {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const w = el ? el.offsetWidth : 320;
  const h = el ? el.offsetHeight : 320;
  return {
    x: Math.min(Math.max(EDGE_PAD, Math.round(pos.x)), Math.max(EDGE_PAD, vw - w - EDGE_PAD)),
    y: Math.min(Math.max(TOP_SAFE, Math.round(pos.y)), Math.max(TOP_SAFE, vh - Math.min(h, vh - TOP_SAFE - EDGE_PAD) - EDGE_PAD)),
  };
}

/**
 * Reusable movable floating window for MY WORLD panels (Library, Books, AgroVolt,
 * Music Studio, Personal Garden, Horizon Tower).
 * Supports mouse & touch dragging via its header handle, clamps to viewport bounds,
 * stops pointer/wheel events from leaking to the 3D canvas, and offers Reset Position.
 */
export default function DraggablePanel({
  title,
  accent = "#60a5fa",
  children,
  className = "",
  ariaLabel,
}) {
  const panelRef = useRef(null);
  const [pos, setPos] = useState(null); // null = clean responsive default CSS anchor
  const [isDragging, setIsDragging] = useState(false);

  const dragRef = useRef({
    active: false,
    pointerId: null,
    startX: 0,
    startY: 0,
    origX: 0,
    origY: 0,
  });

  const handleReset = useCallback((e) => {
    e?.stopPropagation();
    setPos(null);
  }, []);

  useEffect(() => {
    const onResize = () => {
      if (!pos || !panelRef.current) return;
      setPos((prev) => (prev ? clampToViewport(prev, panelRef.current) : null));
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [pos]);

  useEffect(() => {
    const onMove = (e) => {
      const d = dragRef.current;
      if (!d.active || d.pointerId !== e.pointerId) return;
      const dx = e.clientX - d.startX;
      const dy = e.clientY - d.startY;
      setPos(clampToViewport({ x: d.origX + dx, y: d.origY + dy }, panelRef.current));
    };

    const onUp = (e) => {
      const d = dragRef.current;
      if (!d.active || d.pointerId !== e.pointerId) return;
      d.active = false;
      d.pointerId = null;
      setIsDragging(false);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
    };
  }, []);

  const onHandlePointerDown = (e) => {
    if (e.target.closest("button, a, input, textarea")) return;
    if (e.pointerType === "mouse" && e.button !== 0) return;
    e.stopPropagation();

    const el = panelRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    dragRef.current = {
      active: true,
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      origX: rect.left,
      origY: rect.top,
    };
    setIsDragging(true);
  };

  const inlinePos = pos
    ? {
        left: `${pos.x}px`,
        top: `${pos.y}px`,
        right: "auto",
        bottom: "auto",
        transform: "none",
      }
    : undefined;

  return (
    <motion.aside
      ref={panelRef}
      style={inlinePos}
      className={`dw-interior-card dw-interior-card--scroll ${isDragging ? "is-dragging" : ""} ${className}`}
      aria-label={ariaLabel}
      initial={{ opacity: 0, scale: 0.96, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96, y: 8 }}
      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
      // Never let clicks, drags, or wheel scrolls inside the panel move the 3D world/camera
      onPointerDown={(e) => e.stopPropagation()}
      onWheel={(e) => e.stopPropagation()}
    >
      <div
        className={`dw-drag-bar ${isDragging ? "is-dragging" : ""}`}
        onPointerDown={onHandlePointerDown}
        role="toolbar"
        aria-label="Drag window handle"
        title="Drag to move panel"
      >
        <span className="dw-drag-bar__grip">
          <GripHorizontal size={14} style={{ color: accent }} />
          <span>{title}</span>
        </span>
        {pos && (
          <button
            type="button"
            className="dw-drag-bar__reset"
            onClick={handleReset}
            aria-label="Reset panel position"
            title="Reset position"
          >
            <RotateCcw size={12} /> Reset
          </button>
        )}
      </div>

      <div className="dw-panel-body">{children}</div>
    </motion.aside>
  );
}
