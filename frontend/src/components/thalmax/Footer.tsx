import Link from "next/link";
import { contact, counties, navItems } from "./data";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Logo light />
          <p>Florida-Licensed Skilled Nurse Registry serving the Treasure Coast.</p>
        </div>
        <div>
          <h2>Quick Links</h2>
          <ul>
            {navItems.slice(1).map((item) => (
              <li key={item.href}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
            <li>
              <Link href="/apply">Apply Now</Link>
            </li>
            <li>
              <Link href="/request-staff">Request Staff</Link>
            </li>
          </ul>
        </div>
        <div>
          <h2>Contact</h2>
          <p>{contact.address}</p>
          <p>{contact.phone}</p>
          <p>{contact.emergencyPhone}</p>
          <p>{contact.hours}</p>
        </div>
        <div>
          <h2>Compliance</h2>
          <p>AHCA Licensed</p>
          <p>HIPAA-aligned practices</p>
          <p>Level 2 screening</p>
          <p>{counties.length}-county service area</p>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© 2026 Thalmax Nurse Registry, LLC</span>
        <span>
          <Link href="/privacy">Privacy Policy</Link> ·{" "}
          <Link href="/terms">Terms of Service</Link> · Disclaimer
        </span>
      </div>
    </footer>
  );
}

