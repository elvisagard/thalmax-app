"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { MenuIcon } from "./icons";
import { Logo } from "./Logo";
import { navItems } from "./data";

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="header-logo" href="/" aria-label="Thalmax home">
          <Logo />
        </Link>
        <nav className="desktop-nav" aria-label="Primary navigation">
          {navItems.map((item) => (
            <Link
              className={pathname === item.href ? "active" : ""}
              href={item.href}
              key={item.href}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="header-actions">
          <Link className="btn btn-primary" href="/request-staff">
            Request Staff
          </Link>
          <Link className="btn btn-outline" href="/apply">
            Apply Now
          </Link>
          <button
            aria-expanded={open}
            aria-label="Toggle navigation menu"
            className="mobile-menu-button"
            onClick={() => setOpen((value) => !value)}
            type="button"
          >
            <MenuIcon />
          </button>
        </div>
      </div>
      {open ? (
        <nav className="mobile-nav" aria-label="Mobile navigation">
          {navItems.map((item) => (
            <Link href={item.href} key={item.href} onClick={() => setOpen(false)}>
              {item.label}
            </Link>
          ))}
          <Link className="btn btn-primary" href="/request-staff">
            Request Staff
          </Link>
          <Link className="btn btn-green" href="/apply">
            Apply Now
          </Link>
        </nav>
      ) : null}
    </header>
  );
}

