import { Metadata } from "next";
import Image from "next/image";
import { ContactForm } from "@/components/thalmax/Forms";
import { contact } from "@/components/thalmax/data";
import { SiteFrame } from "@/components/thalmax/SiteFrame";

export const metadata: Metadata = {
  title: "Contact Us — Port St. Lucie, FL",
  description:
    "Contact Thalmax Nurse Registry at 10570 S US Hwy 1, Suite 200, Port St. Lucie FL. Phone: 347-262-4942.",
};

export default function ContactPage() {
  return (
    <SiteFrame>
      <section className="section navy">
        <div className="container two-column">
          <div>
            <h1 className="section-title">Contact Thalmax.</h1>
            <div className="image-panel" style={{ margin: "28px 0" }}>
              <Image
                alt="Thalmax office Port St. Lucie"
                fill
                src="/images/thalmax/office-exterior.png"
              />
            </div>
            <p className="lead">
              {contact.address}
              <br />
              {contact.phone} · {contact.emergencyPhone}
              <br />
              {contact.email}
              <br />
              Administrator: {contact.administratorEmail}
              <br />
              {contact.hours}
            </p>
          </div>
          <ContactForm />
        </div>
      </section>
    </SiteFrame>
  );
}

