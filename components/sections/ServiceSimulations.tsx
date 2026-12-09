"use client";
import { useEffect, useState } from "react";
import { useT } from "../../lib/i18n";
import { IconCheck, IconCpu, IconLeaf, IconRadar, IconScale } from "../Icons";


export function MaterialRecoverySim() {
  const t = useT();
  const [selectedStream, setSelectedStream] = useState<"pet" | "metal" | "paper" | "organic">("pet");
  const [running, setRunning] = useState(true);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (!running || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setTick((v) => (v + 1) % 100), 90);
    return () => clearInterval(id);
  }, [running]);

  const streams = {
    pet: {
      label: t("Polymers & PET", "البوليمرات وPET"),
      color: "#1463d6",
      stage: t("Optical NIR + Brand ID → Air-jet diverter → Baler Chute 1", "التعرف البصري + العلامة → فوهة الفرز الهوائي → مسار المكبس 1"),
      output: t("Clean polymer bales routed to verified recyclers", "بالات بوليمر نظيفة موجّهة لمدوّرين معتمدين"),
    },
    metal: {
      label: t("Metals & Cans", "المعادن والعبوات"),
      color: "#d97706",
      stage: t("Eddy-current + inductive sensor → Chute 2", "تيار دوّامي + مستشعر حثي → المسار 2"),
      output: t("Separated ferrous & aluminum fractions", "فصل المعادن الحديدية والألمنيوم"),
    },
    paper: {
      label: t("Paper & Cardboard", "الورق والكرتون"),
      color: "#0891b2",
      stage: t("Optical classification → Pneumatic arm → Chute 3", "تصنيف بصري → ذراع هوائية → المسار 3"),
      output: t("Dry fibre recovery stream", "مسار استرداد الألياف الجافة"),
    },
    organic: {
      label: t("Organic Bio-Stream", "المسار العضوي"),
      color: "#10b981",
      stage: t("Trommel screen separation → Bioconversion / Composting", "غربال دوّار → المعالجة الحيوية / التسميد"),
      output: t("Organic valorisation & landfill methane avoidance", "تثمين عضوي وتجنب ميثان المكبات"),
    },
  } as const;

  const items = [
    { id: 0, stream: "pet" as const, offset: (tick * 2.6) % 320, color: "#1463d6", label: "PET" },
    { id: 1, stream: "metal" as const, offset: (tick * 2.6 + 80) % 320, color: "#d97706", label: "ALU" },
    { id: 2, stream: "paper" as const, offset: (tick * 2.6 + 160) % 320, color: "#0891b2", label: "OCC" },
    { id: 3, stream: "organic" as const, offset: (tick * 2.6 + 240) % 320, color: "#10b981", label: "BIO" },
  ];

  const active = streams[selectedStream];

  return (
    <div className="surface-card p-6 sm:p-8" dir="ltr">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div className="flex items-start gap-3">
          <span className="mt-0.5 rounded-xl bg-emerald-50 p-2 text-emerald-700">
            <IconLeaf className="h-4 w-4" />
          </span>
          <div>
            <span className="text-xs font-semibold text-emerald-700">Sustainability &amp; Circularity</span>
            <h3 className="mt-0.5 text-lg font-bold tracking-tight text-slate-900">
              {t("Material recovery facility sorting line", "خط فرز مرفق استرداد المواد")}
            </h3>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setRunning((r) => !r)}
          className="rounded-full border border-slate-200 bg-slate-50 px-4 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-900 hover:text-white"
        >
          {running ? "Pause line" : "Resume line"}
        </button>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1.3fr_0.7fr]">
        <div className="overflow-hidden rounded-2xl bg-[#0b1322] p-4 text-paper shadow-inner">
          <svg viewBox="0 0 540 210" className="w-full" aria-label="Material recovery sorting line">
            <polygon points="16,42 74,42 64,92 26,92" fill="#1e293b" stroke="#64748b" strokeWidth="1.5" />
            <text x="45" y="34" textAnchor="middle" fill="#94a3b8" fontSize="8.5" fontWeight="700">
              INTAKE
            </text>

            <rect x="62" y="92" width="320" height="18" rx="4" fill="#132238" stroke="#475569" strokeWidth="1.2" />
            <text x="140" y="124" fill="#94a3b8" fontSize="8">
              PRIMARY CONVEYOR BELT
            </text>

            <rect x="155" y="42" width="64" height="22" rx="5" fill="#07111e" stroke="#22d3ee" strokeWidth="1.5" />
            <text x="187" y="56" textAnchor="middle" fill="#22d3ee" fontSize="8" fontWeight="700">
              AI SCANNER
            </text>
            <polygon points="166,64 208,64 198,92 176,92" fill="#22d3ee" fillOpacity="0.16" />

            {items.map((it) => {
              const x = 68 + it.offset;
              const isSelected = it.stream === selectedStream;
              return (
                <g key={it.id} onClick={() => setSelectedStream(it.stream)} className="cursor-pointer">
                  <rect
                    x={x}
                    y={76}
                    width="18"
                    height="14"
                    rx="3"
                    fill={it.color}
                    stroke={isSelected ? "#ffffff" : "none"}
                    strokeWidth="1.5"
                  />
                  <text x={x + 9} y={86} textAnchor="middle" fill="#ffffff" fontSize="6.5" fontWeight="700">
                    {it.label}
                  </text>
                </g>
              );
            })}

            {[
              { key: "pet" as const, y: 26, lbl: "PET / POLYMERS", col: "#1463d6" },
              { key: "metal" as const, y: 68, lbl: "METALS", col: "#d97706" },
              { key: "paper" as const, y: 110, lbl: "PAPER / OCC", col: "#0891b2" },
              { key: "organic" as const, y: 152, lbl: "ORGANICS", col: "#10b981" },
            ].map((ch) => {
              const on = selectedStream === ch.key;
              return (
                <g key={ch.key} onClick={() => setSelectedStream(ch.key)} className="cursor-pointer">
                  <path d={`M382 101 L426 ${ch.y + 15}`} stroke={ch.col} strokeWidth={on ? "2.5" : "1.2"} strokeOpacity={on ? 1 : 0.45} />
                  <rect
                    x="426"
                    y={ch.y}
                    width="102"
                    height="30"
                    rx="6"
                    fill={on ? ch.col : "#0f1926"}
                    stroke={ch.col}
                    strokeWidth="1.5"
                  />
                  <text x="477" y={ch.y + 18} textAnchor="middle" fill="#ffffff" fontSize="8" fontWeight="700">
                    {ch.lbl}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        <div className="flex flex-col justify-between gap-3">
          <div className="grid grid-cols-2 gap-2">
            {(Object.keys(streams) as Array<keyof typeof streams>).map((k) => {
              const s = streams[k];
              const on = k === selectedStream;
              return (
                <button
                  key={k}
                  type="button"
                  onClick={() => setSelectedStream(k)}
                  className={`rounded-xl border p-3 text-left text-xs font-semibold transition-all ${
                    on ? "border-slate-900 bg-slate-900 text-white shadow-sm" : "border-slate-200 bg-slate-50/70 text-slate-700 hover:border-slate-300"
                  }`}
                >
                  <span className="inline-block h-2 w-2 rounded-full me-1.5" style={{ backgroundColor: s.color }} />
                  {s.label}
                </button>
              );
            })}
          </div>
          <div className="rounded-xl border border-slate-200/80 bg-slate-50 p-4 text-xs">
            <p className="text-[11px] font-semibold" style={{ color: active.color }}>
              Active recovery pathway
            </p>
            <p className="mt-1.5 font-semibold text-slate-900">{active.stage}</p>
            <p className="mt-2 text-slate-600">{active.output}</p>
          </div>
        </div>
      </div>
    </div>
  );
}


export function RoboticArmSim() {
  const t = useT();
  const [joint, setJoint] = useState<"base" | "shoulder" | "elbow" | "gripper">("elbow");
  const [anglePhase, setAnglePhase] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setAnglePhase((p) => (p + 1) % 360), 40);
    return () => clearInterval(id);
  }, []);

  const rad = (anglePhase * Math.PI) / 180;
  const shoulderRot = -25 + Math.sin(rad) * 14;
  const elbowRot = 42 + Math.cos(rad) * 18;

  const joints = {
    base: {
      title: t("Base Rotation Axis (J1)", "محور الدوران القاعدي (J1)"),
      direction: t("±160° horizontal sweep", "دوران أفقي ±160°"),
      fn: t("Aligns the arm between the moving sorting conveyor and parallel recovery chutes.", "يوجه الذراع بين سير الفرز ومسارات الاسترداد المتوازية."),
      task: t("Indexing toward Polymer Chute B", "التوجيه نحو مسار البوليمر B"),
    },
    shoulder: {
      title: t("Shoulder Actuator (J2)", "محرك الكتف (J2)"),
      direction: t("Vertical reach elevation", "رفع وخفض المدى الرأسي"),
      fn: t("Drives high-torque boom extension across the conveyor belt width.", "يقود امتداد الذراع عبر عرض سير النفايات."),
      task: t("Tracking target object velocity", "تتبع سرعة العنصر المستهدف"),
    },
    elbow: {
      title: t("Elbow Linkage (J3)", "مفصل المرفق (J3)"),
      direction: t("Rapid intercept articulation", "تحرك سريع للاعتراض"),
      fn: t("Adjusts wrist height precisely for different object thicknesses without collision.", "يضبط ارتفاع المعصم بدقة لأحجام العبوات المختلفة."),
      task: t("Descending to pick height (Z-axis)", "النزول لارتفاع الالتقاط"),
    },
    gripper: {
      title: t("Vision-Guided Gripper (J4)", "المقبض الموجه بالرؤية (J4)"),
      direction: t("Pneumatic open / close actuation", "فتح وإغلاق هوائي"),
      fn: t("Secures rigid plastics, cartons or cans and releases over the assigned stream.", "يمسك بالعبوات والكرتون والمعادن ويحررها فوق المسار المخصص."),
      task: t("Executing pick-and-release cycle", "تنفيذ دورة الالتقاط والإفلات"),
    },
  } as const;

  const info = joints[joint];

  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0b1322] p-6 text-paper shadow-xl sm:p-8" dir="ltr">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <span className="text-xs font-semibold text-amber-400">Robotics &amp; Automation</span>
          <h3 className="mt-0.5 text-lg font-bold tracking-tight text-white">
            {t("Hover joints to inspect kinematics & active task", "مرّر فوق المفاصل لاستعراض الحركة والمهمة")}
          </h3>
        </div>
        <span className="rounded-full bg-amber-500/15 px-3 py-1 text-[11px] font-semibold text-amber-300">
          4-Axis Motion Control
        </span>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
        <div className="rounded-2xl border border-white/10 bg-[#060b14] p-4">
          <svg viewBox="0 0 420 230" className="w-full" aria-label="Interactive robotic arm">
            <rect x="20" y="190" width="380" height="16" rx="4" fill="#132238" stroke="#475569" strokeWidth="1.2" />

            <g onMouseEnter={() => setJoint("base")} onClick={() => setJoint("base")} className="cursor-pointer">
              <rect
                x="80"
                y="148"
                width="60"
                height="42"
                rx="6"
                fill={joint === "base" ? "#d97706" : "#1e293b"}
                stroke="#f59e0b"
                strokeWidth="1.5"
              />
              <path d="M72 170 A38 12 0 0 1 148 170" fill="none" stroke="#22d3ee" strokeWidth="1.5" />
            </g>

            <g transform={`translate(110, 148) rotate(${shoulderRot})`}>
              <line x1="0" y1="0" x2="0" y2="-88" stroke="#f59e0b" strokeWidth="12" strokeLinecap="round" />
              <circle
                cx="0"
                cy="0"
                r="13"
                fill={joint === "shoulder" ? "#22d3ee" : "#07111e"}
                stroke="#f59e0b"
                strokeWidth="2.5"
                className="cursor-pointer"
                onMouseEnter={() => setJoint("shoulder")}
                onClick={() => setJoint("shoulder")}
              />

              <g transform={`translate(0, -88) rotate(${elbowRot})`}>
                <line x1="0" y1="0" x2="96" y2="0" stroke="#94a3b8" strokeWidth="9" strokeLinecap="round" />
                <circle
                  cx="0"
                  cy="0"
                  r="11"
                  fill={joint === "elbow" ? "#22d3ee" : "#07111e"}
                  stroke="#f59e0b"
                  strokeWidth="2.5"
                  className="cursor-pointer"
                  onMouseEnter={() => setJoint("elbow")}
                  onClick={() => setJoint("elbow")}
                />

                <g
                  transform="translate(96, 0)"
                  className="cursor-pointer"
                  onMouseEnter={() => setJoint("gripper")}
                  onClick={() => setJoint("gripper")}
                >
                  <circle
                    cx="0"
                    cy="0"
                    r="9"
                    fill={joint === "gripper" ? "#10b981" : "#07111e"}
                    stroke="#10b981"
                    strokeWidth="2"
                  />
                  <path d="M8 -8 L24 -12 M8 8 L24 12" stroke="#10b981" strokeWidth="3" strokeLinecap="round" />
                </g>
              </g>
            </g>

            <rect x="290" y="160" width="76" height="30" rx="6" fill="#10b981" fillOpacity="0.18" stroke="#10b981" strokeWidth="1.5" />
            <text x="328" y="179" textAnchor="middle" fill="#6ee7b7" fontSize="8" fontWeight="700">
              RECOVERY BIN
            </text>
          </svg>
        </div>

        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-2">
            {(["base", "shoulder", "elbow", "gripper"] as const).map((k, idx) => (
              <button
                key={k}
                type="button"
                onMouseEnter={() => setJoint(k)}
                onClick={() => setJoint(k)}
                className={`rounded-xl border px-3 py-2.5 text-left text-xs font-semibold transition-all ${
                  joint === k
                    ? "border-amber-400 bg-amber-500 text-slate-950 shadow-sm"
                    : "border-white/10 bg-white/[0.04] text-paper/80 hover:border-white/25"
                }`}
              >
                J{idx + 1} · {k.charAt(0).toUpperCase() + k.slice(1)}
              </button>
            ))}
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 text-xs">
            <p className="font-semibold text-cyan">{info.direction}</p>
            <h4 className="mt-1 text-base font-bold text-white">{info.title}</h4>
            <p className="mt-2 leading-relaxed text-paper/80">{info.fn}</p>
            <p className="mt-3 flex items-center gap-1.5 border-t border-white/10 pt-3 font-medium text-emerald-300">
              <IconCheck className="h-3.5 w-3.5" />
              {info.task}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}


