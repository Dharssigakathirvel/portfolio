import { useState } from "react";
import { ChevronLeft, ChevronRight, ImageOff, Maximize2, Minimize2 } from "lucide-react";

/**
 * Reusable lazy-loaded photo / certificate / diagram gallery with next/prev navigation,
 * thumbnail strip, zoom toggle, and graceful fallback when a file is not yet uploaded.
 */
export default function MediaGallery({ items = [], emptyTitle, emptyHint, fallback = null }) {
  const [viewState, setViewState] = useState({ ref: items, index: 0, expanded: false });
  const [failedSrcs, setFailedSrcs] = useState(() => new Set());
  const index = viewState.ref === items ? viewState.index : 0;
  const expanded = viewState.ref === items ? viewState.expanded : false;
  const setIndex = (updater) =>
    setViewState((prev) => {
      const currentIdx = prev.ref === items ? prev.index : 0;
      const nextIdx = typeof updater === "function" ? updater(currentIdx) : updater;
      return { ref: items, index: nextIdx, expanded: prev.ref === items ? prev.expanded : false };
    });
  const setExpanded = (updater) =>
    setViewState((prev) => {
      const currentExp = prev.ref === items ? prev.expanded : false;
      const nextExp = typeof updater === "function" ? updater(currentExp) : updater;
      return { ref: items, index: prev.ref === items ? prev.index : 0, expanded: nextExp };
    });

  if (!items || items.length === 0) {
    if (fallback) return fallback;
    return (
      <div className="dh-media-empty">
        <div className="dh-media-empty__icon" aria-hidden="true">
          <ImageOff size={20} />
        </div>
        <p className="dh-media-empty__title">{emptyTitle || "Media will be added here"}</p>
        {emptyHint && <p className="dh-media-empty__hint">{emptyHint}</p>}
      </div>
    );
  }

  const safeIndex = Math.min(index, items.length - 1);
  const current = items[safeIndex];
  const hasFailed = failedSrcs.has(current.src);
  const hasMultiple = items.length > 1;

  const goPrev = () => setIndex((i) => (i - 1 + items.length) % items.length);
  const goNext = () => setIndex((i) => (i + 1) % items.length);

  const handleImageError = (src) => {
    setFailedSrcs((prev) => {
      const next = new Set(prev);
      next.add(src);
      return next;
    });
  };

  return (
    <div className="dh-gallery">
      <div className={`dh-gallery__stage ${expanded ? "dh-gallery__stage--expanded" : ""}`}>
        {hasFailed ? (
          <div className="dh-media-empty" style={{ border: "none", background: "transparent" }}>
            <div className="dh-media-empty__icon" aria-hidden="true">
              <ImageOff size={20} />
            </div>
            <p className="dh-media-empty__title">Image not found yet</p>
            <p className="dh-media-empty__hint">
              Expected file: <code>{current.src}</code>
            </p>
          </div>
        ) : (
          <img
            src={current.src}
            alt={current.alt || current.caption || "Portfolio media"}
            loading="lazy"
            className="dh-gallery__img"
            onError={() => handleImageError(current.src)}
          />
        )}

        {!hasFailed && (
          <button
            type="button"
            className="dh-gallery__zoom"
            onClick={() => setExpanded((e) => !e)}
            aria-label={expanded ? "Reset image size" : "Expand image"}
          >
            {expanded ? <Minimize2 size={15} /> : <Maximize2 size={15} />}
          </button>
        )}

        {hasMultiple && (
          <>
            <button
              type="button"
              className="dh-gallery__nav dh-gallery__nav--prev"
              onClick={goPrev}
              aria-label="Previous image"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              className="dh-gallery__nav dh-gallery__nav--next"
              onClick={goNext}
              aria-label="Next image"
            >
              <ChevronRight size={18} />
            </button>
            <span className="dh-gallery__counter">
              {safeIndex + 1} / {items.length}
            </span>
          </>
        )}
      </div>

      {current.caption && <p className="dh-gallery__caption">{current.caption}</p>}

      {hasMultiple && (
        <div className="dh-gallery__thumbs" role="tablist" aria-label="Select media item">
          {items.map((item, idx) => (
            <button
              key={item.src + idx}
              type="button"
              role="tab"
              aria-selected={idx === safeIndex}
              className={`dh-gallery__thumb ${idx === safeIndex ? "is-active" : ""}`}
              onClick={() => setIndex(idx)}
              aria-label={item.alt || item.caption || `View item ${idx + 1}`}
            >
              {failedSrcs.has(item.src) ? (
                <ImageOff size={14} />
              ) : (
                <img src={item.src} alt="" loading="lazy" onError={() => handleImageError(item.src)} />
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
