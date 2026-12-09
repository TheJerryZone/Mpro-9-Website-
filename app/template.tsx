"use client";
import { motion, useReducedMotion } from "framer-motion";
export default function Template({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion();
  return (<>
    <motion.div aria-hidden="true" className="page-transition-shutter bg-ink pointer-events-none fixed inset-0 z-40 border-b-2 border-accent" initial={{ y: 0 }} animate={{ y: "-101%" }} transition={{ duration: reduce ? 0 : 0.7, ease: [0.76, 0, 0.24, 1] }} />
    {children}
  </>);
}