export function VisionDetectionSim() {
  const t = useT();
  const [selectedBox, setSelectedBox] = useState(0);
  const [mode, setMode] = useState<"polymer" | "brand">("polymer");

  const detections = [
    {
      id: 0,
      x: 34,
      y: 42,
      w: 96,
      h: 112,
      label: mode === "polymer" ? "PET_BOTTLE_CLEAR" : "BEVERAGE_BRAND_A",
      conf: "98.4%",
      cls: "Recyclable Polymer (PET #1)",
      status: "Routed → Chute 01",
      color: "#10b981",
    },
    {
      id: 1,
      x: 158,
      y: 66,
      w: 108,
      h: 92,
      label: mode === "polymer" ? "HDPE_CONTAINER" : "HPC_PACKAGING_B",
      conf: "96.1%",
      cls: "Rigid High-Density Polyethylene",
      status: "Routed → Chute 02",
      color: "#3b82f6",
    },
    {
      id: 2,
      x: 292,
      y: 34,
      w: 84,
      h: 120,
      label: mode === "polymer" ? "ALUMINUM_CAN" : "CAN_PACK_C",
      conf: "99.0%",
      cls: "Non-Ferrous Metal",
      status: "Routed → Eddy Current",
      color: "#f59e0b",
    },
  ];

  const active = detections[selectedBox];

  return (
    <div className="surface-card p-6 sm:p-8" dir="ltr">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div className="flex items-start gap-3">
          <span className="mt-0.5 rounded-xl bg-blue-50 p-2 text-blue-600">
            <IconRadar className="h-4 w-4" />
          </span>
          <div>
            <span className="text-xs font-semibold text-blue-600">
              AI &amp; Computer Vision · Simulated Inference Feed
            </span>
            <h3 className="mt-0.5 text-lg font-bold tracking-tight text-slate-900">
              {t("Real-time material & brand classification", "تصنيف المواد والعلامات التجارية بالرؤية الحاسوبية")}
            </h3>
          </div>
        </div>
        <div className="inline-flex rounded-full border border-slate-200 bg-slate-100/80 p-1">
          {(
            [
              ["polymer", "Material Class"],
              ["brand", "EPR Brand Mode"],
            ] as const
          ).map(([m, lbl]) => (
            <button
              key={m}
              type="button"
              onClick={() => setMode(m)}
              className={`rounded-full px-3.5 py-1 text-xs font-semibold transition-all ${
                mode === m ? "bg-white text-slate-900 shadow-xs" : "text-slate-600 hover:text-slate-900"
              }`}
            >
              {lbl}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1.25fr_0.75fr]">
        <div className="relative overflow-hidden rounded-2xl bg-[#07111e] p-4">
          <div className="relative z-10 mb-2 flex items-center justify-between font-mono text-[10.5px] text-cyan-300">
            <span>CAM-01 · CONVEYOR OVERHEAD</span>
            <span>SORTIVA INFERENCE DEMO</span>
          </div>
          <div className="relative overflow-hidden rounded-xl border border-white/10">
            {}
            {}
            <img
              src="https://mpro9.com/assets/images/Projects/sortiva-ai-training-dataset.jpg"
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-20"
            />
            <svg viewBox="0 0 410 190" className="relative z-10 w-full bg-[#091322]/75">
              <line x1="0" y1="30" x2="410" y2="30" stroke="#22d3ee" strokeOpacity="0.5" strokeWidth="1.5" className="scan" />
              {detections.map((d) => {
                const on = d.id === selectedBox;
                return (
                  <g
                    key={d.id}
                    className="cursor-pointer"
                    onMouseEnter={() => setSelectedBox(d.id)}
                    onClick={() => setSelectedBox(d.id)}
                  >
                    <rect
                      x={d.x}
                      y={d.y}
                      width={d.w}
                      height={d.h}
                      rx="4"
                      fill={d.color}
                      fillOpacity={on ? 0.2 : 0.06}
                      stroke={d.color}
                      strokeWidth={on ? 2.5 : 1.5}
                    />
                    <rect x={d.x} y={d.y - 17} width={d.w} height="17" rx="3" fill={d.color} />
                    <text x={d.x + 5} y={d.y - 5.5} fill="#ffffff" fontSize="7.2" fontWeight="700">
                      {d.label} · {d.conf}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-slate-50/70 p-5 text-xs">
          <div>
            <span
              className="inline-flex rounded-full px-2.5 py-0.5 text-[10.5px] font-semibold text-white"
              style={{ backgroundColor: active.color }}
            >
              Detected Object #{active.id + 1}
            </span>
            <h4 className="mt-3 font-mono text-base font-bold text-slate-900">{active.label}</h4>
            <dl className="mt-4 space-y-2.5 border-t border-slate-200 pt-3">
              <div className="flex justify-between">
                <dt className="text-slate-500">Confidence (Simulated)</dt>
                <dd className="font-mono font-bold text-emerald-700">{active.conf}</dd>
              </div>
              <div>
                <dt className="text-slate-500">Classification</dt>
                <dd className="mt-0.5 font-semibold text-slate-900">{active.cls}</dd>
              </div>
              <div>
                <dt className="text-slate-500">Processing Status</dt>
                <dd className="mt-0.5 font-semibold text-blue-700">{active.status}</dd>
              </div>
            </dl>
          </div>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {detections.map((d) => (
              <button
                key={d.id}
                type="button"
                onClick={() => setSelectedBox(d.id)}
                className={`rounded-full border px-3 py-1 text-[11px] font-semibold ${
                  d.id === selectedBox ? "border-slate-900 bg-slate-900 text-white" : "border-slate-200 bg-white text-slate-700"
                }`}
              >
                Object #{d.id + 1}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}


export function IotTelemetrySim() {
  const t = useT();
  const [device, setDevice] = useState(0);

  const nodes = [
    {
      id: "WB-GATE-01",
      name: "Connected Weighbridge Controller",
      protocol: "RS-232 → MQTT/TLS",
      metricLabel: "Last Intake Payload",
      metricVal: "Verified Weight Packet",
      status: "Online",
      desc: t(
        "Captures truck gross/tare weights directly at recovery facility gates and posts signed manifests to WASTRAQ.",
        "يسجل أوزان الشاحنات عند بوابات المرافق ويرسلها موثقة مباشرة إلى منصة WASTRAQ."
      ),
    },
    {
      id: "BSF-NODE-04",
      name: "VivaTraq Organic Bioconversion Node",
      protocol: "ESP32 + Environmental Array",
      metricLabel: "Chamber Telemetry",
      metricVal: "Temp / Humidity Regulated",
      status: "Streaming",
      desc: t(
        "Monitors ambient temperature, moisture and airflow inside controlled Black Soldier Fly rearing units.",
        "يراقب الحرارة والرطوبة وتدفق الهواء داخل وحدات المعالجة الحيوية الخاضعة للتحكم."
      ),
    },
    {
      id: "BAGFLOW-07",
      name: "BagFlow Unattended Dispenser",
      protocol: "Cellular IoT + Digital Pay",
      metricLabel: "Unit Status",
      metricVal: "Stock & Payment Synced",
      status: "Active",
      desc: t(
        "Reports inventory counts, dispenser motor diagnostics and cashless transaction confirmations in real time.",
        "يرسل حالة المخزون وتشخيص المحرك وتأكيدات الدفع الرقمي لحظياً."
      ),
    },
    {
      id: "WATRAQ-02",
      name: "Watraq Flow & Conservation Sensor",
      protocol: "LoRaWAN / Pulse Meter",
      metricLabel: "Flow Telemetry",
      metricVal: "Usage & Leak Alerts",
      status: "Monitoring",
      desc: t(
        "Tracks facility water consumption patterns and supports conservation records across sites.",
        "يتابع أنماط استهلاك المياه ويدعم سجلات الترشيد عبر المواقع."
      ),
    },
  ];

  const current = nodes[device];

  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0b1322] p-6 text-paper shadow-xl sm:p-8" dir="ltr">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div className="flex items-start gap-3">
          <span className="mt-0.5 rounded-xl bg-cyan-500/15 p-2 text-cyan-300">
            <IconScale className="h-4 w-4" />
          </span>
          <div>
            <span className="text-xs font-semibold text-cyan-300">IoT &amp; Connected Infrastructure</span>
            <h3 className="mt-0.5 text-lg font-bold tracking-tight text-white">
              {t("Edge devices streaming directly into operational dashboards", "أجهزة طرفية تبث مباشرة إلى لوحات التشغيل")}
            </h3>
          </div>
        </div>
        <span className="rounded-full bg-white/10 px-3 py-1 text-[11px] font-medium text-paper/75">
          Illustrative Telemetry Console
        </span>
      </div>

      <div className="mt-6 grid gap-5 lg:grid-cols-[1fr_1fr]">
        <div className="grid gap-3 sm:grid-cols-2">
          {nodes.map((n, idx) => {
            const on = idx === device;
            return (
              <button
                key={n.id}
                type="button"
                onMouseEnter={() => setDevice(idx)}
                onClick={() => setDevice(idx)}
                className={`rounded-xl border p-4 text-left transition-all ${
                  on
                    ? "border-cyan-400/50 bg-white/[0.08] shadow-md"
                    : "border-white/10 bg-white/[0.02] hover:border-white/25"
                }`}
              >
                <div className="flex items-center justify-between text-[11px]">
                  <span className="font-mono font-semibold text-cyan-300">{n.id}</span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-semibold text-emerald-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    {n.status}
                  </span>
                </div>
                <p className="mt-2 text-sm font-semibold text-white">{n.name}</p>
                <p className="mt-1 font-mono text-[10.5px] text-paper/55">{n.protocol}</p>
              </button>
            );
          })}
        </div>

        <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.04] p-5">
          <div>
            <div className="flex items-center justify-between border-b border-white/10 pb-3 text-xs">
              <span className="font-mono font-bold text-cyan-300">{current.id}</span>
              <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[10.5px] font-semibold text-emerald-300">
                {current.status}
              </span>
            </div>
            <h4 className="mt-4 text-base font-bold text-white">{current.name}</h4>
            <p className="mt-2 text-xs leading-relaxed text-paper/80">{current.desc}</p>
            <div className="mt-4 grid grid-cols-2 gap-3 border-t border-white/10 pt-4 text-xs">
              <div>
                <span className="block text-[10.5px] text-paper/50">Transport Layer</span>
                <span className="font-mono text-paper">{current.protocol}</span>
              </div>
              <div>
                <span className="block text-[10.5px] text-paper/50">{current.metricLabel}</span>
                <span className="font-medium text-emerald-300">{current.metricVal}</span>
              </div>
            </div>
          </div>
          <div className="mt-5 flex items-center gap-2 border-t border-white/10 pt-3 text-xs text-paper/65">
            <IconCpu className="h-3.5 w-3.5 text-emerald-400" />
            <span>Gateway connected · Packet integrity verified</span>
          </div>
        </div>
      </div>
    </div>
  );
}
