import { Crosshair, Instagram, Twitch, Twitter } from "lucide-react";

const YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <a href="#home" className="footer__logo">
          <Crosshair size={20} aria-hidden="true" />
          <span>HEADSHOT</span>
        </a>

        <nav className="footer__links" aria-label="Footer">
          <a href="#home">Home</a>
          <a href="#pricing">Pricing</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>

        <div className="footer__socials" aria-label="Social media">
          <a href="#" aria-label="Twitter">
            <Twitter size={18} />
          </a>
          <a href="#" aria-label="Instagram">
            <Instagram size={18} />
          </a>
          <a href="#" aria-label="Twitch">
            <Twitch size={18} />
          </a>
        </div>
      </div>

      <div className="container">
        <p className="footer__copy">
          © {YEAR} Headshot. Open 24 hours, every day.
        </p>
      </div>
    </footer>
  );
}
