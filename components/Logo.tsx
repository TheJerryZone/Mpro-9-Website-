"use client";

import { useState } from "react";
export default function Logo({ className = "h-11 w-auto", textClass = "text-xl", light = false }) {
  const [failed, setFailed] = useState(false);
  const tone = light ? "text-ink" : "text-paper";
  return failed ? <span className={`block whitespace-nowrap font-extrabold leading-none ${tone} ${textClass}`} dir="ltr">MPRO 9</span>
    : <span className={`inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap ${className}`}>
      <img src="/mpro9-mark-header.png" alt="MPRO 9 logo mark" className="h-full w-auto shrink-0 object-contain" onError={() => setFailed(true)} ref={(n) => { if (n?.complete && !n.naturalWidth) setFailed(true); }} />
      <span className="inline-flex h-full w-fit shrink-0 flex-col items-start justify-center gap-1 text-left" dir="ltr">
        <svg
          viewBox="0 0 218 40"
          className="block h-[41%] w-auto shrink-0"
          fill={light ? "#1e4167" : "#ffffff"}
          role="img"
          aria-label="MPRO 9"
        >
          {/* M */}
          <path d="M2 38V3l19 16L40 3v35h-8.5V18.5L21 27.5l-10.5-9V38H2Z" />
          {/* P */}
          <path d="M49 38V4h15.5c8.4 0 13.8 4.8 13.8 12s-5.4 12-13.8 12H57.5v10H49Zm8.5-17.2h6.4c3.8 0 6-1.8 6-4.8s-2.2-4.8-6-4.8h-6.4v9.6Z" />
          {/* R */}
          <path d="M84 38V4h15.8c8.3 0 13.5 4.5 13.5 11.4 0 5.1-2.8 8.7-7.4 10.2L114.8 38h-9.6l-7.7-11.2h-5V38H84Zm8.5-18.2h6.6c3.7 0 5.8-1.6 5.8-4.4s-2.1-4.3-5.8-4.3h-6.6v8.7Z" />
          {/* O */}
          <path d="M138.5 38.8c-10.7 0-18.3-7.4-18.3-17.8S127.8 3.2 138.5 3.2s18.3 7.4 18.3 17.8-7.6 17.8-18.3 17.8Zm0-7.7c5.8 0 9.6-4.3 9.6-10.1s-3.8-10.1-9.6-10.1-9.6 4.3-9.6 10.1 3.8 10.1 9.6 10.1Z" />
          {/* 9 */}
          <path d="M189 38h-9.4l8.8-11.4c-1.4.5-3 .7-4.5.7-7.2 0-12.5-5-12.5-11.9 0-7.1 5.6-12.2 13.5-12.2 7.8 0 13.4 5.1 13.4 12.2 0 3.7-1.5 7.4-4.2 11.1L189 38Zm-4.1-17.6c3.1 0 5.2-2.1 5.2-5s-2.1-5-5.2-5-5.2 2.1-5.2 5 2.1 5 5.2 5Z" />
        </svg>
        <span className={`hidden min-[380px]:block whitespace-nowrap text-left text-[7.5px] sm:text-[8.5px] font-semibold italic leading-none tracking-[0.03em] ${tone}`}>Engineering a Sustainable Future.</span>
      </span>
    </span>;
}
