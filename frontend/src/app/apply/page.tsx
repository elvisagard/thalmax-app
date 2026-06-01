import { Metadata } from "next";
import { ApplyForm } from "@/components/thalmax/Forms";
import { SiteFrame } from "@/components/thalmax/SiteFrame";

export const metadata: Metadata = {
  title: "Apply Now — Join Thalmax Nurse Registry",
  description:
    "RNs, LPNs, CNAs, and HHAs can apply to join the Thalmax Nurse Registry contractor network. Flexible per-diem work across 5 Florida counties. Fast pay.",
};

export default function ApplyPage() {
  return (
    <SiteFrame>
      <section className="section form-page">
        <div className="container form-layout">
          <div>
            <p className="eyebrow">Application Form</p>
            <h1 className="section-title">Join the Thalmax network.</h1>
            <p className="lead">
              Fill out the form below and our team will be in touch within 1
              business day to walk you through onboarding.
            </p>
            <div className="badge-row">
              <span className="badge badge-yellow">Fast pay</span>
              <span className="badge badge-green">Flexible scheduling</span>
              <span className="badge badge-green">1099 contractor</span>
            </div>
          </div>
          <ApplyForm />
        </div>
      </section>
    </SiteFrame>
  );
}

