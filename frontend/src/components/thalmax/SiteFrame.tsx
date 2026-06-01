import { Footer } from "./Footer";
import { Navbar } from "./Navbar";

export function SiteFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="site-shell">
      <Navbar />
      <main id="main">{children}</main>
      <Footer />
    </div>
  );
}

