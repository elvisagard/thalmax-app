import { Metadata } from "next";
import Link from "next/link";
import { Hero } from "@/components/thalmax/Hero";
import { SiteFrame } from "@/components/thalmax/SiteFrame";
import { Checklist, ImagePanel, SectionHeader } from "@/components/thalmax/Primitives";

export const metadata: Metadata = {
  title: "For Nursing Professionals — Apply to Thalmax",
  description:
    "Flexible per-diem nursing work in Palm Beach, St. Lucie, Martin, Indian River and Okeechobee. RNs, LPNs, CNAs and HHAs. Fast pay. 1099 independent contractor.",
};

export default function ForNursesPage() {
  return (
    <SiteFrame>
      <Hero
        alt="Nursing professional on the Treasure Coast"
        compact
        description="Thalmax Nurse Registry connects independent nursing professionals with facilities and families across the Treasure Coast. You control your schedule."
        eyebrow="For Nursing Professionals"
        image="/images/thalmax/nurse-hero.png"
        title="Work on your terms. Get paid fast."
      >
        <div className="hero-actions">
          <Link className="btn btn-green" href="/apply">
            Apply Now →
          </Link>
          <Link className="btn btn-outline-white" href="#how-it-works">
            Learn How It Works
          </Link>
        </div>
      </Hero>

      <section className="section">
        <div className="container two-column">
          <div>
            <SectionHeader title="Why work with Thalmax?" />
            <div className="value-grid" style={{ gridTemplateColumns: "repeat(2, minmax(0, 1fr))" }}>
              {[
                ["01", "Control your schedule", "Accept only the shifts and cases that work for you."],
                ["02", "Fast pay", "Paid within 5 business days of completed shifts."],
                ["03", "Local & personal", "Real Treasure Coast people, not a national call center."],
                ["04", "1099 independence", "Keep full professional autonomy and responsibility."],
              ].map(([number, title, body]) => (
                <article className="card value-card" key={title}>
                  <span className={number === "02" ? "badge badge-yellow" : "badge badge-green"}>
                    {number}
                  </span>
                  <h3>{title}</h3>
                  <p>{body}</p>
                </article>
              ))}
            </div>
          </div>
          <ImagePanel
            alt="Community of nursing professionals"
            src="/images/thalmax/nurses-community.png"
          />
        </div>
      </section>

      <section className="section limestone" id="how-it-works">
        <div className="container two-column">
          <div>
            <h2 className="section-title">Who can apply.</h2>
            <p className="lead">
              RNs, LPNs, CNAs, and HHAs with active Florida credentials and
              complete contractor documentation.
            </p>
          </div>
          <Checklist
            items={[
              "Active Florida license or certification",
              "Clean Level 2 background screening",
              "Valid government-issued ID",
              "CPR certification and TB documentation",
            ]}
          />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeader title="Understanding your 1099 status." />
          <p className="legal-note">
            You are an independent contractor, not an employee. Thalmax does
            not supervise clinical care. You maintain full clinical autonomy
            and are responsible for your own taxes, licensure, and professional
            liability coverage.
          </p>
        </div>
      </section>

      <section className="cta-banner">
        <div className="container cta-inner">
          <h2 className="display">Ready to join the Thalmax network?</h2>
          <Link className="btn btn-white" href="/apply">
            Apply Now →
          </Link>
        </div>
      </section>
    </SiteFrame>
  );
}

