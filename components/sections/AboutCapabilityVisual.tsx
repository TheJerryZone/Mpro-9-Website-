"use client";

type Props = {
  num: string;
  label: string;
};

export default function AboutCapabilityVisual({ num, label }: Props) {
  return (
    <div className="relative h-full w-full select-none" aria-hidden="true">
      {num === "01" && (
        <svg viewBox="0 0 420 200" className="h-full w-full" fill="none">
          <defs>
            <linearGradient id="beltGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#15966A" stopOpacity="0.15" />
              <stop offset="50%" stopColor="#15966A" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#0EA5E9" stopOpacity="0.2" />
            </linearGradient>
          </defs>
          {/* Grid */}
          <path d="M20 165 H400" stroke="#ffffff1a" strokeWidth="1" strokeDasharray="3 3" />
          {/* Optical Scanner Arch */}
          <path d="M105 130 V62 H165 V130" stroke="#0EA5E9" strokeWidth="2" />
          <rect x="115" y="54" width="40" height="12" rx="3" fill="#0d2038" stroke="#0EA5E9" strokeWidth="1.5" />
          <polygon points="122,66 148,66 160,128 110,128" fill="#0EA5E9" fillOpacity="0.14" />
          <line x1="112" y1="100" x2="158" y2="100" stroke="#38bdf8" strokeWidth="1" strokeDasharray="3 2" />
          <text x="135" y="47" textAnchor="middle" fill="#7dd3fc" fontSize="8" fontFamily="monospace" fontWeight="700">AI OPTICAL SCAN</text>

          {/* Conveyor Belt */}
          <rect x="30" y="130" width="230" height="18" rx="9" fill="url(#beltGrad)" stroke="#15966A" strokeWidth="1.5" />
          <circle cx="42" cy="139" r="4" fill="#15966A" />
          <circle cx="145" cy="139" r="4" fill="#15966A" />
          <circle cx="248" cy="139" r="4" fill="#15966A" />

          {/* Material Items on Belt */}
          <rect x="58" y="117" width="18" height="12" rx="2" fill="#F28C38" fillOpacity="0.85" />
          <rect x="126" y="115" width="16" height="14" rx="3" fill="#38bdf8" fillOpacity="0.9" />
          <rect x="195" y="118" width="18" height="11" rx="2" fill="#69B85A" fillOpacity="0.9" />

          {/* Robotic Sorting Arm */}
          <path d="M225 32 H265" stroke="#94a3b8" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="245" cy="32" r="5" fill="#15966A" stroke="#eaf1fa" strokeWidth="1.5" />
          <path d="M245 37 L228 74 L210 98" stroke="#cbd5e1" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="228" cy="74" r="3.5" fill="#f6c453" />
          <path d="M204 98 L210 107 M216 98 L210 107" stroke="#f6c453" strokeWidth="2" strokeLinecap="round" />

          {/* Recovery Chutes / Bins */}
          <rect x="285" y="92" width="32" height="56" rx="4" fill="#0d2038" stroke="#38bdf8" strokeWidth="1.4" />
          <text x="301" y="114" textAnchor="middle" fill="#7dd3fc" fontSize="8" fontFamily="monospace" fontWeight="700">PET</text>
          <text x="301" y="132" textAnchor="middle" fill="#eaf1fa" fontSize="7" fontFamily="monospace">98%</text>

          <rect x="325" y="92" width="32" height="56" rx="4" fill="#0d2038" stroke="#69B85A" strokeWidth="1.4" />
          <text x="341" y="114" textAnchor="middle" fill="#86efac" fontSize="8" fontFamily="monospace" fontWeight="700">HDPE</text>
          <text x="341" y="132" textAnchor="middle" fill="#eaf1fa" fontSize="7" fontFamily="monospace">96%</text>

          <rect x="365" y="92" width="32" height="56" rx="4" fill="#0d2038" stroke="#F28C38" strokeWidth="1.4" />
          <text x="381" y="114" textAnchor="middle" fill="#fdba74" fontSize="8" fontFamily="monospace" fontWeight="700">ALU</text>
          <text x="381" y="132" textAnchor="middle" fill="#eaf1fa" fontSize="7" fontFamily="monospace">99%</text>

          {/* Closed-Loop Return Arc */}
          <path d="M341 154 C341 182, 48 182, 48 154" stroke="#15966A" strokeWidth="1.5" strokeDasharray="5 3" />
          <polygon points="48,150 44,158 52,158" fill="#15966A" />
          <text x="195" y="184" textAnchor="middle" fill="#8fe0be" fontSize="8" fontFamily="monospace" letterSpacing="1">CLOSED-LOOP RECOVERY FLOW</text>
        </svg>
      )}

      {num === "02" && (
        <svg viewBox="0 0 420 200" className="h-full w-full" fill="none">
          {/* Left Telemetry Nodes */}
          <rect x="18" y="24" width="112" height="40" rx="6" fill="#0d2038" stroke="#0EA5E9" strokeWidth="1.4" />
          <circle cx="32" cy="44" r="4" fill="#38bdf8" />
          <text x="42" y="41" fill="#eaf1fa" fontSize="8.5" fontFamily="monospace" fontWeight="700">WEIGHBRIDGE</text>
          <text x="42" y="54" fill="#7dd3fc" fontSize="7.5" fontFamily="monospace">14.82 t · LIVE</text>

          <rect x="18" y="80" width="112" height="40" rx="6" fill="#0d2038" stroke="#15966A" strokeWidth="1.4" />
          <circle cx="32" cy="100" r="4" fill="#34d399" />
          <text x="42" y="97" fill="#eaf1fa" fontSize="8.5" fontFamily="monospace" fontWeight="700">SORTIVA VISION</text>
          <text x="42" y="110" fill="#86efac" fontSize="7.5" fontFamily="monospace">AI ID · 99.1%</text>

          <rect x="18" y="136" width="112" height="40" rx="6" fill="#0d2038" stroke="#F28C38" strokeWidth="1.4" />
          <circle cx="32" cy="156" r="4" fill="#fb923c" />
          <text x="42" y="153" fill="#eaf1fa" fontSize="8.5" fontFamily="monospace" fontWeight="700">FLEET GPS</text>
          <text x="42" y="166" fill="#fdba74" fontSize="7.5" fontFamily="monospace">38 ACTIVE UNITS</text>

          {/* Data Connectors */}
          <path d="M130 44 H168 V86 H192" stroke="#0EA5E9" strokeWidth="1.5" strokeDasharray="4 2" />
          <path d="M130 100 H192" stroke="#15966A" strokeWidth="1.8" />
          <path d="M130 156 H168 V114 H192" stroke="#F28C38" strokeWidth="1.5" strokeDasharray="4 2" />
          <circle cx="192" cy="100" r="4" fill="#38bdf8" />

          {/* Unified WASTRAQ Operational Ledger */}
          <rect x="196" y="24" width="206" height="152" rx="8" fill="#091628" stroke="#38bdf8" strokeWidth="1.5" />
          <rect x="196" y="24" width="206" height="28" rx="8" fill="#132a4a" />
          <text x="210" y="42" fill="#eaf1fa" fontSize="9" fontFamily="monospace" fontWeight="700">WASTRAQ · UNIFIED LEDGER</text>
          <circle cx="386" cy="38" r="3.5" fill="#34d399" />

          {/* Ledger Rows */}
          <rect x="208" y="64" width="182" height="28" rx="4" fill="#10233d" stroke="#ffffff14" />
          <text x="216" y="76" fill="#7dd3fc" fontSize="7.5" fontFamily="monospace">WB-04 · GROSS/NET</text>
          <text x="216" y="86" fill="#eaf1fa" fontSize="7.5" fontFamily="monospace">14,820 kg · TIMESTAMPED</text>

          <rect x="208" y="100" width="182" height="28" rx="4" fill="#10233d" stroke="#ffffff14" />
          <text x="216" y="112" fill="#86efac" fontSize="7.5" fontFamily="monospace">OPTICAL STREAM · PET</text>
          <text x="216" y="122" fill="#eaf1fa" fontSize="7.5" fontFamily="monospace">GRADE A · VERIFIED BATCH</text>

          <rect x="208" y="136" width="182" height="28" rx="4" fill="#10233d" stroke="#ffffff14" />
          <text x="216" y="148" fill="#fdba74" fontSize="7.5" fontFamily="monospace">AUDIT LOG · SYNCED</text>
          <text x="216" y="158" fill="#eaf1fa" fontSize="7.5" fontFamily="monospace">SOURCE → MRF CHAIN</text>
        </svg>
      )}

      {num === "03" && (
        <svg viewBox="0 0 420 200" className="h-full w-full" fill="none">
          {/* Header Badges */}
          <rect x="24" y="20" width="96" height="22" rx="11" fill="#0d2038" stroke="#69B85A" strokeWidth="1.2" />
          <text x="72" y="34" textAnchor="middle" fill="#86efac" fontSize="7.5" fontFamily="monospace" fontWeight="700">1. BASELINE AUDIT</text>
          <path d="M124 31 H148" stroke="#69B85A" strokeWidth="1.4" />
          <rect x="152" y="20" width="106" height="22" rx="11" fill="#0d2038" stroke="#38bdf8" strokeWidth="1.2" />
          <text x="205" y="34" textAnchor="middle" fill="#7dd3fc" fontSize="7.5" fontFamily="monospace" fontWeight="700">2. NET ZERO ROADMAP</text>
          <path d="M262 31 H286" stroke="#38bdf8" strokeWidth="1.4" />
          <rect x="290" y="20" width="106" height="22" rx="11" fill="#0d2038" stroke="#f6c453" strokeWidth="1.2" />
          <text x="343" y="34" textAnchor="middle" fill="#fde68a" fontSize="7.5" fontFamily="monospace" fontWeight="700">3. ESG DISCLOSURE</text>

          {/* Chart Axes */}
          <line x1="42" y1="62" x2="42" y2="156" stroke="#ffffff33" strokeWidth="1.2" />
          <line x1="42" y1="156" x2="390" y2="156" stroke="#ffffff33" strokeWidth="1.2" />
          <line x1="42" y1="94" x2="390" y2="94" stroke="#ffffff12" strokeDasharray="3 3" />
          <line x1="42" y1="125" x2="390" y2="125" stroke="#ffffff12" strokeDasharray="3 3" />

          {/* Scope 1-3 Decarbonisation Bars */}
          <rect x="64" y="70" width="32" height="86" rx="3" fill="#F28C38" fillOpacity="0.85" />
          <rect x="144" y="88" width="32" height="68" rx="3" fill="#38bdf8" fillOpacity="0.85" />
          <rect x="224" y="112" width="32" height="44" rx="3" fill="#69B85A" fillOpacity="0.85" />
          <rect x="304" y="136" width="32" height="20" rx="3" fill="#15966A" fillOpacity="0.9" />

          {/* Trajectory Line */}
          <path d="M80 70 C135 80, 195 106, 320 136 L372 152" stroke="#a5c598" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="80" cy="70" r="4" fill="#f6c453" />
          <circle cx="160" cy="88" r="4" fill="#f6c453" />
          <circle cx="240" cy="112" r="4" fill="#f6c453" />
          <circle cx="320" cy="136" r="4" fill="#86efac" />
          <circle cx="372" cy="152" r="4.5" fill="#15966A" stroke="#fff" strokeWidth="1.5" />

          {/* Labels */}
          <text x="80" y="172" textAnchor="middle" fill="#cbd5e1" fontSize="8" fontFamily="monospace">BASELINE</text>
          <text x="160" y="172" textAnchor="middle" fill="#cbd5e1" fontSize="8" fontFamily="monospace">PHASE 1</text>
          <text x="240" y="172" textAnchor="middle" fill="#cbd5e1" fontSize="8" fontFamily="monospace">INTERIM</text>
          <text x="320" y="172" textAnchor="middle" fill="#cbd5e1" fontSize="8" fontFamily="monospace">TARGET</text>
          <text x="372" y="172" textAnchor="middle" fill="#86efac" fontSize="8" fontFamily="monospace" fontWeight="700">NET ZERO</text>
          <text x="216" y="188" textAnchor="middle" fill="#94a3b8" fontSize="7.5" fontFamily="monospace">SCOPE 1 · SCOPE 2 · SCOPE 3 REDUCTION PATHWAY</text>
        </svg>
      )}

      {num === "04" && (
        <svg viewBox="0 0 420 200" className="h-full w-full" fill="none">
          {/* Corridor Path */}
          <path d="M58 118 C115 118, 125 66, 200 66 C275 66, 285 118, 355 118" stroke="#F28C38" strokeWidth="2.5" strokeDasharray="6 4" />

          {/* Node 1: Collection Fleet */}
          <rect x="20" y="78" width="96" height="68" rx="8" fill="#0d2038" stroke="#F28C38" strokeWidth="1.5" />
          <text x="68" y="98" textAnchor="middle" fill="#fdba74" fontSize="8" fontFamily="monospace" fontWeight="700">COLLECTION FLEET</text>
          {/* Truck silhouette */}
          <rect x="44" y="108" width="28" height="14" rx="2" fill="#F28C38" fillOpacity="0.85" />
          <rect x="72" y="112" width="12" height="10" rx="2" fill="#cbd5e1" />
          <circle cx="52" cy="124" r="3.5" fill="#eaf1fa" />
          <circle cx="77" cy="124" r="3.5" fill="#eaf1fa" />
          <text x="68" y="138" textAnchor="middle" fill="#94a3b8" fontSize="7" fontFamily="monospace">GPS ROUTE ACTIVE</text>

          {/* Node 2: Transfer Station */}
          <rect x="152" y="30" width="116" height="66" rx="8" fill="#0d2038" stroke="#38bdf8" strokeWidth="1.5" />
          <text x="210" y="50" textAnchor="middle" fill="#7dd3fc" fontSize="8" fontFamily="monospace" fontWeight="700">TRANSFER STATION</text>
          <rect x="172" y="60" width="76" height="10" rx="5" fill="#152b48" stroke="#38bdf8" strokeWidth="1" />
          <rect x="172" y="60" width="52" height="10" rx="5" fill="#38bdf8" />
          <text x="210" y="84" textAnchor="middle" fill="#eaf1fa" fontSize="7.5" fontFamily="monospace">WEIGHBRIDGE SYNC</text>

          {/* Node 3: MRF */}
          <rect x="298" y="78" width="104" height="68" rx="8" fill="#0d2038" stroke="#15966A" strokeWidth="1.5" />
          <text x="350" y="98" textAnchor="middle" fill="#86efac" fontSize="8" fontFamily="monospace" fontWeight="700">MRF FACILITY</text>
          <rect x="314" y="108" width="20" height="18" rx="2" fill="#15966A" fillOpacity="0.8" />
          <rect x="340" y="108" width="20" height="18" rx="2" fill="#38bdf8" fillOpacity="0.8" />
          <rect x="366" y="108" width="20" height="18" rx="2" fill="#f6c453" fillOpacity="0.8" />
          <text x="350" y="138" textAnchor="middle" fill="#8fe0be" fontSize="7.5" fontFamily="monospace">62% DIVERTED</text>

          {/* Bottom Accountability Bar */}
          <rect x="44" y="162" width="332" height="22" rx="4" fill="#091628" stroke="#ffffff1a" />
          <text x="210" y="176" textAnchor="middle" fill="#cbd5e1" fontSize="7.5" fontFamily="monospace">SOURCE → TRANSFER → RECOVERY · DAILY ACCOUNTABILITY</text>
        </svg>
      )}

      {num === "05" && (
        <svg viewBox="0 0 420 200" className="h-full w-full" fill="none">
          {/* Top Pipeline */}
          <rect x="20" y="26" width="84" height="44" rx="6" fill="#0d2038" stroke="#2F63FF" strokeWidth="1.4" />
          <text x="62" y="45" textAnchor="middle" fill="#93c5fd" fontSize="7.5" fontFamily="monospace" fontWeight="700">ACTIVITY DATA</text>
          <text x="62" y="59" textAnchor="middle" fill="#eaf1fa" fontSize="8" fontFamily="monospace">15.3k tCO₂e</text>

          <path d="M104 48 H122" stroke="#8aa8ff" strokeWidth="1.5" />

          <rect x="122" y="26" width="84" height="44" rx="6" fill="#0d2038" stroke="#15966A" strokeWidth="1.4" />
          <text x="164" y="45" textAnchor="middle" fill="#86efac" fontSize="7.5" fontFamily="monospace" fontWeight="700">AVOIDED CO₂e</text>
          <text x="164" y="59" textAnchor="middle" fill="#eaf1fa" fontSize="8" fontFamily="monospace">-4.2k tCO₂e</text>

          <path d="M206 48 H224" stroke="#8aa8ff" strokeWidth="1.5" />

          <rect x="224" y="26" width="84" height="44" rx="6" fill="#0d2038" stroke="#f6c453" strokeWidth="1.4" />
          <text x="266" y="45" textAnchor="middle" fill="#fde68a" fontSize="7.5" fontFamily="monospace" fontWeight="700">MRV AUDIT</text>
          <text x="266" y="59" textAnchor="middle" fill="#eaf1fa" fontSize="8" fontFamily="monospace">ISO / GHG</text>

          <path d="M308 48 H326" stroke="#8aa8ff" strokeWidth="1.5" />

          <rect x="326" y="26" width="76" height="44" rx="6" fill="#132a4a" stroke="#38bdf8" strokeWidth="1.5" />
          <text x="364" y="45" textAnchor="middle" fill="#7dd3fc" fontSize="7.5" fontFamily="monospace" fontWeight="700">REGISTRY</text>
          <text x="364" y="59" textAnchor="middle" fill="#86efac" fontSize="8" fontFamily="monospace">ELIGIBLE</text>

          {/* KARBANTRAQ Carbon Ledger Card */}
          <rect x="20" y="88" width="382" height="90" rx="8" fill="#091628" stroke="#2F63FF" strokeWidth="1.4" />
          <text x="36" y="108" fill="#93c5fd" fontSize="8.5" fontFamily="monospace" fontWeight="700">KARBANTRAQ · CARBON &amp; IMPACT RECORD</text>
          <line x1="36" y1="116" x2="386" y2="116" stroke="#ffffff14" />

          <text x="36" y="135" fill="#cbd5e1" fontSize="7.5" fontFamily="monospace">BASELINE BOUNDARY</text>
          <rect x="160" y="127" width="220" height="8" rx="4" fill="#ffffff12" />
          <rect x="160" y="127" width="180" height="8" rx="4" fill="#2F63FF" />

          <text x="36" y="156" fill="#cbd5e1" fontSize="7.5" fontFamily="monospace">VERIFIED AVOIDANCE</text>
          <rect x="160" y="148" width="220" height="8" rx="4" fill="#ffffff12" />
          <rect x="160" y="148" width="118" height="8" rx="4" fill="#15966A" />

          <text x="210" y="171" textAnchor="middle" fill="#94a3b8" fontSize="6.8" fontFamily="monospace">INDEPENDENT VERIFICATION &amp; REGISTRY RULES APPLY</text>
        </svg>
      )}

      {num === "06" && (
        <svg viewBox="0 0 420 200" className="h-full w-full" fill="none">
          {/* Pillar 1: AI Computer Vision */}
          <rect x="20" y="24" width="116" height="114" rx="8" fill="#0d2038" stroke="#38bdf8" strokeWidth="1.4" />
          <text x="78" y="43" textAnchor="middle" fill="#7dd3fc" fontSize="8" fontFamily="monospace" fontWeight="700">AI VISION</text>
          {/* Bounding Box Detection */}
          <rect x="44" y="54" width="68" height="52" rx="4" fill="#091628" stroke="#38bdf8" strokeDasharray="3 2" />
          <path d="M52 64 V58 H58 M98 58 H104 V64 M52 96 V102 H58 M98 102 H104 V96" stroke="#f6c453" strokeWidth="1.8" />
          <rect x="64" y="68" width="28" height="24" rx="3" fill="#38bdf8" fillOpacity="0.35" stroke="#38bdf8" />
          <text x="78" y="124" textAnchor="middle" fill="#eaf1fa" fontSize="7.5" fontFamily="monospace">ID CONF: 0.97</text>

          {/* Pillar 2: Bioconversion Systems */}
          <rect x="152" y="24" width="116" height="114" rx="8" fill="#0d2038" stroke="#15966A" strokeWidth="1.4" />
          <text x="210" y="43" textAnchor="middle" fill="#86efac" fontSize="8" fontFamily="monospace" fontWeight="700">BIOCONVERSION</text>
          {/* Reactor Cycle */}
          <circle cx="210" cy="82" r="24" stroke="#15966A" strokeWidth="2" strokeDasharray="8 4" />
          <circle cx="210" cy="82" r="13" fill="#15966A" fillOpacity="0.25" stroke="#69B85A" strokeWidth="1.5" />
          <text x="210" y="85" textAnchor="middle" fill="#86efac" fontSize="7.5" fontFamily="monospace" fontWeight="700">BSF</text>
          <text x="210" y="124" textAnchor="middle" fill="#eaf1fa" fontSize="7.5" fontFamily="monospace">ORGANIC LOOP</text>

          {/* Pillar 3: Rugged Field IoT */}
          <rect x="284" y="24" width="116" height="114" rx="8" fill="#0d2038" stroke="#f6c453" strokeWidth="1.4" />
          <text x="342" y="43" textAnchor="middle" fill="#fde68a" fontSize="8" fontFamily="monospace" fontWeight="700">FIELD IOT</text>
          {/* Sensor Node & Signal Waves */}
          <rect x="322" y="66" width="40" height="32" rx="4" fill="#132a4a" stroke="#f6c453" strokeWidth="1.4" />
          <circle cx="342" cy="82" r="5" fill="#f6c453" />
          <path d="M332 58 A14 14 0 0 1 352 58" stroke="#f6c453" strokeWidth="1.4" strokeLinecap="round" />
          <path d="M326 52 A22 22 0 0 1 358 52" stroke="#f6c453" strokeOpacity="0.6" strokeWidth="1.4" strokeLinecap="round" />
          <text x="342" y="124" textAnchor="middle" fill="#eaf1fa" fontSize="7.5" fontFamily="monospace">IP67 TELEMETRY</text>

          {/* Convergence Bus */}
          <path d="M78 138 V156 H342 V138 M210 138 V164" stroke="#0E8A7D" strokeWidth="1.5" />
          <rect x="115" y="160" width="190" height="22" rx="11" fill="#091628" stroke="#0E8A7D" strokeWidth="1.4" />
          <text x="210" y="174" textAnchor="middle" fill="#8fe0be" fontSize="7.5" fontFamily="monospace" fontWeight="700">APPLIED CLIMATE TECH R&amp;D</text>
        </svg>
      )}

      <span className="sr-only">{label}</span>
    </div>
  );
}
