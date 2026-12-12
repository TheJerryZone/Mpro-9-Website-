"use client";

import Link from "next/link";
import { useState } from "react";
import { IconArrow } from "./Icons";

export const Arrow = () => <IconArrow className="h-3.5 w-3.5" />;

export const Btn = ({
  href,
  children,
  solid = false,
  variant,
}: {
  href: string;
  children: React.ReactNode;
  solid?: boolean;
  variant?: "solid" | "blue" | "orange" | "emerald" | "outline";
}) => {
  const cls =
    variant === "blue"
      ? "btn-blue"
      : variant === "emerald"
      ? "btn-emerald"
      : variant === "orange" || variant === "solid" || solid
      ? "btn-solid"
      : "";
  return (
    <Link href={href} className={`btn ${cls}`}>
      {children} <Arrow />
    </Link>
  );
};

export const Section = ({
  light = false,
  tone,
  className = "",
  children,
  id,
}: {
  light?: boolean;
  tone?: "ink" | "charcoal" | "paper" | "sage" | "sand";
  className?: string;
  children: React.ReactNode;
  id?: string;
}) => {
  const resolved = tone ?? (light ? "paper" : "ink");
  const bgMap = {
    ink: "bg-ink text-paper border-white/10",
    charcoal: "bg-charcoal text-paper border-white/10",
    paper: "on-light bg-paper text-ink border-black/8",
    sage: "on-light bg-sage text-ink border-black/8",
    sand: "on-light bg-surface text-ink border-black/8",
  } as const;
  return (
    <section id={id} className={`wrap border-t py-16 lg:py-24 ${bgMap[resolved]} ${className}`}>
      {children}
    </section>
  );
};

export const H = ({ children, className = "h2" }: { children: React.ReactNode; className?: string }) => (
  <h2 className={`display reveal whitespace-pre-line ${className}`}>{children}</h2>
);

export function Hero({
  title,
  kicker,
  kickerBadge = false,
  kickerClassName = "",
  subheadline,
  sub,
  children,
  visual,
  scrollLabel,
  compact = false,
}: {
  title: string;
  kicker?: string;
  kickerBadge?: boolean;
  kickerClassName?: string;
  subheadline?: string;
  sub: string;
  children?: React.ReactNode;
  visual?: React.ReactNode;
  scrollLabel?: string;
  compact?: boolean;
}) {
  return (
    <section
      className={`bg-ink text-paper relative flex flex-col justify-end overflow-hidden ${
        compact ? "min-h-[54svh]" : "min-h-[88svh]"
      }`}
    >
      {visual}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink via-ink/50 to-ink/15"
        aria-hidden="true"
      />
      <div data-reveal-group className="wrap pointer-events-none relative pb-14 pt-32 lg:pb-16">
        {kicker && (
          <p className={`${kickerBadge ? "mb-3 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4 py-1 text-xs font-bold uppercase tracking-[0.14em] text-emerald-300 backdrop-blur-md" : "mb-3 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1 text-xs font-medium text-emerald-300 backdrop-blur-md"} ${kickerClassName}`}>
            <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
            {kicker}
          </p>
        )}
        <h1 className="display max-w-3xl text-[clamp(2.15rem,4.3vw,3.9rem)]" key={title}>
          {title.split("\n").map((l, i) => (
            <span className="line" key={i}>
              <span style={{ animationDelay: `${0.12 + i * 0.08}s` }}>{l}</span>
            </span>
          ))}
        </h1>
        {subheadline && (
          <p className="mt-4 max-w-2xl text-lg font-medium text-emerald-300/95 md:text-xl">{subheadline}</p>
        )}
        <p className="mt-3 max-w-xl text-base leading-relaxed text-paper/80">{sub}</p>
        {children && <div className="pointer-events-auto mt-7 flex flex-wrap gap-3">{children}</div>}
        {scrollLabel && (
          <div className="mt-8 flex items-center gap-2 text-xs text-paper/60">
            <span className="scrollcue inline-block">↓</span>
            <span>{scrollLabel}</span>
          </div>
        )}
      </div>
    </section>
  );
}

export function Cta({
  title,
  sub,
  label,
  href = "/contact?subject=consultation",
  light = true,
  secondaryLabel,
  secondaryHref,
}: {
  title: string;
  sub?: string;
  label: string;
  href?: string;
  light?: boolean;
  secondaryLabel?: string;
  secondaryHref?: string;
}) {
  return (
    <Section
      light={light}
      className={`text-center !pt-20 !pb-12 lg:!pt-24 lg:!pb-16 ${
        light ? "bg-[linear-gradient(180deg,#f6faf5_0%,#eef6f1_55%,#e6f0ea_100%)]" : ""
      }`}
    >
      <H className="h2 mx-auto max-w-3xl !text-[clamp(1.55rem,2.7vw,2.35rem)] !leading-[1.12]">{title}</H>
      {sub && <p className="reveal mx-auto mt-3 max-w-xl text-sm leading-relaxed opacity-70">{sub}</p>}
      <div className="reveal mt-6 flex flex-wrap justify-center gap-3 [&_.btn]:!px-6 [&_.btn]:!py-3 [&_.btn]:!text-xs">
        <Btn href={href} solid={!light} variant={light ? "blue" : "solid"}>
          {label}
        </Btn>
        {secondaryLabel && secondaryHref && <Btn href={secondaryHref}>{secondaryLabel}</Btn>}
      </div>
    </Section>
  );
}

export function Img({
  src,
  alt,
  className,
  fallback,
}: {
  src?: string;
  alt: string;
  className?: string;
  fallback: React.ReactNode;
}) {
  const [failed, setFailed] = useState(false);
  return !src || failed ? (
    <>{fallback}</>
  ) : (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      className={className}
      onError={() => setFailed(true)}
      ref={(n) => {
        if (n?.complete && !n.naturalWidth) setFailed(true);
      }}
    />
  );
}
