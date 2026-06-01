import { Metadata } from "next";
import { SiteFrame } from "@/components/thalmax/SiteFrame";
import { SectionHeader } from "@/components/thalmax/Primitives";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Frequently asked questions for healthcare facilities and nursing professionals working with Thalmax Nurse Registry.",
};

const facilityQuestions = [
  ["What is a nurse registry?", "A nurse registry facilitates referrals between clients and independent contractor nurses or caregivers. Thalmax verifies credentials and maintains administrative records."],
  ["Are all contractors background-screened?", "Yes. Contractors must complete Level 2 background screening and credential verification before referral."],
  ["Which counties do you serve?", "Palm Beach, St. Lucie, Martin, Indian River, and Okeechobee counties."],
  ["How quickly can you fill a shift?", "Timing depends on credential, county, and availability. Submit a request and our team will follow up within 4 business hours."],
  ["What credentials can I request?", "RN, LPN, CNA, HHA, companion, and homemaker referrals may be available depending on need and contractor availability."],
  ["How does billing work?", "Clients are invoiced based on services requested and contractor referrals. Payment terms are confirmed in the client service agreement."],
];

const nurseQuestions = [
  ["Am I an employee?", "No. Contractors work as independent 1099 professionals and retain full clinical autonomy."],
  ["How quickly do I get paid?", "Fast pay is a key differentiator. Thalmax aims to pay within 5 business days of completed shifts."],
  ["What documents do I need?", "Active Florida license or certification, Level 2 background screening, government ID, CPR where applicable, TB documentation, references, and required acknowledgements."],
  ["Can I choose where I work?", "You control your schedule and accept only cases that match your availability and preferences."],
  ["What happens if my license expires?", "Referrals must stop until active status is confirmed."],
  ["Do I need liability insurance?", "Yes. Independent contractors maintain their own professional liability coverage."],
];

export default function FaqPage() {
  return (
    <SiteFrame>
      <section className="section">
        <div className="container">
          <SectionHeader
            body="Straight answers for facilities, families, and independent nursing professionals."
            eyebrow="FAQ"
            title="Frequently asked questions."
          />
          <h2 className="section-title" style={{ fontSize: 34 }}>
            For Healthcare Facilities
          </h2>
          <div className="faq-list" style={{ margin: "24px 0 56px" }}>
            {facilityQuestions.map(([q, a]) => (
              <article className="card faq-card" key={q}>
                <h3>{q}</h3>
                <p>{a}</p>
              </article>
            ))}
          </div>
          <h2 className="section-title" style={{ fontSize: 34 }}>
            For Nursing Professionals
          </h2>
          <div className="faq-list" style={{ marginTop: 24 }}>
            {nurseQuestions.map(([q, a]) => (
              <article className="card faq-card" key={q}>
                <h3>{q}</h3>
                <p>{a}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </SiteFrame>
  );
}

