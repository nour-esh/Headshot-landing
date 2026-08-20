import { Mail, MapPin, Phone } from "lucide-react";

// NOTE: Phone and email are placeholders per CLAUDE.md — no real contact
// details were provided by the client. Location IS a real, client-confirmed
// area (Qudsaya, Damascus, near Al-Ahmad Pharmacy) and drives the map embed.
const CONTACT_ITEMS = [
  {
    icon: Phone,
    label: "Phone",
    value: "+1 (000) 000-0000",
  },
  {
    icon: Mail,
    label: "Email",
    value: "hello@headshot.gg",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Qudsaya, Damascus — near Al-Ahmad Pharmacy",
  },
];

const MAP_QUERY = encodeURIComponent(
  "Al-Ahmad Pharmacy, Qudsaya, Damascus, Syria"
);
const MAP_EMBED_SRC = `https://www.google.com/maps?q=${MAP_QUERY}&output=embed`;
const MAP_DIRECTIONS_HREF = `https://www.google.com/maps/search/?api=1&query=${MAP_QUERY}`;

export default function Contact() {
  return (
    <section id="contact" className="section contact">
      <div className="container">
        <p className="eyebrow">Contact us</p>
        <h2 className="section-title">Come find your seat</h2>
        <p className="section-lead">
          Questions about group bookings, tournaments, or just want to
          check seat availability? Reach out any time — we're always
          open.
        </p>

        <div className="contact__layout">
          <div className="contact__grid">
            {CONTACT_ITEMS.map(({ icon: Icon, label, value }) => (
              <div key={label} className="contact__item">
                <Icon size={20} />
                <div>
                  <span className="contact__label">{label}</span>
                  <span className="contact__value">{value}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="contact__map">
            <iframe
              title="Headshot location map — Qudsaya, Damascus"
              src={MAP_EMBED_SRC}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
            <a
              href={MAP_DIRECTIONS_HREF}
              target="_blank"
              rel="noopener noreferrer"
              className="contact__directions"
            >
              <MapPin size={16} />
              Get Directions
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
