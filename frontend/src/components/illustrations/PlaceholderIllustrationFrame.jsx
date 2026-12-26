/**
 * Shared dark-glass container for temporary animated 2D illustrations.
 * Matches MediaGallery dimensions so replacing placeholders with real photos
 * later causes zero layout shift.
 */
export default function PlaceholderIllustrationFrame({
  badge = "Temporary Illustration",
  caption,
  ariaLabel,
  children,
}) {
  return (
    <div className="dh-illus-wrap">
      <div className="dh-illus-stage" role="img" aria-label={ariaLabel || caption || badge}>
        <div className="dh-illus-grid" aria-hidden="true" />
        <div className="dh-illus-glow" aria-hidden="true" />
        <span className="dh-illus-badge">{badge}</span>
        <div className="dh-illus-svg-host">{children}</div>
      </div>
      {caption && <p className="dh-gallery__caption dh-illus-caption">{caption}</p>}
    </div>
  );
}
