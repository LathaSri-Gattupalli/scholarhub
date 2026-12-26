import Hero from "../components/Hero/Hero";
import Stats from "../components/Stats/Stats";
import FeaturedScholarships from "../components/FeaturedScholarships/FeaturedScholarships";
import WhyChoose from "../components/WhyChoose/WhyChoose";
import CTASection from "../components/CTASection/CTASection";

const Home = () => {
  return (
    <>
      <Hero />
      <Stats/>
      <FeaturedScholarships/>
      <WhyChoose/>
      <CTASection/>
    </>
  );
};

export default Home;