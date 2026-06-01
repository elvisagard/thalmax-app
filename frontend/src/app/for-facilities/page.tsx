import { Metadata } from "next";
import Link from "next/link";
import { Hero } from "@/components/thalmax/Hero";
import { SiteFrame } from "@/components/thalmax/SiteFrame";
import {
  Checklist,
  CountyBadges,
  CredentialGrid,
  ImagePanel,
  SectionHeader,
} from "@/components/thalmax/Primitives";

export const metadata: Metadata = {
  title: "For Healthcare Facilities — Treasure Coast FL",
  description:
    "Need credentialed nurses for your SNF, ALF, hospice, or hospital? Thalmax is an AHCA-licensed registry serving 5 counties. RNs, LPNs, CNAs and HHAs available.",
};

const facilityTypes = [
  "Skilled Nursing Facilities",
  "Assisted Living Facilities",
  "Hospice Providers",
  "Hospitals",
  "Home Health Agencies",
  "Private Homecare Clients",
];

export default function ForFacilitiesPage() {
  return (
    <SiteFrame>
      <Hero
        alt="Healthcare facility corridor"
        compact
        description="Thalmax Nurse Registry connects your facility with AHCA-compliant, independently licensed nurses across Palm Beach, St. Lucie, Martin, Indian River, and Okeechobee counties."
        eyebrow="For Healthcare Facilities"
        image="/images/thalmax/facility-hero.png"
        title="Reliable, credentialed nursing staff when you need them."
      >
        <Link className="btn btn-green" href="/request-staff">
          Request Staff Now →
        </Link>
      </Hero>

      <section className="section">
        <div className="container">
          <SectionHeader
            body="Designed for organizations that need rapid access to qualified independent professionals without compliance ambiguity."
            title="Who we serve."
          />
          <div className="proof-grid">
            {facilityTypes.map((type) => (
              <article className="card value-card" key={type}>
                <h3>{type}</h3>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section limestone">
        <div className="container two-column">
          <div>
            <h2 className="section-title">
              Every contractor is verified before referral.
            </h2>
            <Checklist
              items={[
                "Active Florida license confirmed",
                "Level 2 background screening",
                "Identity verification",
                "Exclusion database check",
                "Signed independent contractor agreement",
                "Scope of practice acknowledgement",
              ]}
            />
            <p className="legal-note">
              Our verification process complies with Rule 59A-18.005, Florida
              Administrative Code.
            </p>
          </div>
          <ImagePanel
            alt="Nurse credentials and verification documents"
            src="/images/thalmax/credentials.png"
          />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeader title="Available credential types." />
          <CredentialGrid />
        </div>
      </section>

      <section className="section navy">
        <div className="container service-strip">
          <div>
            <h2 className="section-title">Serving your county.</h2>
            <p className="lead">
              Based in Port St. Lucie. Call 347-262-4942 for urgent staffing
              needs.
            </p>
          </div>
          <CountyBadges />
        </div>
      </section>
    </SiteFrame>
  );
}

