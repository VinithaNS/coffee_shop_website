import Contact from "../components/Contact/Contact";
import Gallery from "../components/Gallery/Gallery";
import Testimonials from "../components/Testimonials/Testimonials";
import About from "../../src/components/About/About";
import Features from "../../src/components/Features/Feature";
import Hero from "../../src/components/Hero/Hero";
import Menu from "../../src/components/Menu/Menu";
function Home() {
  return (
    <>
      <Hero />
      <About />
      <Menu />
      <Features />
      <Gallery />
      <Testimonials />
      <Contact />
    </>
  );
}

export default Home;
