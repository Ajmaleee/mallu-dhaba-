import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import MenuShowcase from "./components/MenuShowcase";
import Story from "./components/Story";
import Reviews from "./components/Reviews";
import Gallery from "./components/Gallery";
import Reservation from "./components/Reservation";
import FAQ from "./components/FAQ";
import LocationContact from "./components/LocationContact";
import Footer from "./components/Footer";
import "./styles.css";

export default function App() {
  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <Nav />
      <main id="main">
        <Hero />
        <Marquee />
        <MenuShowcase />
        <Story />
        <Reviews />
        <Gallery />
        <Reservation />
        <FAQ />
        <LocationContact />
      </main>
      <Footer />
    </>
  );
}
