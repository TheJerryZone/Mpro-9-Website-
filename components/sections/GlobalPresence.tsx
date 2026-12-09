"use client";
import { useState } from "react";
import { useLang, useT } from "../../lib/i18n";
import { contact } from "../../lib/content";
import { Btn, H } from "../ui";
import { IconArrow } from "../Icons";

type MapMode = "global" | "corridor" | "dubai" | "mysuru";

const DUBAI = { lat: 25.118, lon: 55.382 };
const MYSURU = { lat: 12.3016, lon: 76.6476 };

function projectMercator(lat: number, lon: number, zoom: number) {
  const size = 256 * Math.pow(2, zoom);
  const x = ((lon + 180) / 360) * size;
  const rad = (lat * Math.PI) / 180;
  const y = ((1 - Math.log(Math.tan(rad) + 1 / Math.cos(rad)) / Math.PI) / 2) * size;
  return { x, y, size };
}


function RealGlobalMap({
  mode,
  hoveredHub,
  onHoverHub,
  onSelectHub,
}: {
  mode: MapMode;
  hoveredHub: "dubai" | "mysuru" | null;
  onHoverHub: (hub: "dubai" | "mysuru" | null) => void;
  onSelectHub: (hub: "dubai" | "mysuru") => void;
}) {
  const t = useT();
  const [tileErrors, setTileErrors] = useState(0);

  const zoom = mode === "global" ? 2 : mode === "corridor" ? 4 : 13;
  const dPos = projectMercator(DUBAI.lat, DUBAI.lon, zoom);
  const mPos = projectMercator(MYSURU.lat, MYSURU.lon, zoom);

  const viewW = mode === "global" ? 1024 : 840;
  const viewH = mode === "global" ? 560 : 480;

  let offsetX = Math.round(dPos.size / 2 - viewW / 2);
  let offsetY = Math.round(dPos.size / 2 - viewH / 2);
  if (mode === "corridor") {
    offsetX = Math.round((dPos.x + mPos.x) / 2 - viewW / 2);
    offsetY = Math.round((dPos.y + mPos.y) / 2 - viewH / 2);
  } else if (mode === "dubai") {
    offsetX = Math.round(dPos.x - viewW / 2);
    offsetY = Math.round(dPos.y - viewH / 2);
  } else if (mode === "mysuru") {
    offsetX = Math.round(mPos.x - viewW / 2);
    offsetY = Math.round(mPos.y - viewH / 2);
  }

  const maxTile = Math.pow(2, zoom) - 1;
  const minTx = Math.max(0, Math.floor(offsetX / 256));
  const maxTx = Math.min(maxTile, Math.floor((offsetX + viewW) / 256));
  const minTy = Math.max(0, Math.floor(offsetY / 256));
  const maxTy = Math.min(maxTile, Math.floor((offsetY + viewH) / 256));

  const isStreet = mode === "dubai" || mode === "mysuru";
  const tiles: { tx: number; ty: number; leftPct: number; topPct: number; wPct: number; hPct: number; url: string }[] = [];
  for (let ty = minTy; ty <= maxTy; ty++) {
    for (let tx = minTx; tx <= maxTx; tx++) {
      tiles.push({
        tx,
        ty,
        leftPct: ((tx * 256 - offsetX) / viewW) * 100,
        topPct: ((ty * 256 - offsetY) / viewH) * 100,
        wPct: (256 / viewW) * 100,
        hPct: (256 / viewH) * 100,
        url: isStreet
          ? `https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/${zoom}/${ty}/${tx}`
          : `https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/${zoom}/${ty}/${tx}`,
      });
    }
  }

  const dx = ((dPos.x - offsetX) / viewW) * 100;
  const dy = ((dPos.y - offsetY) / viewH) * 100;
  const mx = ((mPos.x - offsetX) / viewW) * 100;
  const my = ((mPos.y - offsetY) / viewH) * 100;

  const showDubai = mode === "global" || mode === "corridor" || mode === "dubai";
  const showMysuru = mode === "global" || mode === "corridor" || mode === "mysuru";

  return (
    <div
      className="relative w-full overflow-hidden rounded-2xl border border-white/12 bg-[#080F20]"
      style={{ aspectRatio: `${viewW} / ${viewH}` }}
    >
      {tiles.map((tile) => (
        <img
          key={`${mode}-${zoom}-${tile.tx}-${tile.ty}`}
          src={tile.url}
          alt=""
          aria-hidden="true"
          onError={() => setTileErrors((c) => c + 1)}
          style={{
            position: "absolute",
            left: `${tile.leftPct}%`,
            top: `${tile.topPct}%`,
            width: `${tile.wPct + 0.15}%`,
            height: `${tile.hPct + 0.15}%`,
          }}
          className={`pointer-events-none select-none ${
            isStreet ? "brightness-90 contrast-105" : "brightness-110 contrast-110"
          }`}
        />
      ))}

      {!isStreet && (
        <div
          className="pointer-events-none absolute inset-0"
          style={{ background: "radial-gradient(circle at 60% 45%, rgba(36,123,255,0.14), rgba(5,7,11,0.35))" }}
          aria-hidden="true"
        />
      )}

      {tileErrors > 4 && (
        <div className="absolute inset-0 grid place-items-center bg-[#080F20] p-6 text-center text-xs text-silver">
          {t(
            "Offline map fallback · Dubai HQ (25.12° N, 55.38° E) · Mysuru Ops (12.30° N, 76.65° E).",
            "وضع الخريطة دون اتصال · دبي (25.12° شمالاً، 55.38° شرقاً) · ميسور (12.30° شمالاً، 76.65° شرقاً)."
          )}
        </div>
      )}

      {showDubai && showMysuru && (
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d={`M ${dx} ${dy} Q ${(dx + mx) / 2} ${Math.min(dy, my) - 8} ${mx} ${my}`}
            fill="none"
            stroke="#69B85A"
            strokeOpacity="0.65"
            strokeWidth="0.45"
            strokeDasharray="1.5 1.2"
          />
        </svg>
      )}

      {showDubai && (
        <button
          type="button"
          onMouseEnter={() => onHoverHub("dubai")}
          onMouseLeave={() => onHoverHub(null)}
          onFocus={() => onHoverHub("dubai")}
          onBlur={() => onHoverHub(null)}
          onClick={() => onSelectHub("dubai")}
          style={{ left: `${dx}%`, top: `${dy}%` }}
          className="group absolute z-10 -translate-x-1/2 -translate-y-1/2 focus-visible:outline-none"
          aria-label="Dubai, UAE — Global Headquarters"
        >
          <span
            className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-mproblue/35 transition-all duration-300 ${
              hoveredHub === "dubai" ? "h-12 w-12" : "h-7 w-7 group-hover:h-11 group-hover:w-11"
            }`}
            aria-hidden="true"
          />
          <span className="relative mx-auto block h-4 w-4 rounded-full border-2 border-paper bg-mproblue shadow-md transition-transform duration-300 group-hover:scale-125" />
          <span className="mt-2 block whitespace-nowrap rounded-full border border-mproblue/60 bg-[#05070B]/92 px-2.5 py-0.5 font-mono text-[10px] font-bold text-paper shadow-md backdrop-blur-md">
            DUBAI, UAE · HQ
          </span>
        </button>
      )}

      {showMysuru && (
        <button
          type="button"
          onMouseEnter={() => onHoverHub("mysuru")}
          onMouseLeave={() => onHoverHub(null)}
          onFocus={() => onHoverHub("mysuru")}
          onBlur={() => onHoverHub(null)}
          onClick={() => onSelectHub("mysuru")}
          style={{ left: `${mx}%`, top: `${my}%` }}
          className="group absolute z-10 -translate-x-1/2 -translate-y-1/2 focus-visible:outline-none"
          aria-label="Mysuru, India — India Operations"
        >
          <span
            className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-freshgreen/30 transition-all duration-300 ${
              hoveredHub === "mysuru" ? "h-12 w-12" : "h-7 w-7 group-hover:h-11 group-hover:w-11"
            }`}
            aria-hidden="true"
          />
          <span className="relative mx-auto block h-4 w-4 rounded-full border-2 border-paper bg-freshgreen shadow-md transition-transform duration-300 group-hover:scale-125" />
          <span className="mt-2 block whitespace-nowrap rounded-full border border-freshgreen/50 bg-[#05070B]/92 px-2.5 py-0.5 font-mono text-[10px] font-bold text-paper shadow-md backdrop-blur-md">
            MYSURU, INDIA · OPS
          </span>
        </button>
      )}

      <div className="pointer-events-none absolute bottom-2 end-2 rounded-md bg-[#05070B]/85 px-2 py-0.5 text-[9px] text-silver/80 backdrop-blur-xs">
        Esri Map Tiles (Keyless)
      </div>
    </div>
  );
}

