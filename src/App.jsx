import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import TrustSection from "./components/TrustSection";
import StrategySection from "./components/StrategySection";
import PartnersSection from "./components/PartnersSection";
import BlogSection from "./components/BlogSection";
import TestimonialsSection from "./components/TestimonialsSection";
import FaqSection from "./components/FaqSection";
import FooterSection from "./components/FooterSection";

function App() {
  return (
    <>
      <Navbar />
      <Hero/>
      <TrustSection/>
      <StrategySection/>
      <PartnersSection/>
      <BlogSection/>
      <TestimonialsSection/> 
      <FaqSection/>
      <FooterSection/>
    </>
  );
}

export default App;