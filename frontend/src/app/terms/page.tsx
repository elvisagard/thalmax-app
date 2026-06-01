import { Metadata } from "next";
import { SiteFrame } from "@/components/thalmax/SiteFrame";
import { SectionHeader } from "@/components/thalmax/Primitives";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms of service and registry disclaimer for Thalmax Nurse Registry.",
};

export default function TermsPage() {
  return (
    <SiteFrame>
      <section className="section">
        <div className="container" style={{ maxWidth: 880 }}>
          <SectionHeader
            eyebrow="Registry Disclaimer"
            title="Terms of Service"
            body="These website terms describe the registry model and basic conditions for using the Thalmax Nurse Registry website."
          />
          <p className="legal-note">
            Thalmax Nurse Registry, LLC facilitates referrals of independent
            contractors. Thalmax does not employ, supervise, or direct the
            clinical services of any referred contractor. No employer-employee
            relationship is created.
          </p>
          {[
            ["Website Use", "Information on this website is provided for general business and service inquiry purposes. It does not replace a signed client service agreement or contractor agreement."],
            ["Limitation of Liability", "Website information is not clinical instruction, legal advice, or medical advice. Service terms are governed by written agreements."],
            ["Non-Solicitation Notice", "Client agreements may include a non-solicitation provision and referral fee for direct hires of registry contractors."],
            ["Governing Law", "These terms are governed by the State of Florida. Venue for disputes is St. Lucie County, Florida."],
            ["Legal Review", "Because healthcare registry operations are regulated, these terms should be reviewed by counsel before public launch."],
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

