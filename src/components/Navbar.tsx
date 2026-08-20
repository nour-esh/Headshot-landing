import { useState } from "react";
import { Crosshair, Menu, X } from "lucide-react";
import type { NavLink } from "../types";

const NAV_LINKS: NavLink[] = [
  { label: "Home", href: "#home" },
  { label: "Pricing", href: "#pricing" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => setIsOpen(false);

  return (
    <header className="navbar">
      <div className="navbar__inner container">
        <a href="#home" className="navbar__logo" onClick={closeMenu}>
          <Crosshair size={22} strokeWidth={2.25} aria-hidden="true" />
          <span>HEADSHOT</span>
        </a>

        <nav className="navbar__links navbar__links--desktop" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <a href="#pricing" className="navbar__cta navbar__cta--desktop">
          Book a Seat
        </a>

        <button
          className="navbar__toggle"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
        >
          {isOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {isOpen && (
        <nav
          id="mobile-menu"
          className="navbar__links navbar__links--mobile"
          aria-label="Mobile primary"
        >
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} onClick={closeMenu}>
              {link.label}
            </a>
          ))}
          <a href="#pricing" className="navbar__cta" onClick={closeMenu}>
            Book a Seat
          </a>
        </nav>
      )}
    </header>
  );
}
