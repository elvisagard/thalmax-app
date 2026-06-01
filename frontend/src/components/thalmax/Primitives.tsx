import Image from "next/image";
import Link from "next/link";
import { CheckIcon } from "./icons";
import { counties, credentials, trustSignals } from "./data";

export function TrustBar({ variant = "light" }: { variant?: "light" | "dark" }) {
  return (
    <div className={variant === "dark" ? "trust-bar dark" : "trust-bar"}>
      {trustSignals.map((signal) => (
        <span key={signal}>
          <CheckIcon />
          {signal}
        </span>
      ))}
    </div>
  );
}

export function CountyBadges() {
  return (
    <div className="badge-row">
      {counties.map((county, index) => (
        <span
          className={index === 0 ? "badge badge-yellow" : "badge badge-green"}
          key={county}
        >
          {county}
        </span>
      ))}
    </div>
  );
}

export function CredentialGrid() {
  return (
    <div className="credential-grid">
      {credentials.map((credential) => (
        <article className="card credential-card" key={credential.key}>
          <span>{credential.key}</span>
          <h3>{credential.title}</h3>
          <p>{credential.description}</p>
        </article>
      ))}
    </div>
  );
}

export function CtaBanner({
  title = "Ready to solve your staffing challenges?",
}: {
  title?: string;
}) {
  return (
    <section className="cta-banner">
      <div className="container cta-inner">
        <h2 className="display">{title}</h2>
        <div>
          <Link className="btn btn-white" href="/request-staff">
            Request Staff
          </Link>
          <Link className="btn btn-outline-white" href="/apply">
            Apply as a Nurse
          </Link>
        </div>
      </div>
    </section>
  );
}

export function Checklist({ items }: { items: string[] }) {
  return (
    <div className="checklist">
      {items.map((item) => (
        <div key={item}>
          <CheckIcon />
          <span>{item}</span>
        </div>
      ))}
    </div>
  );
}

export function ImagePanel({
  src,
  alt,
}: {
  src: string;
  alt: string;
}) {
  return (
    <div className="image-panel">
      <Image alt={alt} fill src={src} sizes="(max-width: 900px) 100vw, 50vw" />
    </div>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  body,
}: {
  eyebrow?: string;
  title: string;
  body?: string;
}) {
  return (
    <div className="section-header">
      {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
      <h2 className="section-title">{title}</h2>
      {body ? <p className="lead">{body}</p> : null}
    </div>
  );
}