export default function GlobalPresence({ embedded = false }: { embedded?: boolean }) {
  const { lang } = useLang();
  const t = useT();
  const [mode, setMode] = useState<MapMode>("corridor");
  const [hub, setHub] = useState<"dubai" | "mysuru">("dubai");
  const [hoveredHub, setHoveredHub] = useState<"dubai" | "mysuru" | null>(null);

  const activeFocusHub = hoveredHub ?? hub;

  const selectHub = (target: "dubai" | "mysuru") => {
    setHub(target);
    setMode(target);
  };

  const content = (
    <>
      <div className="grid gap-6 lg:grid-cols-[1.25fr_1fr] lg:items-end">
        <div>
          <span className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.08em] text-ice">
            <span className="h-2 w-2 rounded-full bg-freshgreen" aria-hidden="true" />
            {t("GLOBAL PRESENCE", "الحضور العالمي")}
          </span>
          <H className="text-4xl leading-tight text-paper md:text-5xl">{t("Connected globally. Engineered together.", "تواصل عالمي. هندسة مشتركة.")}</H>
        </div>
        <p className="text-base leading-relaxed text-silver">
          {t(
            "Operating from our Global Headquarters in Dubai, UAE and our India Operations and Engineering Hub in Mysuru, India.",
            "نعمل من مقرنا العالمي في دبي بالإمارات ومركز العمليات والهندسة في ميسور بالهند."
          )}
        </p>
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        {}
        <div className="overflow-hidden rounded-3xl border border-white/12 bg-[#080F20] p-4 shadow-2xl sm:p-5" dir="ltr">
          <div className="mb-3 flex flex-col items-start gap-3 sm:flex-row sm:justify-between">
            <span className="text-xs font-bold text-paper">
              {mode === "global"
                ? "Global Operations Map · Hover markers to inspect hubs"
                : mode === "corridor"
                ? "Regional Focus · UAE & India"
                : mode === "dubai"
                ? "Dubai HQ · 25.12° N, 55.38° E"
                : "Mysuru Operations · 12.30° N, 76.65° E"}
            </span>
            <div className="flex w-full flex-wrap justify-start gap-1 rounded-full border border-white/10 bg-[#05070B] p-1 sm:w-auto sm:justify-end" role="group" aria-label={t("Map views", "خيارات الخريطة")}>
              {(
                [
                  ["global", t("World", "العالم")],
                  ["corridor", t("UAE & India", "الإمارات والهند")],
                  ["dubai", t("Dubai HQ", "دبي")],
                  ["mysuru", t("Mysuru Ops", "ميسور")],
                ] as [MapMode, string][]
              ).map(([m, label]) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => {
                    setMode(m);
                    if (m === "dubai" || m === "mysuru") setHub(m);
                  }}
                  className={`rounded-full px-3 py-1 text-[11px] font-semibold transition-all ${
                    mode === m ? "bg-mproblue text-paper shadow-xs" : "text-silver hover:text-paper"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <RealGlobalMap
            mode={mode}
            hoveredHub={hoveredHub}
            onHoverHub={(h) => setHoveredHub(h)}
            onSelectHub={selectHub}
          />
        </div>

        {}
        <div className="flex flex-col justify-between gap-4">
          <div
            onMouseEnter={() => setHoveredHub("dubai")}
            onMouseLeave={() => setHoveredHub(null)}
            onClick={() => selectHub("dubai")}
            className={`cursor-pointer rounded-2xl border bg-[#080F20] p-5 transition-all ${
              activeFocusHub === "dubai"
                ? "border-mproblue ring-2 ring-mproblue/20 shadow-lg"
                : "border-white/10 hover:border-white/25"
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="rounded-full bg-mproblue/20 px-2.5 py-0.5 text-[11px] font-bold text-ice">
                {t("Global Headquarters", "المقر الرئيسي العالمي")}
              </span>
              <span className="text-[11px] font-semibold text-ice">{t("Inspect map", "عرض الخريطة")}</span>
            </div>
            <h3 className="mt-2.5 text-lg font-bold tracking-tight text-paper">{t("Dubai, UAE", "دبي، الإمارات")}</h3>
            <p className="mt-1.5 text-sm text-silver">{contact.dubai[lang]}</p>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs">
              <a href={`tel:${contact.uae.replace(/ /g, "")}`} dir="ltr" className="font-mono font-semibold text-paper hover:text-ice hover:underline">
                {contact.uae}
              </a>
              <a
                href={`https://maps.google.com/?q=${encodeURIComponent(contact.dubai.en)}`}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center gap-1 font-semibold text-ice hover:underline"
              >
                Google Maps <IconArrow className="h-3 w-3" />
              </a>
            </div>
          </div>

          <div
            onMouseEnter={() => setHoveredHub("mysuru")}
            onMouseLeave={() => setHoveredHub(null)}
            onClick={() => selectHub("mysuru")}
            className={`cursor-pointer rounded-2xl border bg-[#080F20] p-5 transition-all ${
              activeFocusHub === "mysuru"
                ? "border-emerald ring-2 ring-emerald/20 shadow-lg"
                : "border-white/10 hover:border-white/25"
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="rounded-full bg-emerald/20 px-2.5 py-0.5 text-[11px] font-bold text-freshgreen">
                {t("India Operations", "عمليات الهند")}
              </span>
              <span className="text-[11px] font-semibold text-freshgreen">{t("Inspect map", "عرض الخريطة")}</span>
            </div>
            <h3 className="mt-2.5 text-lg font-bold tracking-tight text-paper">{t("Mysuru, India", "ميسور، الهند")}</h3>
            <p className="mt-1.5 text-sm text-silver">{contact.mysuru[lang]}</p>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs">
              <div className="flex flex-wrap gap-3 font-mono font-semibold text-paper" dir="ltr">
                {contact.india.map((n) => (
                  <a key={n} href={`tel:${n.replace(/ /g, "")}`} className="hover:text-freshgreen hover:underline">
                    {n}
                  </a>
                ))}
              </div>
              <a
                href={`https://maps.google.com/?q=${encodeURIComponent(contact.mysuru.en)}`}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center gap-1 font-semibold text-freshgreen hover:underline"
              >
                Google Maps <IconArrow className="h-3 w-3" />
              </a>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-end gap-3 pt-1">
            <Btn href="/contact" variant="blue">
              {t("Contact our team", "تواصل مع فريقنا")}
            </Btn>
          </div>
        </div>
      </div>
    </>
  );

  if (embedded) return content;

  return (
    <section data-reveal-group className="wrap border-t border-white/10 bg-gradient-to-b from-[#05070B] via-charcoal to-midnight py-20 text-paper lg:py-28">
      {content}
    </section>
  );
}
