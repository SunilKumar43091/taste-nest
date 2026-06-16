
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import AboutSection from "./components/AboutSection";
import CategoryTabs from "./components/CategoryTabs";
import BBQSection from "./components/BBQSection";
import MenuSection from "./components/MenuSection";
import Reserve from "./components/Reserve";
import Featured from "./components/Featured";
import Testimonial from "./components/Testimonial";
import Footer from "./components/Footer";
import Experts from "./components/Experts";

export default function Home() {
  return (
  <>
  <Navbar/>
  <Hero/>
  <AboutSection/>
  <CategoryTabs/>
  <BBQSection/>
  <MenuSection/>
  <Reserve/>
  <Featured/>
  <Testimonial/>
  <Experts/>
  <Footer/>
  </>
  );
}
