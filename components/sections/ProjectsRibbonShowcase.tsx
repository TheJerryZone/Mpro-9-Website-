"use client";

import { useEffect, useRef, useState } from "react";

export default function ProjectsRibbonShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const startedRef = useRef(false);
  const endedRef = useRef(false);
  const [archiveSrc, setArchiveSrc] = useState("/mpro9-project-archive.html?sequence=initial&skipIntro=1");
  const [archiveVisible, setArchiveVisible] = useState(false);

  useEffect(() => {
    const handleArchiveBoundary = (event: MessageEvent) => {
      if (event.source !== sectionRef.current?.querySelector("iframe")?.contentWindow) return;
      if (event.data?.type !== "mpro9-archive-end") return;
      if (endedRef.current) return;
      const section = sectionRef.current;
      if (!section) return;
      endedRef.current = true;
      document.documentElement.classList.remove("project-archive-scroll-lock");
      const direction = event.data.direction === "prev" ? -1 : 1;
      const boundary = section.offsetTop + section.offsetHeight;
      window.scrollTo({
        top: direction > 0 ? boundary : Math.max(0, section.offsetTop - window.innerHeight),
        behavior: "smooth",
      });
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
      document.documentElement.classList.add("project-archive-scroll-lock");
      setArchiveSrc(`/mpro9-project-archive.html?sequence=${Date.now()}&skipIntro=1`);
      setArchiveVisible(true);
    };
    window.addEventListener("mpro9-open-archive", activateArchive);
    return () => {
      window.removeEventListener("mpro9-open-archive", activateArchive);
      document.documentElement.classList.remove("project-archive-scroll-lock");
    };
  }, []);

  return (
    <section ref={sectionRef} className="project-archive-embed" aria-label="MPRO9 project archive">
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
