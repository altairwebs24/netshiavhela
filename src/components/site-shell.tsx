import { useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, MapPin, Menu, Phone, X } from "lucide-react";

import { Button } from "@/components/ui/button";

export const BUSINESS_NAME = "Netshiavhela Trading and Projects (Pty) Ltd";
export const DISPLAY_NAME = "Netshiavhela";
export const PRIMARY_PHONE = "+27 60 724 1755";
export const SECONDARY_PHONE = "+27 79 654 6647";
export const WHATSAPP_PHONE = "27607241755";
export const BUSINESS_ADDRESS = "Stand No. 317, Tshilapfene Village, Limpopo";

const navigation = [
  { label: "Home", to: "/" },
  { label: "Services", to: "/services" },
  { label: "Our work", to: "/projects" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
] as const;

export function BrandLockup({ footer = false }: { footer?: boolean }) {
  return (
    <Link to="/" className={`brand-lockup${footer ? " footer-brand" : ""}`} aria-label={BUSINESS_NAME}>
      <span className="brand-name">{DISPLAY_NAME}</span>
      <span className="brand-caption">Trading &amp; Projects</span>
    </Link>
  );
}

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="site-container site-header-inner">
        <BrandLockup />
        <nav className={`primary-nav${menuOpen ? " is-open" : ""}`} aria-label="Main navigation">
          {navigation.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="nav-link"
              activeProps={{ className: "nav-link nav-link-active" }}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <Button asChild className="site-btn btn-citrus header-quote">
          <Link to="/contact">
            Request a quote <ArrowUpRight aria-hidden="true" />
          </Link>
        </Button>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="menu-toggle"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </Button>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-container footer-main">
        <div>
          <BrandLockup footer />
          <p className="footer-copy">
            Build your dream. We bring it to life. Thoughtful construction and renovation, rooted in
            quality workmanship.
          </p>
        </div>
        <div className="footer-column">
          <h2>Explore</h2>
          {navigation.slice(1).map((item) => (
            <Link key={item.to} to={item.to}>
              {item.label}
            </Link>
          ))}
        </div>
        <div className="footer-column">
          <h2>Speak with us</h2>
          <a href="tel:+27607241755">{PRIMARY_PHONE}</a>
          <a href="tel:+27796546647">{SECONDARY_PHONE}</a>
          <a href={`https://wa.me/${WHATSAPP_PHONE}`} target="_blank" rel="noreferrer">
            WhatsApp us <ArrowRight aria-hidden="true" />
          </a>
          <p>{BUSINESS_ADDRESS}</p>
        </div>
      </div>
      <div className="site-container footer-bottom">
        <p>© {new Date().getFullYear()} {BUSINESS_NAME}</p>
        <p className="footer-location">Tshilapfene Village · Limpopo · South Africa</p>
      </div>
    </footer>
  );
}

export function PageFrame({ children }: { children: ReactNode }) {
  return (
    <div className="site-frame">
      <SiteHeader />
      <main>{children}</main>
      <SiteFooter />
    </div>
  );
}

export function PageEyebrow({ children }: { children: ReactNode }) {
  return <p className="eyebrow">{children}</p>;
}

export function PhoneLink({ children = "Call us" }: { children?: ReactNode }) {
  return (
    <a className="text-link" href="tel:+27607241755">
      <Phone aria-hidden="true" />
      {children}
      <ArrowRight aria-hidden="true" />
    </a>
  );
}

export function AddressMark() {
  return <MapPin aria-hidden="true" />;
}