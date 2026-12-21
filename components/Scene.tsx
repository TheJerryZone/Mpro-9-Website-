"use client";
import dynamic from "next/dynamic";

function HeroLoadingFallback() {
  return (
    <section
      aria-label="MPRO9 Interactive Engineering Hero"
      className="relative flex min-h-[100svh] flex-col justify-center bg-[#050914] text-white"
    >
      <div className="wrap pb-16 pt-28">
        <div className="max-w-xl">
          <div className="mb-4 inline-flex items-center gap-2.5 text-sm font-bold tracking-[0.22em] text-white/90 sm:text-base">
            <span className="flex items-center gap-1" aria-hidden="true">
              <span className="h-2 w-2 rounded-full bg-[#247BFF]" />
              <span className="h-2 w-2 rounded-full bg-[#69B85A]" />
              <span className="h-2 w-2 rounded-full bg-[#F28C38]" />
            </span>
            <span>MPRO9</span>
          </div>
          <h1
            className="text-4xl font-bold leading-[1.03] text-white sm:text-5xl lg:text-[4rem]"
            style={{
              fontFamily: '"Archivo Variable", "Manrope Variable", sans-serif',
              fontVariationSettings: '"wdth" 114, "wght" 780',
              letterSpacing: "-0.025em",
            }}
          >
            Engineering a Sustainable Future
          </h1>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-slate-200 sm:text-lg">
            Turning Waste into Environmental and Economic Value. We unite industrial automation, robotics, optical vision AI, and operational software for governments and enterprises.
          </p>
        </div>
      </div>
    </section>
  );
}

const Scene = dynamic(() => import("./HeroPalms"), {
  ssr: false,
  loading: () => <HeroLoadingFallback />,
});

export default Scene;
