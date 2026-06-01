import Image from "next/image";
import Link from "next/link";
import { ReactNode } from "react";

type HeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  alt: string;
  children?: ReactNode;
  compact?: boolean;
};

export function Hero({
  eyebrow,
  title,
  description,
  image,
  alt,
  children,
  compact = false,
}: HeroProps) {
  return (
    <section className={compact ? "page-hero compact" : "page-hero"}>
      <Image alt={alt} fill priority src={image} sizes="100vw" />
      <div className="hero-overlay" />
      <div className="container hero-content">
        <p className="hero-eyebrow">{eyebrow}</p>
        <h1 className="display">{title}</h1>
        <p>{description}</p>
        {children}
      </div>
    </section>
  );
}

export function HeroActions({
  primaryHref,
  primaryLabel,
  secondaryHref,
  secondaryLabel,
}: {
  primaryHref: string;
  primaryLabel: string;
  secondaryHref?: string;
  secondaryLabel?: string;
}) {
  return (
    <div className="hero-actions">
      <Link className="btn btn-white" href={primaryHref}>
        {primaryLabel}
      </Link>
      {secondaryHref && secondaryLabel ? (
        <Link className="btn btn-outline-white" href={secondaryHref}>
          {secondaryLabel}
        </Link>
      ) : null}
    </div>
  );
}

