import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";
import { SiteFrame } from "@/components/thalmax/SiteFrame";
import { Hero, HeroActions } from "@/components/thalmax/Hero";
import {
  CountyBadges,
  CtaBanner,
  SectionHeader,
} from "@/components/thalmax/Primitives";
import { BadgeIcon, CheckIcon, ShieldIcon } from "@/components/thalmax/icons";

export const metadata: Metadata = {
  title: "Florida-Licensed Nursing Staffing — Treasure Coast",
  description:
    "AHCA-licensed nurse registry serving Palm Beach, St. Lucie, Martin, Indian River and Okeechobee counties. Credentialed RNs, LPNs, CNAs and HHAs for facilities and homecare.",
};

const proofCards = [
  {
    icon: "A",
    title: "AHCA Licensed",
    body: "Operating under Florida Statute 400.506 with full regulatory compliance and survey-ready documentation.",
  },
  {
    icon: "5",
    title: "5-County Coverage",
    body: "Local service across Palm Beach, St. Lucie, Martin, Indian River, and Okeechobee counties.",
  },
  {
    icon: "✓",
    title: "Verified Contractors",
    body: "Every nurse passes Level 2 background screening and active license verification before referral.",
  },
];

export default function Home() {
  return (
    <SiteFrame>
      <Hero
        alt="Treasure Coast Florida at sunrise"
        description="Connecting credentialed RNs, LPNs, and CNAs with healthcare facilities and families across Palm Beach, St. Lucie, Martin, Indian River, and Okeechobee counties."
        eyebrow="AHCA Licensed · Treasure Coast"
        image="/images/thalmax/hero-home.png"
        title="Florida's Trusted Nurse Registry"
      >
        <HeroActions
          primaryHref="/request-staff"
          primaryLabel="Request Staff →"
          secondaryHref="/apply"
          secondaryLabel="Apply as a Nurse →"
        />
      </Hero>

      <section className="section">
        <div className="container">
          <div className="split-heading">
            <div>
              <p className="eyebrow">Two Clear Paths</p>
              <h2 className="section-title">
                Built for facilities and nursing professionals.
              </h2>
            </div>
            <p className="lead">
              Thalmax keeps the registry model clear: verified contractor
              referrals, administrative compliance, and full clinical autonomy
              for licensed professionals.
            </p>
          </div>
          <div className="dual-path-grid">
            <article className="path-card facility">
              <div className="path-icon">
                <ShieldIcon />
              </div>
              <h3>For Healthcare Facilities</h3>
              <p>
                Access pre-screened, AHCA-compliant nurses on your schedule.
                Serving SNFs, ALFs, hospice, hospitals, and homecare
                organizations.
              </p>
              <Link href="/request-staff">Request Staff →</Link>
            </article>
            <article className="path-card nurse">
              <div className="path-icon">
                <BadgeIcon />
              </div>
              <h3>For Nursing Professionals</h3>
              <p>
                Work on your terms. Flexible scheduling, fast pay, and a local
                registry that values your license and your independence.
              </p>
              <Link href="/apply">Apply Now →</Link>
            </article>
          </div>
        </div>
      </section>

      <section className="section proof-section">
        <div className="proof-bg">
          <Image alt="" fill src="/images/thalmax/features-bg.png" />
        </div>
        <div className="container proof-content">
          <div className="split-heading">
            <div>
              <p className="eyebrow">Why Thalmax</p>
              <h2 className="section-title">
                The registry built for the Treasure Coast.
              </h2>
            </div>
            <CountyBadges />
          </div>
          <div className="proof-grid">
            {proofCards.map((card) => (
              <article className="card proof-card" key={card.title}>
                <div className="icon-box">{card.icon}</div>
                <h3>{card.title}</h3>
                <p>{card.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="split-heading">
            <div>
              <p className="eyebrow">Registry Model</p>
              <h2 className="section-title">How the registry works.</h2>
            </div>
            <p className="lead">
              Thalmax facilitates referrals only. Independent contractors
              retain full clinical autonomy, and clients maintain the care
              relationship.
            </p>
          </div>
          <div className="process-grid">
            {[
              ["1", "Submit a staffing request", "Tell us the credential, county, shift, facility type, and urgency."],
              ["2", "We match verified contractors", "We identify available professionals with complete files and active credentials."],
              ["3", "Contractor provides services", "The independently licensed professional delivers services through the client relationship."],
            ].map(([number, title, body]) => (
              <article className="card process-card" key={title}>
                <div className="process-number">{number}</div>
                <h3>{title}</h3>
                <p>{body}</p>
              </article>
            ))}
          </div>
          <p className="legal-note">
            Thalmax Nurse Registry facilitates referrals only. Independent
            contractors retain full clinical autonomy.
          </p>
        </div>
      </section>

      <section className="section navy">
        <div className="container service-strip">
          <div>
            <p className="eyebrow">Service Area</p>
            <h2 className="section-title">
              Serving 5 counties across the Treasure Coast.
            </h2>
            <p className="lead">
              Based in Port St. Lucie. Available throughout Southeast Florida
              for healthcare facilities, homecare organizations, and private
              families.
            </p>
            <CountyBadges />
          </div>
          <div className="map-image">
            <Image
              alt="Treasure Coast service area map illustration"
              fill
              src="/images/thalmax/florida-map.png"
            />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeader
            body="Launch placeholders designed as reusable testimonial cards once facility and nurse feedback is available."
            eyebrow="Partner Confidence"
            title="What our partners say."
          />
          <div className="testimonial-grid">
            {[
              ["Thalmax consistently delivers credentialed, professional nurses when we need them most.", "Director of Nursing", "St. Lucie"],
              ["The process is clear, local, and fast. We know exactly who to call when coverage opens up.", "Facility Administrator", "Martin"],
              ["A registry that speaks to nurses with respect. The independent contractor model is explained clearly.", "RN Contractor", "Palm Beach"],
            ].map(([quote, name, county]) => (
              <article className="card testimonial-card" key={name}>
                <p>“{quote}”</p>
                <strong>{name}</strong>
                <span className="badge badge-yellow">{county}</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </SiteFrame>
  );
}

