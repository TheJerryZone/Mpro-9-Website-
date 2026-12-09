"use client";
import { useEffect, useState } from "react";
import { useT } from "../../lib/i18n";
import { IconCheck, IconCpu, IconTerminal } from "../Icons";
import { H } from "../ui";

type WorkflowKey = "ai" | "robotics" | "iot" | "software" | "circular";

interface WorkflowSpec {
  id: WorkflowKey;
  num: string;
  title: string;
  summary: string;
  envLabel: string;
  codeLines: string[];
  apiCheck: { req: string; res: string };
  stages: { label: string; log: string }[];
}

export default function EngineeringWorkflow({
  compact = false,
  tone = "dark",
  embedded = false,
}: {
  compact?: boolean;
  tone?: "dark" | "light";
  embedded?: boolean;
}) {
  const t = useT();
  const [selected, setSelected] = useState<WorkflowKey>("ai");
  const [hovering, setHovering] = useState(false);
  const [stageIdx, setStageIdx] = useState(2);
  const [typedCount, setTypedCount] = useState(4);

  const specs: WorkflowSpec[] = [
    {
      id: "ai",
      num: "01",
      title: t("AI & Computer Vision", "الذكاء الاصطناعي والرؤية الحاسوبية"),
      summary: t(
        "Real-time polymer, packaging and material recognition models built for recovery lines and audits.",
        "نماذج تعرف لحظي على البوليمرات والعبوات والمواد لخطوط الاسترداد والتدقيق."
      ),
      envLabel: "vision_pipeline.py",
      codeLines: [
        "frame = camera_stream.read(line='MRF-Conveyor-A')",
        "detections = sortiva_model.infer(frame, classes=['PET','HDPE','ALU'])",
        "brand_tag = epr_classifier.match(detections.crop())",
        "dispatch_gate.send(target_chute=detections.route, conf=detections.score)",
      ],
      apiCheck: {
        req: "POST /v1/vision/classify  { stream: 'belt-01', frame_ms: 14 }",
        res: "200 OK · { class: 'PET_CLEAR', confidence: 0.98, chute: 'B2' }",
      },
      stages: [
        { label: "Discover", log: t("Sample mixed waste frames & polymer labels", "جمع عينات الصور وتصنيف البوليمرات") },
        { label: "Design", log: t("Define detection classes & inference latency budget", "تحديد فئات الكشف وزمن الاستجابة") },
        { label: "Develop", log: t("Train Sortiva vision model on material dataset", "تدريب نموذج الرؤية على بيانات المواد") },
        { label: "Integrate", log: t("Bind camera stream to PLC conveyor triggers", "ربط بث الكاميرا بوحدات التحكم") },
        { label: "Test", log: t("Validate accuracy across lighting & belt speeds", "اختبار الدقة تحت سرعات السير المختلفة") },
        { label: "Deploy", log: t("Live inference active · telemetry synced", "التشغيل الحي مفعّل ومزامن") },
      ],
    },
    {
      id: "robotics",
      num: "02",
      title: t("Robotics & Industrial Automation", "الروبوتات والأتمتة الصناعية"),
      summary: t(
        "Kinematics, gripper actuation and motion control engineered for automated dry-waste sorting.",
        "حركية الروبوت والمقابض والتحكم الدقيق لفرز النفايات الجافة آلياً."
      ),
      envLabel: "arm_kinematics.ts",
      codeLines: [
        "const target = conveyorTracker.predictIntercept(item.id, dtMs);",
        "const joints = inverseKinematics.solve(target.xyz, armConstraints);",
        "await motionBus.moveTo(joints, { accelLimit: 2.4 });",
        "await gripper.actuate('PICK_AND_DIVERT', target.recoveryBin);",
      ],
      apiCheck: {
        req: "CMD /robot/arm-02/pick  { x: 1.42, y: 0.34, bin: 'CHUTE_PET' }",
        res: "ACK · { cycle_time_ms: 410, state: 'DIVERTED', torque_ok: true }",
      },
      stages: [
        { label: "Discover", log: t("Measure payload weights & belt velocity", "قياس الأوزان وسرعة السير") },
        { label: "Design", log: t("Model joint reach envelope & gripper geometry", "نمذجة مدى المفاصل وتصميم المقبض") },
        { label: "Develop", log: t("Program motion trajectory & intercept timing", "برمجة مسارات الحركة وتوقيت الالتقاط") },
        { label: "Integrate", log: t("Synchronise vision coordinates with actuators", "مزامنة إحداثيات الرؤية مع المحركات") },
        { label: "Test", log: t("Run continuous pick-and-divert endurance checks", "اختبارات التحمل للالتقاط المستمر") },
        { label: "Deploy", log: t("Cell commissioned · safety interlocks verified", "تشغيل الخلية والتحقق من الأمان") },
      ],
    },
    {
      id: "iot",
      num: "03",
      title: t("Embedded Systems & IoT", "الأنظمة المدمجة وإنترنت الأشياء"),
      summary: t(
        "Connected sensors, weighbridge interfaces and resilient field telemetry across facilities and fleets.",
        "مستشعرات متصلة وواجهات موازين أرضية وقياس ميداني موثوق عبر المرافق والأساطيل."
      ),
      envLabel: "telemetry_node.cpp",
      codeLines: [
        "float weightKg = loadCellBridge.readCalibratedKg();",
        "EnvSample env = bsfSensorArray.readTempHumidity();",
        "TelemetryPacket pkt = { facilityId, weightKg, env.tempC, gpsFix };",
        "mqttGateway.publishSecure(\"mpro9/site/telemetry\", pkt);",
      ],
      apiCheck: {
        req: "MQTT PUB mpro9/weighbridge/gate-1  { gross_kg: 4820, tare_kg: 1900 }",
        res: "STORED · { net_kg: 2920, custody_hash: 'verified', synced: true }",
      },
      stages: [
        { label: "Discover", log: t("Audit site power, sensors & connectivity", "فحص الطاقة والمستشعرات والاتصال بالموقع") },
        { label: "Design", log: t("Architect PCB & resilient edge firmware", "تصميم اللوحة الإلكترونية والبرمجيات الثابتة") },
        { label: "Develop", log: t("Implement calibration & offline buffering", "تنفيذ المعايرة والتخزين المؤقت") },
        { label: "Integrate", log: t("Connect weighbridge serial feed to cloud API", "ربط الميزان الأرضي بواجهة السحابة") },
        { label: "Test", log: t("Verify signal integrity & enclosure sealing", "اختبار استقرار الإشارة والغلاف الواقي") },
        { label: "Deploy", log: t("Nodes streaming · health heartbeats green", "العقد تبث البيانات بحالة مستقرة") },
      ],
    },
    {
      id: "software",
      num: "04",
      title: t("Software & Digital Platforms", "البرمجيات والمنصات الرقمية"),
      summary: t(
        "Enterprise web portals, operational dashboards, route engines and auditable reporting pipelines.",
        "بوابات مؤسسية ولوحات تشغيلية ومحركات مسارات ومسارات تقارير قابلة للتدقيق."
      ),
      envLabel: "custody_ledger.ts",
      codeLines: [
        "const trip = await fleetService.verifyGeofencePickup(vehicleId, zone);",
        "const batch = await weighbridge.attachReceipt(trip.id, netTonnes);",
        "await recyclerRegistry.confirmEndUse(batch.id, recyclerLicence);",
        "return esgReportEngine.compilePeriodSummary(orgId, quarter);",
      ],
      apiCheck: {
        req: "GET /api/v2/custody/batches?status=verified&epr=true",
        res: "200 OK · { verified_batches: 14, custody_chain: 'complete' }",
      },
      stages: [
        { label: "Discover", log: t("Map stakeholder workflows & compliance rules", "تخطيط تدفقات العمل ومتطلبات الامتثال") },
        { label: "Design", log: t("Define relational schema & role permissions", "تصميم قاعدة البيانات والصلاحيات") },
        { label: "Develop", log: t("Build APIs, dashboards & geospatial views", "بناء الواجهات البرمجية ولوحات العرض") },
        { label: "Integrate", log: t("Connect fleet GPS, weighbridges & exports", "ربط تتبع الأسطول والموازين والتقارير") },
        { label: "Test", log: t("Run end-to-end QA, security & load checks", "إجراء اختبارات الجودة والأمان والأداء") },
        { label: "Deploy", log: t("Production release live with audit logging", "الإطلاق الفعلي مع سجل التدقيق") },
      ],
    },
    {
      id: "circular",
      num: "05",
      title: t("Environmental & Carbon Systems", "الأنظمة البيئية والكربونية"),
      summary: t(
        "Structured emissions accounting, diversion indicators and evidence-based reporting workflows.",
        "محاسبة منظمة للانبعاثات ومؤشرات التحويل وتقارير قائمة على الأدلة."
      ),
      envLabel: "emissions_calc.ts",
      codeLines: [
        "const activity = await ledger.getVerifiedActivity(scope, period);",
        "const factor = methodologyRegistry.resolveFactor(activity.material);",
        "const tCO2e = activity.quantity * factor.value;",
        "return auditTrail.recordCalculation({ activity, factor, tCO2e });",
      ],
      apiCheck: {
        req: "POST /v1/carbon/evaluate  { scope: 'Scope_3_Waste', methodology: 'GHG' }",
        res: "200 OK · { factors_linked: true, audit_trail: 'ready' }",
      },
      stages: [
        { label: "Discover", log: t("Identify Scope 1–3 & waste activity boundaries", "تحديد حدود النطاقات 1–3 والأنشطة") },
        { label: "Design", log: t("Structure emission factor & MRV data model", "هيكلة معاملات الانبعاث ونموذج الرصد") },
        { label: "Develop", log: t("Build scenario & verification calculation engine", "بناء محرك الحساب والتحقق") },
        { label: "Integrate", log: t("Ingest operational facility & energy logs", "استيراد سجلات المرافق والطاقة") },
        { label: "Test", log: t("Cross-check factor traceability & disclosures", "مراجعة تتبع المعاملات والإفصاحات") },
        { label: "Deploy", log: t("Reporting pipeline operational for review", "مسار التقارير جاهز للمراجعة") },
      ],
    },
  ];

  const active = specs.find((s) => s.id === selected) ?? specs[0];

  useEffect(() => {
    if (!hovering || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => {
      setStageIdx((s) => (s + 1) % active.stages.length);
      setTypedCount((c) => (c >= active.codeLines.length ? 1 : c + 1));
    }, 1050);
    return () => clearInterval(id);
  }, [hovering, active.stages.length, active.codeLines.length]);

  const selectWorkflow = (id: WorkflowKey) => {
    setSelected(id);
    setStageIdx(0);
    setTypedCount(1);
    setHovering(true);
  };

  const isDark = tone === "dark";

  const content = (
    <>
      <div className="grid gap-4 lg:grid-cols-[1.2fr_1fr] lg:items-end">
        <div>
          <span className={`inline-flex items-center gap-1.5 text-xs font-semibold ${isDark ? "text-emerald-300" : "text-mproblue"}`}>
            <IconCpu className="h-3.5 w-3.5" />
            {t("Core Engineering Capabilities", "القدرات الهندسية الأساسية")}
          </span>
          <H className={`h2 mt-2 ${compact ? "!text-[clamp(1.45rem,2.7vw,2.35rem)]" : ""}`}>
            {t("Hover a discipline to run its live workflow.", "مرّر المؤشر فوق أي تخصص لتشغيل مسار العمل الحي.")}
          </H>
        </div>
        <p className={`text-sm leading-relaxed md:text-base ${isDark ? "text-paper/75" : "text-ink/70"}`}>
          {t(
            "Every deployment unites software, AI models, hardware and site telemetry through a six-stage engineering sequence.",
            "يجمع كل نظام بين البرمجيات ونماذج الذكاء الاصطناعي والعتاد والقياس الميداني عبر ست مراحل هندسية متسلسلة."
          )}
        </p>
      </div>

      <div
        className={`${compact ? "mt-5 gap-4" : "mt-8 gap-6"} grid ${compact ? "lg:grid-cols-[0.85fr_1.15fr]" : "lg:grid-cols-[0.9fr_1.3fr]"}`}
        onMouseEnter={() => setHovering(true)}
        onMouseLeave={() => setHovering(false)}
      >
        {}
        <div className="space-y-2.5" role="tablist" aria-label={t("Engineering workflows", "مسارات العمل الهندسية")}>
          {specs.map((sp) => {
            const on = sp.id === selected;
            return (
              <button
                key={sp.id}
                type="button"
                role="tab"
                aria-selected={on}
                onMouseEnter={() => selectWorkflow(sp.id)}
                onFocus={() => selectWorkflow(sp.id)}
                onClick={() => selectWorkflow(sp.id)}
                className={`w-full rounded-xl border p-4 text-start transition-all duration-200 ${
                  on
                    ? isDark
                      ? "border-emerald-400/40 bg-ink text-paper shadow-lg"
                      : "border-ink/15 bg-ink text-paper shadow-md"
                    : isDark
                    ? "border-white/10 bg-white/[0.03] text-paper/75 hover:border-white/25 hover:text-paper"
                    : "border-black/8 bg-white text-ink/80 shadow-[0_1px_2px_rgba(15,23,42,0.03)] hover:border-black/20 hover:text-ink"
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <span className={`text-xs font-semibold tabular-nums ${on ? "text-accent" : "opacity-55"}`}>
                    {sp.num}
                  </span>
                  <span
                    className={`rounded-full px-2 py-0.5 font-mono text-[11px] ${
                      on ? "bg-white/10 text-emerald-300" : "bg-black/5 text-ink/60"
                    }`}
                    dir="ltr"
                  >
                    {sp.envLabel}
                  </span>
                </div>
                <h3 className="mt-1.5 text-base font-semibold tracking-tight">{sp.title}</h3>
                <p className={`mt-1 text-xs leading-relaxed ${on ? "text-paper/75" : "opacity-70"}`}>
                  {sp.summary}
                </p>
              </button>
            );
          })}
        </div>

        {}
        <div
          className="flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#0b1322] text-paper shadow-2xl"
          dir="ltr"
        >
          {}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] bg-white/[0.03] px-5 py-3.5">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
              </div>
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-paper/80">
                <IconTerminal className="h-3.5 w-3.5 text-cyan" />
                {active.envLabel}
              </span>
            </div>
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                hovering ? "bg-emerald-500/15 text-emerald-300" : "bg-white/10 text-paper/70"
              }`}
            >
              <span className={`h-1.5 w-1.5 rounded-full ${hovering ? "bg-emerald-400 animate-pulse" : "bg-paper/40"}`} />
              {hovering ? "Running sequence" : "Hover to execute"}
            </span>
          </div>

          <div className="p-5 sm:p-6">
            {}
            <div className="grid grid-cols-3 gap-1.5 rounded-xl bg-black/25 p-1.5 sm:grid-cols-6">
              {active.stages.map((st, idx) => {
                const isCurrent = idx === stageIdx;
                const isDone = idx < stageIdx;
                return (
                  <button
                    key={st.label}
                    type="button"
                    onClick={() => {
                      setStageIdx(idx);
                      setTypedCount(Math.min(active.codeLines.length, idx + 1));
                    }}
                    className={`flex items-center justify-center gap-1 rounded-lg px-2 py-1.5 text-[11px] font-medium transition-all ${
                      isCurrent
                        ? "bg-accent text-onaccent font-semibold shadow-sm"
                        : isDone
                        ? "bg-emerald-500/15 text-emerald-300"
                        : "text-paper/55 hover:text-paper"
                    }`}
                  >
                    {isDone && <IconCheck className="h-3 w-3" />}
                    <span>{st.label}</span>
                  </button>
                );
              })}
            </div>

            {}
            <div className="mt-4 flex items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-white/[0.03] px-4 py-2.5 text-xs">
              <span className="font-semibold text-cyan">{active.stages[stageIdx].label}</span>
              <span className="flex-1 text-paper/85" dir="auto">
                {active.stages[stageIdx].log}
              </span>
              <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] font-semibold text-emerald-300">
                {stageIdx === active.stages.length - 1 ? "Verified" : "Active"}
              </span>
            </div>

            {}
            <div className="mt-4 rounded-xl border border-white/[0.08] bg-[#060b14] p-4 font-mono text-xs leading-relaxed">
              {active.codeLines.map((line, i) => {
                const visibleLine = i < typedCount || !hovering;
                const isActiveLine = i === typedCount - 1 && hovering;
                return (
                  <div
                    key={line}
                    className={`flex items-center gap-3 rounded px-2 py-1 transition-all duration-300 ${
                      isActiveLine ? "bg-emerald-500/10" : ""
                    } ${visibleLine ? "opacity-100" : "opacity-20"}`}
                  >
                    <span className="select-none text-[11px] tabular-nums text-paper/30">0{i + 1}</span>
                    <code className={isActiveLine ? "text-emerald-300" : "text-sky-200/90"}>{line}</code>
                  </div>
                );
              })}
            </div>
          </div>

          {}
          <div className="space-y-1.5 border-t border-white/[0.08] bg-black/25 px-5 py-3.5 font-mono text-[11px]">
            <p className="truncate text-paper/70">
              <span className="me-2 rounded bg-amber-500/20 px-1.5 py-0.5 text-[10px] font-semibold text-amber-300">
                REQ
              </span>
              {active.apiCheck.req}
            </p>
            <p className="truncate text-emerald-300">
              <span className="me-2 rounded bg-cyan-500/20 px-1.5 py-0.5 text-[10px] font-semibold text-cyan-300">
                RES
              </span>
              {active.apiCheck.res}
            </p>
          </div>
        </div>
      </div>
    </>
  );

  if (embedded) return content;

  return (
    <section
      className={`wrap border-t ${compact ? "py-9 lg:py-14" : "py-16 lg:py-24"} ${
        isDark ? "bg-charcoal text-paper border-white/10" : "on-light bg-paper text-ink border-black/8"
      }`}
    >
      {content}
    </section>
  );
}
