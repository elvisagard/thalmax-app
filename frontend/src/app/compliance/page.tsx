import { Metadata } from "next";
import { Hero } from "@/components/thalmax/Hero";
import { SiteFrame } from "@/components/thalmax/SiteFrame";
import { Checklist, ImagePanel, SectionHeader } from "@/components/thalmax/Primitives";

export const metadata: Metadata = {
  title: "Compliance & Credentialing — AHCA Licensed FL",
  description:
    "AHCA-licensed nurse registry with rigorous Level 2 background screening, license verification, and QAPI program. Serving healthcare facilities on the Treasure Coast.",
};

export default function CompliancePage() {
  return (
    <SiteFrame>
      <Hero
        alt="Professional compliance documentation"
        compact
        description="Every contractor referred by Thalmax has passed rigorous credential verification, Level 2 background screening, and licensure confirmation under AHCA standards."
        eyebrow="Compliance & Credentialing"
        image="/images/thalmax/compliance-hero.png"
        title="Compliance is our foundation."
      />
      <section className="section">
        <div className="container two-column">
          <article className="card value-card" style={{ background: "var(--navy)", color: "white" }}>
            <p className="eyebrow" style={{ color: "var(--sunlight-wash)" }}>
              Regulatory Standing
            </p>
            <h2 className="display" style={{ fontSize: 38, lineHeight: 1.18, margin: 0 }}>
              Licensed by the Florida Agency for Health Care Administration.
            </h2>
            <p style={{ color: "#dce8ee", lineHeight: 1.7 }}>
              Operating under §400.506, Florida Statutes and Rule 59A-18,
              Florida Administrative Code.
            </p>
          </article>
          <Checklist
            items={[
              "Active License Verification",
              "Level 2 Background Screening",
              "Identity Confirmation",
              "Exclusion Database Check",
              "Signed Contractor Agreement",
              "Scope of Practice Acknowledgement",
              "Annual Re-verification",
            ]}
          />
        </div>
      </section>
      <section className="section limestone">
        <div className="container two-column">
          <ImagePanel
            alt="Credential verification records"
            src="/images/thalmax/credentials.png"
          />
          <div>
            <SectionHeader title="QAPI program summary." />
            <p className="lead">
              Thalmax maintains a documented Quality Assurance & Performance
              Improvement program with quarterly file audits, complaint trend
              analysis, and corrective action planning.
            </p>
            <div className="badge-row">
              <span className="badge badge-green">File audits</span>
              <span className="badge badge-green">Complaint log</span>
              <span className="badge badge-green">Corrective action</span>
            </div>
          </div>
        </div>
      </section>
      <section className="section navy">
        <div className="container split-heading">
          <h2 className="section-title">Regulatory contacts for institutions.</h2>
          <div className="lead">
            <p>AHCA: 888-419-3456 · ahca.myflorida.com</p>
            <p>Abuse / Neglect Hotline: 800-962-2873</p>
            <p>Board of Nursing: flhealthsource.gov</p>
          </div>
        </div>
      </section>
    </SiteFrame>
  );
}

