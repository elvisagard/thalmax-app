import { Metadata } from "next";
import { Hero } from "@/components/thalmax/Hero";
import { SiteFrame } from "@/components/thalmax/SiteFrame";
import {
  CountyBadges,
  CredentialGrid,
  ImagePanel,
  SectionHeader,
} from "@/components/thalmax/Primitives";

export const metadata: Metadata = {
  title: "Our Services — Facility Staffing & Homecare FL",
  description:
    "Skilled nurse registry services for healthcare facilities and private homecare across Palm Beach, St. Lucie, Martin, Indian River and Okeechobee counties.",
};

export default function ServicesPage() {
  return (
    <SiteFrame>
      <Hero
        alt="Nurse providing homecare"
        compact
        description="As a Florida-licensed Skilled Nurse Registry, Thalmax facilitates referrals of credentialed, independent nursing professionals to facilities and individuals throughout 5 counties."
        eyebrow="Services"
        image="/images/thalmax/homecare-service.png"
        title="Registry services across the Treasure Coast."
      />
      <section className="section">
        <div className="container">
          <SectionHeader
            body="Referral-based support for institutions, families, and private homecare clients."
            title="Service categories."
          />
          <div className="proof-grid">
            {[
              ["Facility Staffing", "Per-diem and extended placement for SNFs, ALFs, hospice, hospitals, and home health agencies."],
              ["Private Homecare", "Nurse referrals for individuals and families requiring skilled nursing or companion care at home."],
              ["Companion & Homemaker", "Non-medical companion care and light homemaker services through qualified contractors."],
            ].map(([title, body]) => (
              <article className="card value-card" key={title}>
                <h3>{title}</h3>
                <p>{body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section limestone">
        <div className="container two-column">
          <div>
            <h2 className="section-title">What the registry does and does not do.</h2>
            <div className="proof-grid" style={{ gridTemplateColumns: "repeat(2, minmax(0, 1fr))" }}>
              <article className="card value-card">
                <h3>Does</h3>
                <p>
                  Credential verification, background screening, referral
                  facilitation, administrative record maintenance, and billing
                  processing.
                </p>
              </article>
              <article className="card value-card">
                <h3>Does Not</h3>
                <p>
                  Supervise clinical care, create care plans, evaluate patient
                  outcomes, direct nursing practice, or employ nurses.
                </p>
              </article>
            </div>
            <p className="legal-note">
              This distinction is required under Florida Statute 400.506 and is
              fundamental to the registry model.
            </p>
          </div>
          <ImagePanel
            alt="Homecare service interaction"
            src="/images/thalmax/homecare-service.png"
          />
        </div>
      </section>
      <section className="section">
        <div className="container">
          <SectionHeader title="Credentials available." />
          <CredentialGrid />
        </div>
      </section>
      <section className="section navy">
        <div className="container service-strip">
          <div>
            <h2 className="section-title">Service area detail.</h2>
            <p className="lead">
              Headquartered at 10570 S US Highway 1, Suite 200, Port St.
              Lucie, FL 34952.
            </p>
          </div>
          <CountyBadges />
        </div>
      </section>
    </SiteFrame>
  );
}

