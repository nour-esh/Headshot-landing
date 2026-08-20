import { Cpu, Gauge, Wifi, ChevronRight } from "lucide-react";
import type { SpecStat } from "../types";

const SPECS: (SpecStat & { icon: React.ComponentType<{ size?: number }> })[] = [
  { label: "GPU", value: "RTX 5060", icon: Cpu },
  { label: "Refresh Rate", value: "240Hz", icon: Gauge },
  { label: "Latency", value: "Lag-free", icon: Wifi },
];

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="container hero__inner">
        <div className="hero__copy">
          <p className="eyebrow">24-hour gaming lounge</p>
          <h1 className="hero__title">
            Play at full power.
            <br />
            Every seat, every hour.
          </h1>
          <p className="hero__subtitle">
            Headshot is built for players who don't wait. Top-tier
            hardware, a wired connection tuned for zero lag, and doors
            that never close.
          </p>

          <ul className="hero__specs" aria-label="Station specifications">
            {SPECS.map(({ label, value, icon: Icon }) => (
              <li key={label} className="hero__spec">
                <Icon size={18} />
                <div>
                  <span className="hero__spec-value">{value}</span>
                  <span className="hero__spec-label">{label}</span>
                </div>
              </li>
            ))}
          </ul>

          <a href="#pricing" className="hero__cta">
            Book a Seat
            <ChevronRight size={18} />
          </a>
        </div>

        <div className="hero__media">
          <img
            src="https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=1200&auto=format&fit=crop"
            alt="Gaming station with a high-refresh-rate monitor mid-session"
            loading="eager"
          />
          <div className="hero__media-glow" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
