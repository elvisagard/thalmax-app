import { Metadata } from "next";
import { RequestStaffForm } from "@/components/thalmax/Forms";
import { TrustBar } from "@/components/thalmax/Primitives";
import { SiteFrame } from "@/components/thalmax/SiteFrame";

export const metadata: Metadata = {
  title: "Request Nursing Staff — Treasure Coast FL",
  description:
    "Submit a staffing request for credentialed RNs, LPNs, CNAs or HHAs in Palm Beach, St. Lucie, Martin, Indian River and Okeechobee counties.",
};

export default function RequestStaffPage() {
  return (
    <SiteFrame>
      <section className="section form-page">
        <div className="container form-layout">
          <div>
            <p className="eyebrow">Staffing Request</p>
            <h1 className="section-title">Request nursing staff.</h1>
            <p className="lead">
              Tell us what you need and our team will follow up within 4
              business hours.
            </p>
            <TrustBar />
          </div>
          <RequestStaffForm />
        </div>
      </section>
    </SiteFrame>
  );
}

