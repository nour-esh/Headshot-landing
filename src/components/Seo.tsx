import { Helmet } from "react-helmet-async";

export default function Seo() {
  return (
    <Helmet>
      <title>Headshot — 24/7 PC Gaming Lounge | RTX 5060 · 240Hz</title>
      <meta
        name="description"
        content="Headshot is a 24-hour PC gaming lounge with RTX 5060 GPUs, lag-free fast internet, and 240Hz monitors. Book a seat and play at full power, any hour of the day."
      />
      <meta
        name="keywords"
        content="gaming lounge, PC cafe, RTX 5060, 240Hz gaming, 24 hour gaming cafe, esports lounge"
      />
      <meta
        property="og:title"
        content="Headshot — 24/7 PC Gaming Lounge"
      />
      <meta
        property="og:description"
        content="RTX 5060 GPUs, fast lag-free internet, 240Hz monitors. Open 24 hours."
      />
      <meta property="og:type" content="website" />
      <meta name="robots" content="index, follow" />
      <html lang="en" />
    </Helmet>
  );
}
