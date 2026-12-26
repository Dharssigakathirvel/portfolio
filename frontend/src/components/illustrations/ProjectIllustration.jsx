import PlaceholderIllustrationFrame from "./PlaceholderIllustrationFrame";

/**
 * Clean, professional animated 2D technical illustrations for hardware &
 * software projects while real prototype photos/diagrams are pending upload.
 * Supports `mode="prototype"` and `mode="diagram"`.
 */
export default function ProjectIllustration({
  variant = "default",
  mode = "prototype",
  projectId,
}) {
  const isDiagram = mode === "diagram";
  const hintPath = projectId ? `public/assets/projects/${projectId}/` : "src/data/projects.js";

  const caption = isDiagram
    ? `Temporary block-flow illustration — replace with your actual circuit or architecture diagram in ${hintPath}.`
    : `Temporary technical illustration — replace with your real prototype photographs in ${hintPath}.`;

  return (
    <PlaceholderIllustrationFrame
      badge={isDiagram ? "Temporary Illustration · System Flow" : "Temporary Technical Illustration"}
      caption={caption}
      ariaLabel={`Temporary ${isDiagram ? "block diagram" : "technical"} illustration for ${variant}`}
    >
      <svg viewBox="0 0 460 220" className="dh-illus-svg" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="dhPrjGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#E8A4C0" />
            <stop offset="100%" stopColor="#C4ADFF" />
          </linearGradient>
          <linearGradient id="dhPrjPanel" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#1E1C26" />
            <stop offset="100%" stopColor="#121118" />
          </linearGradient>
        </defs>

        {/* ── SMART IRRIGATION ─────────────────────────────── */}
        {variant === "smart-irrigation" && !isDiagram && (
          <g>
            {/* Soil planter + plant */}
            <rect x="64" y="138" width="112" height="44" rx="10" fill="url(#dhPrjPanel)" stroke="#E8A4C0" strokeOpacity="0.45" strokeWidth="1.6" />
            <rect x="72" y="144" width="96" height="10" rx="5" fill="#3B2B2C" />
            {/* Swaying sprout */}
            <g className="dh-anim-sway" style={{ transformOrigin: "118px 144px" }}>
              <path d="M118 144 V94" stroke="#E8A4C0" strokeWidth="2.8" strokeLinecap="round" />
              <path d="M118 118 C96 114 94 94 94 94 C94 94 114 92 118 118 Z" fill="#C4ADFF" fillOpacity="0.82" />
              <path d="M118 106 C140 102 144 82 144 82 C144 82 122 80 118 106 Z" fill="#E8A4C0" fillOpacity="0.9" />
            </g>
            {/* Soil moisture probe */}
            <rect x="148" y="114" width="10" height="46" rx="3" fill="#2A2835" stroke="#C4ADFF" strokeWidth="1.3" />
            <circle cx="153" cy="122" r="2.2" fill="#E8A4C0" className="dh-anim-pulse" />
            {/* Falling water droplet */}
            <path d="M88 64 C88 64 95 75 95 80 C95 84 92 87 88 87 C84 87 81 84 81 80 C81 75 88 64 88 64 Z" fill="#C4ADFF" className="dh-anim-drop" />

            {/* Cable trace from sensor to ESP32 */}
            <path d="M158 124 H212 V118 H234" stroke="url(#dhPrjGrad)" strokeWidth="2" strokeDasharray="6 4" className="dh-anim-dash" />

            {/* ESP32 board */}
            <rect x="234" y="84" width="82" height="94" rx="10" fill="url(#dhPrjPanel)" stroke="url(#dhPrjGrad)" strokeWidth="1.8" />
            <rect x="252" y="100" width="46" height="36" rx="4" fill="#101016" stroke="#E8A4C0" strokeOpacity="0.55" />
            <text x="275" y="122" textAnchor="middle" fill="#F5F0FF" fontSize="9" fontFamily="DM Sans, sans-serif" fontWeight="600">ESP32</text>
            <circle cx="250" cy="156" r="3" fill="#E8A4C0" className="dh-anim-pulse" />
            <rect x="262" y="152" width="38" height="8" rx="4" fill="#C4ADFF" fillOpacity="0.25" />

            {/* Wi-Fi arcs rising to Blynk cloud */}
            <path d="M298 68 Q314 54 330 68" stroke="#E8A4C0" strokeWidth="1.8" strokeLinecap="round" className="dh-anim-twinkle" />
            <path d="M304 75 Q314 66 324 75" stroke="#C4ADFF" strokeWidth="1.8" strokeLinecap="round" className="dh-anim-twinkle-delay" />

            {/* Blynk dashboard cloud card */}
            <g className="dh-anim-float">
              <rect x="344" y="54" width="76" height="58" rx="12" fill="url(#dhPrjPanel)" stroke="#C4ADFF" strokeOpacity="0.55" strokeWidth="1.5" />
              <text x="382" y="74" textAnchor="middle" fill="#C4ADFF" fontSize="9" fontFamily="DM Sans, sans-serif" fontWeight="600">BLYNK</text>
              <rect x="358" y="84" width="48" height="6" rx="3" fill="#F5F0FF" fillOpacity="0.16" />
              <rect x="358" y="84" width="32" height="6" rx="3" fill="url(#dhPrjGrad)" className="dh-anim-pulse" />
              <rect x="358" y="96" width="28" height="5" rx="2.5" fill="#E8A4C0" fillOpacity="0.5" />
            </g>
          </g>
        )}

        {variant === "smart-irrigation" && isDiagram && (
          <DiagramFlow
            nodes={[
              { x: 34, label: "Soil Sensor", sub: "Moisture Input" },
              { x: 158, label: "ESP32", sub: "Embedded C" },
              { x: 282, label: "Relay / Pump", sub: "Auto Control" },
            ]}
            cloud={{ x: 374, y: 34, label: "Blynk UI", sub: "Live Monitor" }}
          />
        )}

        {/* ── DOG DETECTION SYSTEM ─────────────────────────── */}
        {variant === "dog-detection-system" && !isDiagram && (
          <g>
            {/* ESP32-CAM module */}
            <rect x="52" y="68" width="94" height="86" rx="12" fill="url(#dhPrjPanel)" stroke="url(#dhPrjGrad)" strokeWidth="1.8" />
            <circle cx="99" cy="104" r="21" fill="#101016" stroke="#C4ADFF" strokeWidth="1.8" />
            <circle cx="99" cy="104" r="11" fill="#231D30" stroke="#E8A4C0" strokeWidth="1.4" />
            <circle cx="95" cy="100" r="3" fill="#F5F0FF" fillOpacity="0.7" />
            <text x="99" y="142" textAnchor="middle" fill="#F5F0FF" fontSize="8.5" fontFamily="DM Sans, sans-serif" fontWeight="600">ESP32-CAM</text>

            {/* Ultrasonic sensor below lens arc */}
            <rect x="164" y="92" width="54" height="38" rx="8" fill="url(#dhPrjPanel)" stroke="#E8A4C0" strokeOpacity="0.55" strokeWidth="1.5" />
            <circle cx="179" cy="111" r="9" fill="#101016" stroke="#C4ADFF" strokeWidth="1.4" />
            <circle cx="203" cy="111" r="9" fill="#101016" stroke="#C4ADFF" strokeWidth="1.4" />

            {/* Ultrasonic ping arcs */}
            <path d="M234 90 Q252 111 234 132" stroke="#E8A4C0" strokeWidth="2" strokeLinecap="round" className="dh-anim-ping1" />
            <path d="M250 78 Q276 111 250 144" stroke="#C4ADFF" strokeWidth="1.8" strokeLinecap="round" className="dh-anim-ping2" />
            <path d="M266 66 Q298 111 266 156" stroke="#E8A4C0" strokeOpacity="0.55" strokeWidth="1.5" strokeLinecap="round" className="dh-anim-ping3" />

            {/* Stylized friendly dog silhouette */}
            <g className="dh-anim-float">
              <ellipse cx="348" cy="138" rx="28" ry="18" fill="#252130" stroke="#C4ADFF" strokeOpacity="0.7" strokeWidth="1.6" />
              <circle cx="322" cy="110" r="14" fill="#252130" stroke="#E8A4C0" strokeWidth="1.6" />
              {/* Ear & snout */}
              <path d="M312 100 L306 112 L316 112 Z" fill="#E8A4C0" fillOpacity="0.6" />
              <circle cx="309" cy="112" r="3" fill="#F5F0FF" fillOpacity="0.75" />
              {/* Legs & tail */}
              <line x1="330" y1="152" x2="328" y2="174" stroke="#C4ADFF" strokeWidth="3.5" strokeLinecap="round" />
              <line x1="364" y1="152" x2="366" y2="174" stroke="#C4ADFF" strokeWidth="3.5" strokeLinecap="round" />
              <path d="M374 130 Q392 116 388 106" stroke="#E8A4C0" strokeWidth="3" strokeLinecap="round" />
            </g>

            {/* Alert beacon */}
            <g className="dh-anim-pulse">
              <circle cx="394" cy="58" r="12" fill="#E8A4C0" fillOpacity="0.2" stroke="#E8A4C0" strokeWidth="1.5" />
              <line x1="394" y1="53" x2="394" y2="59" stroke="#F5F0FF" strokeWidth="2" strokeLinecap="round" />
              <circle cx="394" cy="63" r="1.4" fill="#F5F0FF" />
            </g>
          </g>
        )}

        {variant === "dog-detection-system" && isDiagram && (
          <DiagramFlow
            nodes={[
              { x: 34, label: "Ultrasonic + CAM", sub: "Proximity Input" },
              { x: 170, label: "ESP32-CAM", sub: "Embedded C" },
              { x: 306, label: "Alert Module", sub: "Safety Trigger" },
            ]}
          />
        )}

        {/* ── AQUAVOLT ─────────────────────────────────────── */}
        {variant === "aquavolt" && !isDiagram && (
          <g>
            {/* Atmospheric moisture mist particles */}
            <circle cx="88" cy="52" r="4" fill="#C4ADFF" fillOpacity="0.7" className="dh-anim-drop" />
            <circle cx="118" cy="40" r="3" fill="#E8A4C0" fillOpacity="0.8" className="dh-anim-drop-delay" />
            <circle cx="146" cy="58" r="3.5" fill="#C4ADFF" fillOpacity="0.6" className="dh-anim-drop" />

            {/* Hygroscopic / piezoelectric harvester slab */}
            <rect x="64" y="102" width="108" height="44" rx="10" fill="url(#dhPrjPanel)" stroke="url(#dhPrjGrad)" strokeWidth="1.8" />
            <rect x="74" y="110" width="88" height="10" rx="5" fill="#C4ADFF" fillOpacity="0.32" />
            <rect x="74" y="126" width="88" height="10" rx="5" fill="#E8A4C0" fillOpacity="0.28" />
            <text x="118" y="164" textAnchor="middle" fill="#F5F0FF" fillOpacity="0.7" fontSize="8.5" fontFamily="DM Sans, sans-serif">Piezo / Hygroscopic</text>

            {/* Energy trace */}
            <path d="M172 124 H214" stroke="url(#dhPrjGrad)" strokeWidth="2.2" strokeDasharray="6 4" className="dh-anim-dash" />

            {/* BQ25504 Energy IC */}
            <rect x="214" y="92" width="86" height="64" rx="10" fill="url(#dhPrjPanel)" stroke="#E8A4C0" strokeWidth="1.8" />
            <text x="257" y="120" textAnchor="middle" fill="#E8A4C0" fontSize="10" fontFamily="DM Sans, sans-serif" fontWeight="600">BQ25504</text>
            <text x="257" y="135" textAnchor="middle" fill="#F5F0FF" fillOpacity="0.65" fontSize="8" fontFamily="DM Sans, sans-serif">Energy IC</text>
            <path d="M256 68 L249 81 H256 L253 90 L264 78 H257 Z" fill="url(#dhPrjGrad)" className="dh-anim-pulse" />

            {/* Trace to storage / ESP32 */}
            <path d="M300 124 H336" stroke="url(#dhPrjGrad)" strokeWidth="2.2" strokeDasharray="6 4" className="dh-anim-dash" />

            {/* Storage bar + MCU monitor */}
            <rect x="336" y="74" width="76" height="100" rx="12" fill="url(#dhPrjPanel)" stroke="#C4ADFF" strokeOpacity="0.6" strokeWidth="1.6" />
            <text x="374" y="94" textAnchor="middle" fill="#C4ADFF" fontSize="8.5" fontFamily="DM Sans, sans-serif" fontWeight="600">MONITOR</text>
            <rect x="358" y="106" width="32" height="50" rx="6" fill="#101016" stroke="#E8A4C0" strokeOpacity="0.45" />
            <rect x="364" y="126" width="20" height="24" rx="3" fill="url(#dhPrjGrad)" className="dh-anim-pulse" />
          </g>
        )}

        {variant === "aquavolt" && isDiagram && (
          <DiagramFlow
            nodes={[
              { x: 26, label: "Moisture Layer", sub: "Piezo / Hygro" },
              { x: 162, label: "BQ25504 IC", sub: "Power Harvest" },
              { x: 298, label: "Arduino / ESP32", sub: "Data Monitor" },
            ]}
          />
        )}

        {/* ── EDUBRIDGE ────────────────────────────────────── */}
        {variant === "edubridge" && !isDiagram && (
          <g>
            {/* Browser window frame */}
            <rect x="92" y="34" width="276" height="152" rx="14" fill="url(#dhPrjPanel)" stroke="url(#dhPrjGrad)" strokeWidth="1.8" />
            <circle cx="114" cy="52" r="3.5" fill="#E8A4C0" fillOpacity="0.7" />
            <circle cx="128" cy="52" r="3.5" fill="#C4ADFF" fillOpacity="0.7" />
            <circle cx="142" cy="52" r="3.5" fill="#F5F0FF" fillOpacity="0.3" />
            <line x1="92" y1="64" x2="368" y2="64" stroke="#E8A4C0" strokeOpacity="0.18" />

            {/* Filter pills */}
            <rect x="114" y="78" width="54" height="16" rx="8" fill="#E8A4C0" fillOpacity="0.22" stroke="#E8A4C0" strokeOpacity="0.5" />
            <rect x="176" y="78" width="64" height="16" rx="8" fill="#C4ADFF" fillOpacity="0.18" stroke="#C4ADFF" strokeOpacity="0.4" />
            <rect x="248" y="78" width="48" height="16" rx="8" fill="#F5F0FF" fillOpacity="0.08" />

            {/* Scholarship cards */}
            <rect x="114" y="106" width="112" height="60" rx="10" fill="#171520" stroke="#E8A4C0" strokeOpacity="0.32" />
            <rect x="126" y="120" width="68" height="6" rx="3" fill="url(#dhPrjGrad)" />
            <rect x="126" y="134" width="84" height="4.5" rx="2.2" fill="#F5F0FF" fillOpacity="0.2" />
            <rect x="126" y="146" width="52" height="4.5" rx="2.2" fill="#F5F0FF" fillOpacity="0.14" />

            <rect x="236" y="106" width="110" height="60" rx="10" fill="#171520" stroke="#C4ADFF" strokeOpacity="0.32" />
            <rect x="248" y="120" width="60" height="6" rx="3" fill="#C4ADFF" fillOpacity="0.8" />
            <rect x="248" y="134" width="76" height="4.5" rx="2.2" fill="#F5F0FF" fillOpacity="0.2" />
            <rect x="248" y="146" width="46" height="4.5" rx="2.2" fill="#F5F0FF" fillOpacity="0.14" />

            {/* Floating graduation cap */}
            <g className="dh-anim-float">
              <polygon points="364,46 392,58 364,70 336,58" fill="url(#dhPrjGrad)" />
              <path d="M348 64 V76 C348 76 364 84 380 76 V64" fill="#1C1925" stroke="#C4ADFF" strokeWidth="1.4" />
            </g>
          </g>
        )}

        {variant === "edubridge" && isDiagram && (
          <DiagramFlow
            nodes={[
              { x: 34, label: "React UI", sub: "Smart Filters" },
              { x: 170, label: "Node / Express", sub: "REST API" },
              { x: 306, label: "MongoDB", sub: "Listings & Alerts" },
            ]}
          />
        )}

        {/* ── BANKING APP ──────────────────────────────────── */}
        {variant === "banking-app" && !isDiagram && (
          <g>
            {/* Dashboard frame */}
            <rect x="92" y="34" width="276" height="152" rx="14" fill="url(#dhPrjPanel)" stroke="url(#dhPrjGrad)" strokeWidth="1.8" />
            <rect x="114" y="54" width="118" height="72" rx="12" fill="url(#dhPrjGrad)" fillOpacity="0.18" stroke="url(#dhPrjGrad)" strokeWidth="1.5" />
            <rect x="128" y="70" width="28" height="18" rx="4" fill="#E8A4C0" fillOpacity="0.5" />
            <rect x="128" y="102" width="78" height="6" rx="3" fill="#F5F0FF" fillOpacity="0.4" />

            {/* Trend sparkline panel */}
            <rect x="244" y="54" width="104" height="72" rx="12" fill="#15141D" stroke="#C4ADFF" strokeOpacity="0.3" />
            <path d="M256 108 L274 96 L292 100 L312 78 L336 70" stroke="url(#dhPrjGrad)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" className="dh-anim-dash" strokeDasharray="8 4" />
            <circle cx="336" cy="70" r="3.5" fill="#E8A4C0" className="dh-anim-pulse" />

            {/* Transaction rows */}
            <rect x="114" y="138" width="234" height="12" rx="6" fill="#F5F0FF" fillOpacity="0.06" />
            <rect x="114" y="158" width="180" height="12" rx="6" fill="#F5F0FF" fillOpacity="0.04" />

            {/* Security shield badge */}
            <g className="dh-anim-float">
              <path d="M366 42 L386 50 V66 C386 78 376 86 366 90 C356 86 346 78 346 66 V50 Z" fill="#1B1926" stroke="url(#dhPrjGrad)" strokeWidth="1.8" />
              <path d="M359 66 L364 71 L374 60" stroke="#E8A4C0" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            </g>
          </g>
        )}

        {variant === "banking-app" && isDiagram && (
          <DiagramFlow
            nodes={[
              { x: 34, label: "React Client", sub: "User Auth" },
              { x: 170, label: "Node / Express", sub: "Tx Logic" },
              { x: 306, label: "MongoDB", sub: "Balances & Log" },
            ]}
          />
        )}

        {/* ── DEFAULT HARDWARE FALLBACK ────────────────────── */}
        {variant === "default" && (
          <g className="dh-anim-float">
            <rect x="150" y="64" width="160" height="92" rx="14" fill="url(#dhPrjPanel)" stroke="url(#dhPrjGrad)" strokeWidth="2" />
            <circle cx="230" cy="110" r="24" stroke="#E8A4C0" strokeOpacity="0.5" strokeWidth="1.8" strokeDasharray="6 4" className="dh-anim-spin-slow" style={{ transformOrigin: "230px 110px" }} />
            <circle cx="230" cy="110" r="8" fill="url(#dhPrjGrad)" />
          </g>
        )}
      </svg>
    </PlaceholderIllustrationFrame>
  );
}

