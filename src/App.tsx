import Seo from "./components/Seo";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Pricing from "./components/Pricing";
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

import "./components/Navbar.css";
import "./components/Hero.css";
import "./components/Pricing.css";
import "./components/About.css";
import "./components/Contact.css";
import "./components/Footer.css";

export default function App() {
  return (
    <>
      <Seo />
      <Navbar />
      <main>
        <Hero />
        <Pricing />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
