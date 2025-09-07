import AboutSection from "./AboutSection";
import ContactAndTestimonials from "./ContactAndTestimonials";
import HeroSection from "./HeroSection";
import ServicesSection from "./ServicesSection";
import TileGroutSection from "./TileGroutSection";
import WhyChooseUsSection from "./WhyChooseUsSection";

const Homepage = () => {
  return (
    <div >
      <>
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <WhyChooseUsSection />
        <TileGroutSection />
        <ContactAndTestimonials/>
      </>
    </div>
  );
};

export default Homepage;
