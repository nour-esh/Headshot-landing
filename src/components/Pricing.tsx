import { Check } from "lucide-react";
import type { PricingPlan } from "../types";

// NOTE: Prices are placeholder/dummy figures per CLAUDE.md — client gave
// no real pricing. Plausible for the category, not claimed as final.
const PLANS: PricingPlan[] = [
  {
    id: "hourly",
    name: "Hourly",
    price: "$4",
    billingNote: "per hour",
    description: "Drop in whenever. No commitment, pay for the time you play.",
    features: [
      "RTX 5060 station",
      "240Hz monitor",
      "Lag-free wired internet",
      "Available 24/7",
    ],
  },
  {
    id: "day-pass",
    name: "Day Pass",
    price: "$18",
    billingNote: "per 24 hours",
    description: "One flat rate for a full day of uninterrupted play.",
    features: [
      "Everything in Hourly",
      "Unlimited session length",
      "Reserved seat priority",
      "Free drink refills",
    ],
    highlighted: true,
  },
  {
    id: "monthly",
    name: "Monthly",
    price: "$120",
    billingNote: "per month",
    description: "For regulars who want their seat waiting for them.",
    features: [
      "Everything in Day Pass",
      "Locker for peripherals",
      "Member-only tournaments",
      "10% off snacks & drinks",
    ],
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="section pricing">
      <div className="container">
        <p className="eyebrow">Pricing</p>
        <h2 className="section-title">Simple rates, no surprises</h2>
        <p className="section-lead">
          Pick what fits your session. Every plan runs on the same RTX
          5060 stations with 240Hz monitors and a lag-free connection.
        </p>

        <div className="pricing__grid">
          {PLANS.map((plan) => (
            <article
              key={plan.id}
              className={`pricing__card${
                plan.highlighted ? " pricing__card--highlighted" : ""
              }`}
            >
              {plan.highlighted && (
                <span className="pricing__badge">Most popular</span>
              )}
              <h3 className="pricing__name">{plan.name}</h3>
              <p className="pricing__price">
                {plan.price}
                <span>{plan.billingNote}</span>
              </p>
              <p className="pricing__description">{plan.description}</p>
              <ul className="pricing__features">
                {plan.features.map((feature) => (
                  <li key={feature}>
                    <Check size={16} />
                    {feature}
                  </li>
                ))}
              </ul>
              <a href="#contact" className="pricing__cta">
                Choose {plan.name}
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
