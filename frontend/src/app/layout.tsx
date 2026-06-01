import type { Metadata } from "next";
import "./globals.css";
import { inter, playfair } from "./fonts";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://www.thalmaxnurseregistry.com",
  ),
  title: {
    default: "Thalmax Nurse Registry",
    template: "%s | Thalmax Nurse Registry",
  },
  description:
    "AHCA-licensed skilled nurse registry serving Palm Beach, St. Lucie, Martin, Indian River, and Okeechobee counties. RNs, LPNs, CNAs, and HHAs available for healthcare facilities and private homecare.",
  openGraph: {
    title: "Thalmax Nurse Registry",
    description:
      "Florida-licensed skilled nurse registry serving healthcare facilities, families, and nursing professionals across the Treasure Coast.",
    images: ["/images/brand/thalmax-logo.svg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${playfair.variable}`}>
        <a className="skip-link" href="#main">
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
