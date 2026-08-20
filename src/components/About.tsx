import { Clock, MonitorPlay, ShieldCheck } from "lucide-react";

// NOTE: Description is dummy/placeholder copy per CLAUDE.md — no real
// company history was provided by the client.
const POINTS = [
  {
    icon: Clock,
    title: "Always open",
    text: "Doors don't close here. Whether it's a 2am ranked session or a Sunday afternoon LAN with friends, a seat is ready.",
  },
  {
    icon: MonitorPlay,
    title: "Hardware that keeps up",
    text: "Every station runs an RTX 5060 paired with a 240Hz display, so the only thing slowing you down is your own reaction time.",
  },
  {
    icon: ShieldCheck,
    title: "Connection you can trust",
    text: "A dedicated fast line keeps ping low and matches steady, even during peak hours.",
  },
];

export default function About() {
  return (
    <section id="about" className="section about">
      <div className="container">
        <p className="eyebrow">About us</p>
        <h2 className="section-title">Built by players, for players</h2>
        <p className="section-lead">
          Headshot started as a simple idea: a place to play without
          compromise, open whenever the mood strikes. We kept the setup
          straightforward — great machines, a reliable connection, and a
          room that stays open around the clock.
        </p>

        <div className="about__grid">
          {POINTS.map(({ icon: Icon, title, text }) => (
            <div key={title} className="about__point">
              <Icon size={22} />
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
