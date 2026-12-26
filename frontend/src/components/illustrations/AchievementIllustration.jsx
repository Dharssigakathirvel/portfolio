import PlaceholderIllustrationFrame from "./PlaceholderIllustrationFrame";

/**
 * Tasteful animated 2D editorial/cartoon illustrations representing each
 * achievement category while real photos & certificates are not yet uploaded.
 * Clearly labeled as temporary illustrations — never fake evidence or certificates.
 */
export default function AchievementIllustration({
  variant = "default",
  kind = "event",
  itemId,
}) {
  const isCertificate = kind === "certificate";
  const resolved = isCertificate ? "certificate" : variant;

  const captions = {
    certificate:
      "Temporary illustration — your real certificate image will replace this automatically once uploaded.",
    "sih-2025":
      "Temporary illustration representing a hardware hackathon milestone. Replace with real event photos when available.",
    "ekna-2025-technotalk":
      "Temporary illustration representing a technical talk & award moment. Replace with real stage photos when available.",
    "vivere-paper-presentation":
      "Temporary illustration representing a symposium paper presentation. Replace with real event photos when available.",
    "ief-coordinator":
      "Temporary illustration representing innovation leadership & team coordination. Replace with real photos when available.",
    "eee-association-member":
      "Temporary illustration representing EEE workshops & association activities. Replace with real photos when available.",
    "wdc-technical-member":
      "Temporary illustration representing mentorship & community outreach. Replace with real photos when available.",
    default:
      "Temporary illustration — replace with real event photographs when uploaded.",
  };

  const hintPath = itemId
    ? `Add files to public/assets/achievements/${itemId}/`
    : null;

  return (
    <PlaceholderIllustrationFrame
      badge={isCertificate ? "Temporary Illustration · Not a Real Certificate" : "Temporary Illustration"}
      caption={hintPath ? `${captions[resolved] || captions.default} (${hintPath})` : captions[resolved] || captions.default}
      ariaLabel={isCertificate ? "Temporary stylized certificate illustration" : `Temporary illustration for ${resolved}`}
    >
      <svg viewBox="0 0 420 210" className="dh-illus-svg" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="dhAchGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#E8A4C0" />
            <stop offset="100%" stopColor="#C4ADFF" />
          </linearGradient>
          <linearGradient id="dhAchCard" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#201E28" />
            <stop offset="100%" stopColor="#14131A" />
          </linearGradient>
        </defs>

        {resolved === "certificate" && (
          <g>
            {/* Outer stylized generic certificate frame — zero fake names/text */}
            <g className="dh-anim-float">
              <rect x="108" y="34" width="204" height="140" rx="14" fill="url(#dhAchCard)" stroke="url(#dhAchGrad)" strokeWidth="2" />
              <rect x="118" y="44" width="184" height="120" rx="9" stroke="#E8A4C0" strokeOpacity="0.32" strokeDasharray="5 4" />

              {/* Abstract wavy header & placeholder lines (no fake text) */}
              <rect x="168" y="60" width="84" height="8" rx="4" fill="url(#dhAchGrad)" fillOpacity="0.8" />
              <rect x="142" y="82" width="136" height="5" rx="2.5" fill="#F5F0FF" fillOpacity="0.28" />
              <rect x="158" y="95" width="104" height="5" rx="2.5" fill="#F5F0FF" fillOpacity="0.18" />
              <rect x="148" y="108" width="124" height="5" rx="2.5" fill="#F5F0FF" fillOpacity="0.14" />

              {/* Abstract placeholder signature lines */}
              <line x1="138" y1="142" x2="188" y2="142" stroke="#F5F0FF" strokeOpacity="0.24" strokeWidth="1.5" strokeLinecap="round" />
              <line x1="232" y1="142" x2="278" y2="142" stroke="#F5F0FF" strokeOpacity="0.24" strokeWidth="1.5" strokeLinecap="round" />

              {/* Glowing ribbon seal */}
              <path d="M270 132 L262 162 L274 155 L286 162 L278 132 Z" fill="#C4ADFF" fillOpacity="0.7" />
              <circle cx="274" cy="126" r="14" fill="url(#dhAchGrad)" className="dh-anim-pulse" />
              <circle cx="274" cy="126" r="8" fill="#17151F" />
              <path d="M274 121 L275.7 124.5 L279.5 125 L276.7 127.6 L277.4 131.2 L274 129.4 L270.6 131.2 L271.3 127.6 L268.5 125 L272.3 124.5 Z" fill="#E8A4C0" />
            </g>

            {/* Ambient sparkles */}
            <circle cx="88" cy="68" r="3" fill="#E8A4C0" className="dh-anim-twinkle" />
            <circle cx="336" cy="62" r="2.5" fill="#C4ADFF" className="dh-anim-twinkle-delay" />
            <path d="M84 122 L87 116 L90 122 L96 125 L90 128 L87 134 L84 128 L78 125 Z" fill="#C4ADFF" fillOpacity="0.7" className="dh-anim-twinkle-delay" />
          </g>
        )}

        {resolved === "sih-2025" && (
          <g>
            {/* Stage / pedestal */}
            <ellipse cx="210" cy="176" rx="115" ry="12" fill="#E8A4C0" fillOpacity="0.09" />
            <rect x="135" y="148" width="150" height="24" rx="8" fill="url(#dhAchCard)" stroke="#E8A4C0" strokeOpacity="0.35" />

            {/* Stylized hardware cube & microchip glow */}
            <g className="dh-anim-float">
              <rect x="174" y="92" width="72" height="50" rx="10" fill="url(#dhAchCard)" stroke="url(#dhAchGrad)" strokeWidth="2" />
              <rect x="192" y="104" width="36" height="26" rx="4" fill="#101016" stroke="#C4ADFF" strokeWidth="1.4" />
              {/* IC pins */}
              <path d="M180 110 H190 M180 117 H190 M180 124 H190 M230 110 H240 M230 117 H240 M230 124 H240" stroke="#E8A4C0" strokeWidth="1.6" strokeLinecap="round" />
              <circle cx="210" cy="117" r="4" fill="url(#dhAchGrad)" className="dh-anim-pulse" />

              {/* Rocket / innovation emblem rising */}
              <path d="M210 38 C222 50 222 68 216 80 H204 C198 68 198 50 210 38 Z" fill="url(#dhAchGrad)" />
              <circle cx="210" cy="60" r="4" fill="#14131A" />
              <path d="M204 74 L196 82 L204 80 Z M216 74 L224 82 L216 80 Z" fill="#C4ADFF" />
              <path d="M206 82 Q210 92 214 82" fill="#E8A4C0" fillOpacity="0.7" className="dh-anim-twinkle" />
            </g>

            {/* Student / team silhouettes flanking */}
            <g opacity="0.88">
              <circle cx="108" cy="126" r="10" fill="#E8A4C0" fillOpacity="0.35" stroke="#E8A4C0" strokeWidth="1.5" />
              <path d="M90 164 C90 146 126 146 126 164" fill="#231F2C" stroke="#E8A4C0" strokeOpacity="0.5" strokeWidth="1.5" />
              <circle cx="312" cy="126" r="10" fill="#C4ADFF" fillOpacity="0.35" stroke="#C4ADFF" strokeWidth="1.5" />
              <path d="M294 164 C294 146 330 146 330 164" fill="#231F2C" stroke="#C4ADFF" strokeOpacity="0.5" strokeWidth="1.5" />
            </g>

            {/* Floating celebratory sparks */}
            <circle cx="148" cy="62" r="3" fill="#E8A4C0" className="dh-anim-twinkle" />
            <circle cx="274" cy="56" r="3" fill="#C4ADFF" className="dh-anim-twinkle-delay" />
            <circle cx="290" cy="84" r="2" fill="#F5F0FF" className="dh-anim-twinkle" />
            <path d="M126 84 L128.5 79 L131 84 L136 86.5 L131 89 L128.5 94 L126 89 L121 86.5 Z" fill="#E8A4C0" fillOpacity="0.75" className="dh-anim-twinkle-delay" />
          </g>
        )}

        {resolved === "ekna-2025-technotalk" && (
          <g>
            {/* Stage floor */}
            <ellipse cx="210" cy="176" rx="125" ry="12" fill="#C4ADFF" fillOpacity="0.09" />

            {/* Presentation screen behind speaker */}
            <rect x="172" y="42" width="144" height="90" rx="10" fill="url(#dhAchCard)" stroke="#C4ADFF" strokeOpacity="0.45" strokeWidth="1.6" />
            <circle cx="212" cy="86" r="18" stroke="#E8A4C0" strokeOpacity="0.65" strokeWidth="1.5" strokeDasharray="4 3" className="dh-anim-spin-slow" style={{ transformOrigin: "212px 86px" }} />
            <circle cx="212" cy="86" r="6" fill="url(#dhAchGrad)" />
            <path d="M244 74 H296 M244 86 H286 M244 98 H292" stroke="#F5F0FF" strokeOpacity="0.3" strokeWidth="2.4" strokeLinecap="round" />
            <rect x="244" y="109" width="38" height="10" rx="5" fill="#E8A4C0" fillOpacity="0.35" />

            {/* Speaker & podium */}
            <g className="dh-anim-float">
              <circle cx="122" cy="84" r="13" fill="#E8A4C0" fillOpacity="0.3" stroke="#E8A4C0" strokeWidth="1.6" />
              <path d="M100 132 C100 108 144 108 144 132" fill="#231F2C" stroke="#E8A4C0" strokeOpacity="0.6" strokeWidth="1.6" />
              {/* Waving/presenting hand */}
              <path d="M140 112 L162 94" stroke="#E8A4C0" strokeWidth="3" strokeLinecap="round" />
              <circle cx="163" cy="92" r="3" fill="#E8A4C0" />
            </g>

            {/* Sound-wave arcs */}
            <path d="M145 76 Q152 84 145 92" stroke="#C4ADFF" strokeWidth="1.5" strokeLinecap="round" className="dh-anim-twinkle" />
            <path d="M153 71 Q163 84 153 97" stroke="#E8A4C0" strokeOpacity="0.6" strokeWidth="1.4" strokeLinecap="round" className="dh-anim-twinkle-delay" />

            {/* Podium */}
            <rect x="96" y="130" width="52" height="44" rx="6" fill="url(#dhAchCard)" stroke="#E8A4C0" strokeOpacity="0.4" />
            <rect x="90" y="126" width="64" height="8" rx="4" fill="url(#dhAchGrad)" />

            {/* Trophy badge floating beside screen */}
            <g className="dh-anim-float-slow">
              <circle cx="332" cy="56" r="18" fill="#1B1824" stroke="url(#dhAchGrad)" strokeWidth="1.8" />
              <path d="M324 50 H340 V57 C340 62 336 65 332 65 C328 65 324 62 324 57 Z" fill="url(#dhAchGrad)" />
              <rect x="330" y="65" width="4" height="5" fill="#E8A4C0" />
              <rect x="326" y="69" width="12" height="2.5" rx="1" fill="#C4ADFF" />
            </g>
          </g>
        )}

        {resolved === "vivere-paper-presentation" && (
          <g>
            <ellipse cx="210" cy="178" rx="118" ry="11" fill="#E8A4C0" fillOpacity="0.08" />

            {/* Research paper card */}
            <g className="dh-anim-float">
              <rect x="132" y="38" width="120" height="134" rx="12" fill="url(#dhAchCard)" stroke="#C4ADFF" strokeOpacity="0.5" strokeWidth="1.8" />
              <rect x="148" y="54" width="68" height="7" rx="3.5" fill="url(#dhAchGrad)" />
              <rect x="148" y="68" width="88" height="4.5" rx="2.2" fill="#F5F0FF" fillOpacity="0.22" />
              <rect x="148" y="79" width="76" height="4.5" rx="2.2" fill="#F5F0FF" fillOpacity="0.16" />

              {/* Mini smart-irrigation wave chart */}
              <rect x="148" y="96" width="88" height="44" rx="8" fill="#121118" stroke="#E8A4C0" strokeOpacity="0.25" />
              <path d="M156 128 Q174 106 192 120 T228 106" stroke="url(#dhAchGrad)" strokeWidth="2.4" strokeLinecap="round" className="dh-anim-dash" strokeDasharray="8 4" />
              <circle cx="192" cy="120" r="3" fill="#E8A4C0" className="dh-anim-pulse" />
              <circle cx="228" cy="106" r="3" fill="#C4ADFF" className="dh-anim-pulse" />

              <rect x="148" y="150" width="54" height="4.5" rx="2.2" fill="#F5F0FF" fillOpacity="0.2" />
            </g>

            {/* Sprout / leaf badge symbolizing Smart Irrigation paper */}
            <g className="dh-anim-float-slow">
              <circle cx="278" cy="96" r="28" fill="#191722" stroke="url(#dhAchGrad)" strokeWidth="1.8" />
              <path d="M278 112 V88" stroke="#E8A4C0" strokeWidth="2.4" strokeLinecap="round" />
              <path d="M278 96 C264 94 262 82 262 82 C262 82 274 80 278 96 Z" fill="#C4ADFF" fillOpacity="0.8" />
              <path d="M278 92 C292 90 295 78 295 78 C295 78 282 76 278 92 Z" fill="#E8A4C0" fillOpacity="0.9" />
            </g>

            <circle cx="104" cy="70" r="2.8" fill="#E8A4C0" className="dh-anim-twinkle" />
            <circle cx="320" cy="60" r="2.5" fill="#C4ADFF" className="dh-anim-twinkle-delay" />
            <circle cx="318" cy="138" r="2.2" fill="#F5F0FF" className="dh-anim-twinkle" />
          </g>
        )}

        {resolved === "ief-coordinator" && (
          <g>
            <ellipse cx="210" cy="176" rx="118" ry="11" fill="#E8A4C0" fillOpacity="0.08" />
            {/* Connected collaboration network */}
            <path d="M120 128 L210 88 L300 128 M120 128 Q210 162 300 128" stroke="#C4ADFF" strokeOpacity="0.38" strokeWidth="1.6" strokeDasharray="5 4" className="dh-anim-dash" />

            {/* Lightbulb innovation core */}
            <g className="dh-anim-float">
              <circle cx="210" cy="82" r="28" fill="#1C1925" stroke="url(#dhAchGrad)" strokeWidth="2" />
              <path d="M202 82 C202 74 218 74 218 82 C218 87 214 89 214 93 H206 C206 89 202 87 202 82 Z" fill="url(#dhAchGrad)" />
              <rect x="206" y="95" width="8" height="3" rx="1.5" fill="#F5F0FF" fillOpacity="0.7" />
              {/* Idea rays */}
              <path d="M210 64 V58 M194 72 L189 68 M226 72 L231 68" stroke="#E8A4C0" strokeWidth="1.8" strokeLinecap="round" className="dh-anim-twinkle" />
            </g>

            {/* Team nodes */}
            <g>
              <circle cx="120" cy="128" r="16" fill="#1B1923" stroke="#E8A4C0" strokeWidth="1.6" />
              <circle cx="120" cy="123" r="4.5" fill="#E8A4C0" />
              <path d="M111 136 C112 130 128 130 129 136" fill="#E8A4C0" fillOpacity="0.45" />

              <circle cx="300" cy="128" r="16" fill="#1B1923" stroke="#C4ADFF" strokeWidth="1.6" />
              <circle cx="300" cy="123" r="4.5" fill="#C4ADFF" />
              <path d="M291 136 C292 130 308 130 309 136" fill="#C4ADFF" fillOpacity="0.45" />

              <circle cx="210" cy="148" r="18" fill="#1B1923" stroke="url(#dhAchGrad)" strokeWidth="1.8" />
              <circle cx="210" cy="143" r="5" fill="#F5F0FF" fillOpacity="0.88" />
              <path d="M199 158 C200 150 220 150 221 158" fill="url(#dhAchGrad)" fillOpacity="0.55" />
            </g>
          </g>
        )}

        {resolved === "eee-association-member" && (
          <g>
            {/* Outer subtle circuit lines */}
            <path d="M72 108 H134 M286 108 H348 M210 156 V178" stroke="#E8A4C0" strokeOpacity="0.3" strokeWidth="1.6" strokeDasharray="4 4" />

            {/* Large slowly rotating gear */}
            <g className="dh-anim-spin-slow" style={{ transformOrigin: "178px 106px" }}>
              <circle cx="178" cy="106" r="34" fill="#181622" stroke="#E8A4C0" strokeOpacity="0.65" strokeWidth="2.5" strokeDasharray="10 7" />
              <circle cx="178" cy="106" r="22" fill="#121118" stroke="#C4ADFF" strokeOpacity="0.4" strokeWidth="1.5" />
            </g>
            {/* Inner lightning bolt */}
            <path d="M180 92 L170 108 H178 L175 121 L187 104 H179 Z" fill="url(#dhAchGrad)" className="dh-anim-pulse" />

            {/* Secondary gear */}
            <g className="dh-anim-spin-reverse" style={{ transformOrigin: "248px 116px" }}>
              <circle cx="248" cy="116" r="24" fill="#181622" stroke="#C4ADFF" strokeOpacity="0.7" strokeWidth="2.2" strokeDasharray="8 6" />
              <circle cx="248" cy="116" r="10" fill="#121118" stroke="#E8A4C0" strokeWidth="1.4" />
            </g>

            {/* Signal waveform bar */}
            <path d="M116 164 H158 L168 148 L178 176 L188 156 L198 164 H260" stroke="url(#dhAchGrad)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="dh-anim-dash" strokeDasharray="8 4" />
            <circle cx="268" cy="68" r="3" fill="#E8A4C0" className="dh-anim-twinkle" />
            <circle cx="116" cy="74" r="2.5" fill="#C4ADFF" className="dh-anim-twinkle-delay" />
          </g>
        )}

        {resolved === "wdc-technical-member" && (
          <g>
            {/* Orbiting halo ring */}
            <ellipse cx="210" cy="106" rx="92" ry="34" transform="rotate(-14 210 106)" stroke="#E8A4C0" strokeOpacity="0.38" strokeWidth="1.5" strokeDasharray="6 4" className="dh-anim-dash" />
            <ellipse cx="210" cy="106" rx="76" ry="28" transform="rotate(18 210 106)" stroke="#C4ADFF" strokeOpacity="0.34" strokeWidth="1.5" />

            {/* Stylized globe */}
            <g className="dh-anim-float">
              <circle cx="210" cy="106" r="42" fill="url(#dhAchCard)" stroke="url(#dhAchGrad)" strokeWidth="2" />
              <ellipse cx="210" cy="106" rx="19" ry="42" stroke="#E8A4C0" strokeOpacity="0.36" strokeWidth="1.3" />
              <line x1="168" y1="106" x2="252" y2="106" stroke="#C4ADFF" strokeOpacity="0.36" strokeWidth="1.3" />
              <path d="M174 88 Q210 98 246 88 M174 124 Q210 114 246 124" stroke="#F5F0FF" strokeOpacity="0.18" strokeWidth="1.2" />
              <circle cx="210" cy="106" r="6" fill="url(#dhAchGrad)" className="dh-anim-pulse" />
            </g>

            {/* Orbiting mentorship spark nodes */}
            <circle cx="122" cy="126" r="6" fill="#E8A4C0" fillOpacity="0.85" className="dh-anim-twinkle" />
            <circle cx="296" cy="84" r="6" fill="#C4ADFF" fillOpacity="0.85" className="dh-anim-twinkle-delay" />
            <circle cx="268" cy="150" r="4.5" fill="#F5F0FF" fillOpacity="0.7" className="dh-anim-twinkle" />
            <circle cx="152" cy="64" r="4" fill="#C4ADFF" fillOpacity="0.65" className="dh-anim-twinkle-delay" />
          </g>
        )}

        {resolved === "default" && (
          <g className="dh-anim-float">
            <circle cx="210" cy="104" r="44" fill="url(#dhAchCard)" stroke="url(#dhAchGrad)" strokeWidth="2" />
            <path d="M210 74 L218 92 L238 94 L223 107 L227 126 L210 116 L193 126 L197 107 L182 94 L202 92 Z" fill="url(#dhAchGrad)" />
            <circle cx="142" cy="70" r="3" fill="#E8A4C0" className="dh-anim-twinkle" />
            <circle cx="278" cy="74" r="3" fill="#C4ADFF" className="dh-anim-twinkle-delay" />
          </g>
        )}
      </svg>
    </PlaceholderIllustrationFrame>
  );
}
