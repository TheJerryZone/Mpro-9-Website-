"use client";

import { useEffect, useRef, useState } from "react";

const HEADER_OFFSET = 80;

function scrollPageTo(top: number, duration = 1.1) {
  window.dispatchEvent(new Event("mpro9-lenis-unlock"));
  window.dispatchEvent(new CustomEvent("mpro9-smooth-scroll", { detail: { top, duration } }));
  window.setTimeout(() => {
    if (Math.abs(window.scrollY - top) > 48) {
      window.scrollTo({ top, left: 0, behavior: "smooth" });
    }
  }, 80);
}

export default function ProjectsRibbonShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const startedRef = useRef(false);
  const endedRef = useRef(false);
  const [archiveSrc] = useState("/mpro9-project-archive.html?sequence=initial&skipIntro=1");
  const [archiveVisible, setArchiveVisible] = useState(false);

  useEffect(() => {
    const handleArchiveBoundary = (event: MessageEvent) => {
      if (event.source !== sectionRef.current?.querySelector("iframe")?.contentWindow) return;
      if (event.data?.type !== "mpro9-archive-end") return;
      if (!startedRef.current || endedRef.current) return;
      const section = sectionRef.current;
      if (!section) return;
      endedRef.current = true;
      startedRef.current = false;
      const direction = event.data.direction === "prev" ? -1 : 1;
      section.classList.add("is-exiting");
      document.documentElement.classList.remove("project-archive-scroll-lock");
      window.dispatchEvent(new Event("mpro9-archive-ui-off"));
      window.dispatchEvent(new CustomEvent("mpro9-archive-closed", { detail: { direction } }));

      window.setTimeout(() => {
        if (direction > 0) {
          const cta = document.getElementById("projects-cta");
          cta?.classList.add("is-revealing");
          const top = cta ? Math.max(0, cta.offsetTop - HEADER_OFFSET + 8) : section.offsetTop + section.offsetHeight;
          scrollPageTo(top, 1.15);
        } else {
          scrollPageTo(0, 0.9);
        }
        window.setTimeout(() => {
          section.classList.remove("is-exiting");
          setArchiveVisible(false);
        }, 700);
      }, 40);
    };

    window.addEventListener("message", handleArchiveBoundary);
    return () => window.removeEventListener("message", handleArchiveBoundary);
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const activateArchive = () => {
      if (startedRef.current) return;
      startedRef.current = true;
      endedRef.current = false;
      section.classList.remove("is-exiting");
      document.documentElement.classList.add("project-archive-scroll-lock");
      window.dispatchEvent(new Event("mpro9-archive-ui-on"));
      window.dispatchEvent(new Event("mpro9-lenis-lock"));
      setArchiveVisible(true);
      const frame = section.querySelector("iframe");
      frame?.contentWindow?.postMessage({ type: "mpro9-archive-resume" }, "*");
    };
    window.addEventListener("mpro9-open-archive", activateArchive);
    return () => {
      window.removeEventListener("mpro9-open-archive", activateArchive);
      document.documentElement.classList.remove("project-archive-scroll-lock");
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`project-archive-embed${archiveVisible ? " is-live" : ""}`}
      aria-label="MPRO9 project archive"
    >
      <iframe
        className="project-archive-embed__frame"
        src={archiveSrc}
        title="MPRO9 Project Archive"
        scrolling="no"
        style={{ opacity: archiveVisible ? 1 : 0 }}
      />
    </section>
  );
}