/** Shared horizontal animated block-flow schematic renderer */
function DiagramFlow({ nodes, cloud }) {
  return (
    <g>
      {nodes.map((node, i) => {
        const next = nodes[i + 1];
        return (
          <g key={node.label}>
            {next && (
              <line
                x1={node.x + 114}
                y1={cloud ? 140 : 112}
                x2={next.x}
                y2={cloud ? 140 : 112}
                stroke="url(#dhPrjGrad)"
                strokeWidth="2.2"
                strokeDasharray="6 4"
                className="dh-anim-dash"
              />
            )}
            <rect
              x={node.x}
              y={cloud ? 108 : 80}
              width="114"
              height="64"
              rx="12"
              fill="url(#dhPrjPanel)"
              stroke="url(#dhPrjGrad)"
              strokeWidth="1.6"
            />
            <text
              x={node.x + 57}
              y={cloud ? 136 : 108}
              textAnchor="middle"
              fill="#F5F0FF"
              fontSize="10.5"
              fontFamily="DM Sans, sans-serif"
              fontWeight="600"
            >
              {node.label}
            </text>
            <text
              x={node.x + 57}
              y={cloud ? 153 : 125}
              textAnchor="middle"
              fill="#E8A4C0"
              fontSize="8.5"
              fontFamily="DM Sans, sans-serif"
            >
              {node.sub}
            </text>
          </g>
        );
      })}

      {cloud && (
        <g className="dh-anim-float">
          <path
            d="M215 108 V62 H346"
            stroke="#C4ADFF"
            strokeOpacity="0.65"
            strokeWidth="1.8"
            strokeDasharray="5 4"
            className="dh-anim-dash"
          />
          <rect
            x="346"
            y={cloud.y}
            width="92"
            height="54"
            rx="12"
            fill="url(#dhPrjPanel)"
            stroke="#C4ADFF"
            strokeWidth="1.6"
          />
          <text x="392" y={cloud.y + 24} textAnchor="middle" fill="#F5F0FF" fontSize="9.5" fontFamily="DM Sans, sans-serif" fontWeight="600">
            {cloud.label}
          </text>
          <text x="392" y={cloud.y + 40} textAnchor="middle" fill="#C4ADFF" fontSize="8" fontFamily="DM Sans, sans-serif">
            {cloud.sub}
          </text>
        </g>
      )}
    </g>
  );
}
