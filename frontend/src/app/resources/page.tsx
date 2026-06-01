import { Metadata } from "next";
import { SiteFrame } from "@/components/thalmax/SiteFrame";
import { SectionHeader } from "@/components/thalmax/Primitives";

export const metadata: Metadata = {
  title: "Resources",
  description:
    "Guides about Florida nurse registries, per-diem nursing, and the difference between registries and home health agencies.",
};

const articles = [
  {
    title: "Understanding Florida's Nurse Registry Model",
    body: "A Florida nurse registry facilitates referrals of independent contractors. The distinction matters because the registry verifies credentials and maintains administrative records while the contractor-client relationship governs care delivery.",
  },
  {
    title: "Per-Diem Nursing on the Treasure Coast",
    body: "Per-diem nursing can offer schedule control, fast pay, and a local relationship with facilities and families. Contractors should understand 1099 status, documentation requirements, and licensure responsibilities before accepting referrals.",
  },
  {
    title: "Nurse Registry vs. Home Health Agency in Florida",
    body: "A home health agency may employ and supervise clinical care. A registry does not. Thalmax is a licensed nurse registry, meaning it facilitates referrals and maintains compliance documentation without directing clinical practice.",
  },
];

export default function ResourcesPage() {
  return (
    <SiteFrame>
      <section className="section limestone">
        <div className="container">
          <SectionHeader
            body="Seed content for launch. These can become full 800-1200 word SEO articles as the site grows."
            eyebrow="Resources"
            title="Guides for facilities, families, and nurses."
          />
          <div className="article-list">
            {articles.map((article) => (
              <article className="card article-card" key={article.title}>
                <h2>{article.title}</h2>
                <p>{article.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </SiteFrame>
  );
}

