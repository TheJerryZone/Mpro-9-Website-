"use client";

import { useState } from "react";
import { LOGO } from "../lib/content";
export default function Logo({ className = "h-11 w-auto", textClass = "text-xl" }) {
  const [failed, setFailed] = useState(false);
  return failed ? <span className={`block whitespace-nowrap font-extrabold leading-none ${textClass}`} dir="ltr">MPRO 9</span>
    : <img src={LOGO} alt="MPRO 9" className={className} onError={() => setFailed(true)} ref={(n) => { if (n?.complete && !n.naturalWidth) setFailed(true); }} />;
}
