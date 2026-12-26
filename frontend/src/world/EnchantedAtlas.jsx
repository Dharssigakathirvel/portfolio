import { useState } from "react";
import { motion } from "framer-motion";
import { BookOpen, Feather, Music2, Orbit, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import { BUILDINGS_DATA } from "./buildingsData";

const DEST_ICONS = {
  library: BookOpen,
  music: Music2,
  cosmos: Orbit,
  poetry: Feather,
};

/**
 * Enchanted Parchment Atlas — Old-world cartographic map shown when entering the Academy.
 * Depicts illustrated mountains, woods, Highland Lake, waterfall & bridge, central Academy Keep,
 * animated golden-ink route lines, and EXACTLY FOUR clickable magical destinations.
 */
export default function EnchantedAtlas({ onSelectDestination, onExploreGrounds }) {
  const [hoveredId, setHoveredId] = useState(null);

  return (
    <div className="ea-backdrop" role="region" aria-label="Enchanted Academy Atlas">
      {/* Subtle floating golden dust particles */}
      <div className="ea-motes" aria-hidden="true">
        <span className="ea-mote ea-mote--1" />
        <span className="ea-mote ea-mote--2" />
        <span className="ea-mote ea-mote--3" />
        <span className="ea-mote ea-mote--4" />
        <span className="ea-mote ea-mote--5" />
      </div>

      {/* Top Navigation — no decorative top-left title badge */}
      <header className="ea-topbar ea-topbar--end">
        <div className="ea-topbar__actions">
          <button
            type="button"
            className="ea-grounds-btn"
            onClick={onExploreGrounds}
          >
            <Sparkles size={14} /> Explore Grounds in 3D
          </button>
          <Link to="/" className="ea-return-link">
            ← Main Portfolio
          </Link>
        </div>
      </header>

      {/* Center Aged Parchment Scroll Atlas */}
      <motion.div
        className="ea-parchment"
        initial={{ opacity: 0, scale: 0.96, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="ea-corner ea-corner--tl" aria-hidden="true" />
        <div className="ea-corner ea-corner--tr" aria-hidden="true" />
        <div className="ea-corner ea-corner--bl" aria-hidden="true" />
        <div className="ea-corner ea-corner--br" aria-hidden="true" />

        <div className="ea-heading">
          <span className="ea-heading__eyebrow">Cartographia Magica</span>
          <h1 className="ea-heading__title">The Academy Grounds</h1>
        </div>

        <div className="ea-map-frame">
          {/* Illustrated Old-World Ink & Watercolor Ground Map */}
          <svg
            viewBox="0 0 1000 580"
            className="ea-svg"
            aria-hidden="true"
            preserveAspectRatio="xMidYMid meet"
          >
            <defs>
              <radialGradient id="lakeWash" cx="50%" cy="50%" r="55%">
                <stop offset="0%" stopColor="#6a9bb2" stopOpacity="0.68" />
                <stop offset="100%" stopColor="#3c6d87" stopOpacity="0.52" />
              </radialGradient>
              <filter id="inkSoft">
                <feGaussianBlur stdDeviation="0.6" />
              </filter>
            </defs>

            {/* Inner double cartographic border */}
            <rect x="14" y="14" width="972" height="552" rx="10" fill="none" stroke="#6c5434" strokeWidth="1.6" opacity="0.55" />
            <rect x="22" y="22" width="956" height="536" rx="7" fill="none" stroke="#8a6f47" strokeWidth="0.9" strokeDasharray="6 4" opacity="0.45" />

            {/* Soft watercolor highland hills */}
            <ellipse cx="220" cy="400" rx="190" ry="110" fill="#8ca36a" opacity="0.24" />
            <ellipse cx="780" cy="340" rx="195" ry="125" fill="#8ca36a" opacity="0.2" />
            <ellipse cx="500" cy="235" rx="220" ry="95" fill="#b4a073" opacity="0.22" />

            {/* Illustrated northern & western mountain peaks */}
            <g stroke="#5a452b" strokeWidth="1.5" fill="#cbb892" opacity="0.72">
              <path d="M 60 155 L 125 68 L 190 155 Z" />
              <path d="M 140 165 L 220 58 L 295 165 Z" />
              <path d="M 275 148 L 345 78 L 415 148 Z" />
              <path d="M 595 142 L 665 62 L 735 142 Z" />
              <path d="M 705 152 L 788 56 L 870 152 Z" />
              <path d="M 815 168 L 892 85 L 950 168 Z" />
            </g>
            {/* Mountain ridge shading hatches */}
            <g stroke="#5a452b" strokeWidth="0.9" opacity="0.45">
              <path d="M 125 68 L 146 155 M 220 58 L 244 165 M 665 62 L 688 142 M 788 56 L 814 152" />
            </g>

            {/* Highland Lake & meandering waterfall stream */}
            <path
              d="M 130 330 Q 190 355, 290 348 Q 375 344, 425 368 Q 525 318, 635 352 Q 675 385, 625 426 Q 545 452, 435 426 Q 385 405, 340 385"
              fill="none"
              stroke="#4d7e96"
              strokeWidth="9"
              strokeLinecap="round"
              opacity="0.48"
            />
            <ellipse cx="535" cy="390" rx="115" ry="52" fill="url(#lakeWash)" stroke="#3d657a" strokeWidth="1.4" />
            <text x="535" y="395" textAnchor="middle" fill="#213d4d" fontSize="15" fontStyle="italic" fontFamily="Cormorant Garamond, Georgia, serif">
              Highland Lake
            </text>
            <text x="165" y="322" textAnchor="middle" fill="#3a5248" fontSize="12.5" fontStyle="italic" fontFamily="Cormorant Garamond, Georgia, serif">
              Whispering Falls
            </text>

            {/* Hand-drawn woodland clusters */}
            <g fill="#5b7345" stroke="#3c4d2d" strokeWidth="1" opacity="0.65">
              {[[115, 240], [136, 252], [95, 260], [340, 200], [362, 208], [625, 210], [648, 220], [875, 275], [898, 290], [855, 305], [140, 480], [165, 492], [790, 470], [818, 460], [838, 482]].map(([cx, cy], idx) => (
                <circle key={idx} cx={cx} cy={cy} r={idx % 2 === 0 ? 11 : 8.5} />
              ))}
            </g>

            {/* Cobblestone Estate Pathways */}
            <g fill="none" stroke="#6f5534" strokeWidth="2.4" strokeDasharray="6 6" opacity="0.65">
              <path d="M 410 510 Q 418 425, 435 340 Q 465 290, 500 248" />
              <path d="M 500 242 C 400 255, 310 255, 240 238" />
              <path d="M 525 260 C 620 290, 690 315, 750 348" />
              <path d="M 540 226 C 620 202, 690 185, 740 168" />
              <path d="M 420 326 C 360 360, 300 390, 260 412" />
            </g>

            {/* Old arched stone footbridge symbol */}
            <g transform="translate(415 362) rotate(-18)" fill="#d6c5a3" stroke="#4f3b22" strokeWidth="1.4">
              <rect x="-18" y="-5" width="36" height="10" rx="2" />
            </g>
            <text x="415" y="392" textAnchor="middle" fill="#4f3b22" fontSize="11.5" fontStyle="italic" fontFamily="Cormorant Garamond, Georgia, serif">
              Stone Bridge
            </text>

            {/* Animated Golden-Ink Route Highlight when hovering a destination */}
            {BUILDINGS_DATA.map((b) => {
              const hot = hoveredId === b.id;
              return (
                <path
                  key={`route-${b.id}`}
                  d={b.atlas.route.replace(/(\d+)\s+(\d+)/g, (_, x, y) => `${Number(x) * 10} ${Number(y) * 5.8}`)}
                  fill="none"
                  stroke={b.accent}
                  strokeWidth={hot ? "4" : "2"}
                  strokeDasharray="10 7"
                  className={hot ? "ea-route-active" : "ea-route-idle"}
                />
              );
            })}

            {/* Central Great Academy Keep crest illustration */}
            <g transform="translate(500 224)">
              <rect x="-32" y="-12" width="64" height="28" fill="#8b7a62" stroke="#3c2f20" strokeWidth="1.4" />
              <polygon points="-36,-12 -22,-32 -8,-12" fill="#3b4d68" stroke="#2c394d" strokeWidth="1.2" />
              <polygon points="8,-12 22,-32 36,-12" fill="#3b4d68" stroke="#2c394d" strokeWidth="1.2" />
              <polygon points="-14,-12 0,-46 14,-12" fill="#2f415c" stroke="#1f2c3f" strokeWidth="1.3" />
              <circle cx="0" cy="-49" r="3" fill="#d4a853" />
              <rect x="-56" y="19" width="112" height="18" rx="4" fill="#efe0bc" opacity="0.88" />
              <text x="0" y="33" textAnchor="middle" fill="#3b2b18" fontSize="13.5" fontWeight="700" fontFamily="Cinzel, Georgia, serif">
                Academy Keep
              </text>
            </g>

            {/* Ornate Compass Rose in bottom-right corner */}
            <g transform="translate(888 492)" opacity="0.72" stroke="#4f3b22" fill="none">
              <circle cx="0" cy="0" r="30" strokeWidth="1.2" />
              <circle cx="0" cy="0" r="24" strokeWidth="0.7" strokeDasharray="2 3" />
              <polygon points="0,-28 5,0 0,28 -5,0" fill="#8a6234" opacity="0.75" />
              <polygon points="-28,0 0,-5 28,0 0,5" fill="#4f3b22" opacity="0.4" />
              <text x="0" y="-34" textAnchor="middle" fill="#3b2b18" fontSize="12" fontWeight="700" fontFamily="Cinzel, Georgia, serif">N</text>
            </g>
          </svg>

          {/* Exactly Four Interactive Glowing Destination Pins */}
          {BUILDINGS_DATA.map((b) => {
            const Icon = DEST_ICONS[b.id] || Orbit;
            const isHot = hoveredId === b.id;
            return (
              <button
                key={b.id}
                type="button"
                className={`ea-pin ${isHot ? "is-hovered" : ""}`}
                style={{ left: `${b.atlas.x}%`, top: `${b.atlas.y}%` }}
                onMouseEnter={() => setHoveredId(b.id)}
                onMouseLeave={() => setHoveredId(null)}
                onFocus={() => setHoveredId(b.id)}
                onBlur={() => setHoveredId(null)}
                onClick={() => onSelectDestination(b)}
              >
                <span className="ea-pin__seal" style={{ borderColor: b.accent }}>
                  <span className="ea-pin__pulse" style={{ background: b.accent }} aria-hidden="true" />
                  <Icon size={15} style={{ color: "#f6ebd4" }} />
                </span>
                <span className="ea-pin__label">
                  <span className="ea-pin__name">{b.name}</span>
                  <span className="ea-pin__sub">{b.subtitle}</span>
                </span>
              </button>
            );
          })}
        </div>

        <p className="ea-footer-hint">
          Select a destination on the parchment atlas to step into the academy grounds, or click <strong>Explore Grounds in 3D</strong> above.
        </p>
      </motion.div>
    </div>
  );
}
