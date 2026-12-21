"use client";
import { useEffect, useRef, useState } from "react";
import { createEntranceWorld } from "./entranceWorld";

type World = ReturnType<typeof createEntranceWorld>;
type Props = { revealed: boolean; onDiveStart: () => void; onHome: () => void; onDone: () => void };

const smooth = (a: number, b: number, t: number) => {
  const x = Math.min(Math.max((t - a) / (b - a), 0), 1);
  return x * x * (3 - 2 * x);
};

export default function Entrance({ revealed, onDiveStart, onHome, onDone }: Props) {
  const rootRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const worldRef = useRef<World | null>(null);
  const started = useRef(false);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    let world: World;
    try {
      world = createEntranceWorld(canvas, window.innerWidth < 768);
    } catch {
      setFallback(true);
      return;
    }
    worldRef.current = world;
    const measure = () => world.setRect({ x: 0, y: 0, w: window.innerWidth, h: window.innerHeight });
    measure();
    window.addEventListener("resize", measure);
    return () => {
      window.removeEventListener("resize", measure);
      world.dispose();
      worldRef.current = null;
    };
  }, []);

  // Once the intro breaks through, the camera flies on through the world into the home page.
  useEffect(() => {
    if (!revealed || started.current) return;
    started.current = true;
    onDiveStart();
    const root = rootRef.current;
    const world = worldRef.current;
    if (!world || !root) {
      onHome();
      root?.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 700, easing: "ease-out", fill: "forwards" });
      window.setTimeout(onDone, 700);
      return;
    }
    let home = false;
    void world
      .dive((k) => {
        root.style.opacity = String(1 - smooth(0.74, 1, k));
        if (!home && k > 0.72) {
          home = true;
          onHome();
        }
      })
      .then(onDone);
  }, [revealed, onDiveStart, onHome, onDone]);

  return (
    <div ref={rootRef} className={`mpro9-entrance${fallback ? " is-fallback" : ""}`} aria-hidden="true">
      <canvas ref={canvasRef} className="mpro9-entrance__world" />
    </div>
  );
}
