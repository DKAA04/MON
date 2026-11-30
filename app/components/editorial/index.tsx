import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

/** The four-point MON spark, used as a small editorial mark. */
export function Spark({ className = "" }: { className?: string }) {
  return (
    <svg className={`spark ${className}`} viewBox="0 0 100 130" aria-hidden="true" focusable="false">
      <path d="M50 0C54 44 63 60 100 65C63 70 54 86 50 130C46 86 37 70 0 65C37 60 46 44 50 0Z" fill="currentColor" />
    </svg>
  );
}

/** Quiet crescent used for the Calm experience. */
export function Moon({ className = "" }: { className?: string }) {
  return (
    <svg className={`moon ${className}`} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M15.5 3.2A9 9 0 1 0 20.8 15 7.2 7.2 0 0 1 15.5 3.2Z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
  );
}

/**
 * The official MON logo. Two transparent derivatives of the supplied artwork
 * (black ink for Calm, raw ink for Active); CSS shows the one that fits.
 */
export function Logo({ variant = "horizontal", className = "", tone }: { variant?: "horizontal" | "stacked"; className?: string; tone?: "ink" | "raw" }) {
  const size = variant === "horizontal" ? { width: 435, height: 128 } : { width: 330, height: 220 };
  const src = (ink: "ink" | "raw") => `/brand/mon-${variant}-${ink}.png`;
  if (tone) return <img className={`logo ${className}`} src={src(tone)} alt="Mind Over Numb" {...size} decoding="async" />;
  return (
    <span className={`logo ${className}`}>
      <img className="logo-ink" src={src("ink")} alt="Mind Over Numb" {...size} decoding="async" />
      <img className="logo-raw" src={src("raw")} alt="Mind Over Numb" {...size} decoding="async" />
    </span>
  );
}

/** Understated text call to action with a fine rule and arrow. */
export function ArrowLink({ children, className = "", ...props }: ComponentProps<typeof Link>) {
  return (
    <Link className={`arrow-link ${className}`} {...props}>
      <span>{children}</span>
      <span aria-hidden="true">→</span>
    </Link>
  );
}

export function ExternalLink({ href, children, className = "arrow-link" }: { href: string; children: ReactNode; className?: string }) {
  return (
    <a className={className} href={href} target="_blank" rel="noopener noreferrer">
      <span>{children}</span>
      <span aria-hidden="true">↗</span>
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

/** Magazine folio: a ruled line carrying a section label and optional metadata. */
export function Folio({ label, meta }: { label: string; meta?: string }) {
  return (
    <div className="folio">
      <p>{label}</p>
      {meta ? <p>{meta}</p> : null}
    </div>
  );
}

/** Page opening spread: folio, monumental headline and a small offset standfirst. */
export function PageOpener({
  label,
  meta,
  title,
  intro,
  children,
}: {
  label: string;
  meta?: string;
  title: ReactNode;
  intro: string;
  children?: ReactNode;
}) {
  return (
    <section className="opener">
      <div className="wrap">
        <Folio label={label} meta={meta} />
        <div className="grid opener-grid">
          <h1 className="opener-title">{title}</h1>
          <Spark className="opener-spark" />
          <div className="opener-intro">
            <p>{intro}</p>
            {children}
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * The MON banner photo with responsive sources. `crop` selects the art direction;
 * the cropping itself lives in CSS.
 */
export function Portrait({
  crop,
  sizes,
  alt,
  priority = false,
}: {
  crop: "hero" | "smile" | "stroke";
  sizes: string;
  alt: string;
  priority?: boolean;
}) {
  return (
    <img
      className={`portrait portrait-${crop}`}
      src="/images/mon-banner.webp"
      srcSet="/images/mon-banner-640.webp 640w, /images/mon-banner-900.webp 900w, /images/mon-banner.webp 1086w"
      sizes={sizes}
      alt={alt}
      width={1086}
      height={1448}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding="async"
    />
  );
}

/** Oversized, deliberately cropped masthead type. Decorative only. */
export function CroppedWordmark({ word }: { word: string }) {
  return (
    <div className="cropped-wordmark" aria-hidden="true">
      <svg viewBox="0 0 1000 150" preserveAspectRatio="xMidYMin slice">
        <text x="500" y="182" textAnchor="middle" textLength="1040" lengthAdjust="spacingAndGlyphs">
          {word}
        </text>
      </svg>
    </div>
  );
}
