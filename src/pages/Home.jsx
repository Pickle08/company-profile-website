import Hero from "../components/sections/Hero";
import FeaturesSlider from "../components/sections/FeaturesSlider";
import Approach from "../components/sections/Approach";
import ServicesPreview from "../components/sections/ServicesPreview";
import ImageShowcase from "../components/sections/ImageShowcase";
import FeaturedProjects from "../components/sections/FeaturedProjects";
import WhyChooseUs from "../components/sections/WhyChooseUs";
import OurProcess from "../components/sections/OurProcess";
import TeamPreview from "../components/sections/TeamPreview";
import Testimonials from "../components/sections/Testimonials";
import BlogPreview from "../components/sections/BlogPreview";
import LetsTalk from "../components/sections/LetsTalk";
import ClosingBanner from "../components/sections/ClosingBanner";

function Home() {
    return (
        <>
            <Hero />
            <FeaturesSlider />
            <Approach />
            <ServicesPreview />
            <ImageShowcase />
            <FeaturedProjects />
            <WhyChooseUs />
            <OurProcess />
            <TeamPreview />
            <Testimonials />
            <BlogPreview />
            <LetsTalk />
            <ClosingBanner />
        </>
    );
}

export default Home;
