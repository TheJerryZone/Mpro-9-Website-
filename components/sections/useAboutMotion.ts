"use client";

import { useEffect, useState } from "react";


export function useAboutMotion() {
  const [preferences, setPreferences] = useState({ reducedMotion: true, immersive: false });

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const desktop = window.matchMedia("(min-width: 1024px) and (min-height: 720px) and (hover: hover) and (pointer: fine)");
    const sync = () => setPreferences({
      reducedMotion: reduced.matches,
      immersive: !reduced.matches && desktop.matches,
    });
    sync();
    reduced.addEventListener("change", sync);
    desktop.addEventListener("change", sync);
    return () => {
      reduced.removeEventListener("change", sync);
      desktop.removeEventListener("change", sync);
    };
  }, []);

  return preferences;
}
