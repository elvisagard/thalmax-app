import { Metadata } from "next";
import { SiteFrame } from "@/components/thalmax/SiteFrame";
import { SectionHeader } from "@/components/thalmax/Primitives";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy policy for Thalmax Nurse Registry.",
};

export default function PrivacyPage() {
  return (
    <SiteFrame>
      <section className="section">
        <div className="container" style={{ maxWidth: 880 }}>
          <SectionHeader
            eyebrow="Effective May 1, 2026"
            title="Privacy Policy"
            body="This launch policy summarizes how Thalmax Nurse Registry collects, uses, protects, and discloses information submitted through this website."
          />
          {[
            ["Information We Collect", "We may collect contact information, staffing request details, contractor interest information, credential-related fields, and messages submitted through forms."],
            ["How We Use Information", "We use submitted information to respond to inquiries, evaluate staffing requests, begin contractor onboarding, maintain administrative records, and support regulatory compliance."],
            ["HIPAA-Aligned Handling", "Protected information is accessed only as necessary to perform job duties, respond to authorized requests, or meet legal and regulatory obligations."],
            ["Your Rights", "Clients may request access, amendment, disclosure information, or communication restrictions where applicable by contacting the Administrator."],
            ["Contact", "Privacy Officer / Administrator, Thalmax Nurse Registry, 10570 S US Highway 1, Suite 200, Port St. Lucie, FL 34952."],
          ].map(([title, body]) => (
            <article className="article-card" key={title}>
              <h2>{title}</h2>
              <p>{body}</p>
            </article>
          ))}
        </div>
      </section>
    </SiteFrame>
  );
}

