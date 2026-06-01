import { Metadata } from "next";
import { Hero } from "@/components/thalmax/Hero";
import { SiteFrame } from "@/components/thalmax/SiteFrame";
import { ImagePanel, SectionHeader } from "@/components/thalmax/Primitives";

export const metadata: Metadata = {
  title: "About Us — Port St. Lucie, FL",
  description:
    "Learn about Thalmax Nurse Registry, an AHCA-licensed skilled nurse registry based in Port St. Lucie, serving the Treasure Coast since 2026.",
};

export default function AboutPage() {
  return (
    <SiteFrame>
      <Hero
        alt="Thalmax nursing team"
        compact
        description="A Florida-licensed registry built from the ground up for the Treasure Coast community."
        eyebrow="About Thalmax"
        image="/images/thalmax/about-hero.png"
        title="A local registry built for compliance, transparency, and community."
      />
      <section className="section">
        <div className="container two-column">
          <div>
            <SectionHeader title="Built for the Treasure Coast." />
            <p className="lead">
              Thalmax was founded to fill a real gap: healthcare facilities
              across Southeast Florida regularly struggle to find credentialed,
              reliable nursing professionals. Based in Port St. Lucie, we
              serve the communities we live in.
            </p>
            <p className="legal-note">
              We operate as a registry under Florida Statute 400.506. Every
              nurse who works through us is a fully independent, licensed
              professional, not an employee.
            </p>
          </div>
          <ImagePanel
            alt="Port St. Lucie Florida"
            src="/images/thalmax/port-st-lucie.png"
          />
        </div>
      </section>
      <section className="section limestone">
        <div className="container">
          <SectionHeader title="Our mission & values." />
          <div className="value-grid">
            {[
              ["Compliance First", "Every process, policy, and referral is built around AHCA standards and Florida law."],
              ["Contractor Respect", "We treat every nurse as the licensed professional they are, not as a resource to be dispatched."],
              ["Community Rooted", "We are local. We know the Treasure Coast, its facilities, and its nursing community personally."],
            ].map(([title, body]) => (
              <article className="card value-card" key={title}>
                <h3>{title}</h3>
                <p>{body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section navy">
        <div className="container">
          <SectionHeader
            body="Profile cards are ready to swap to real photography when available."
            title="Our leadership."
          />
          <div className="proof-grid">
            {[
              ["Tennyson Reid", "Owner / Alternate Administrator", "Founder and owner of Thalmax Nurse Registry, committed to building a compliance-first healthcare staffing operation for Southeast Florida."],
              ["Patrice Rolle, RN", "Administrator · RN9558577", "Licensed Registered Nurse and primary administrator responsible for regulatory compliance, contractor oversight, and operational standards."],
            ].map(([name, role, bio]) => (
              <article className="card value-card" key={name}>
                <ImagePanel alt={name} src="/images/thalmax/headshot-1.png" />
                <h3>{name}</h3>
                <p className="eyebrow">{role}</p>
                <p>{bio}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </SiteFrame>
  );
}

