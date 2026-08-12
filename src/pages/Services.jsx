import PageHero from "../components/ui/PageHero";
import { Reveal } from "../components/ui/Reveal";
import iconLandscape from "../assets/codex/services/sv1.svg";
import iconArchitectural from "../assets/codex/services/sv2.svg";
import iconInterior from "../assets/codex/services/sv3.svg";
import iconRenovation from "../assets/codex/services/sv4.svg";

const services = [
    {
        title: "Landscape Architecture",
        description:
            "Landscape architecture is the practice of designing outdoor environments that balance natural beauty with practical functionality. It combines planting, hardscape elements and water features.",
        icon: iconLandscape,
    },
    {
        title: "Architectural Design",
        description:
            "Architectural design is the process of transforming ideas into functional and visually striking buildings that meet modern living standards. Architects carefully consider space planning, structural integrity, materials, and environmental impact to create designs that are both timeless and highly efficient.",
        icon: iconArchitectural,
    },
    {
        title: "Interior Design",
        description:
            "Interior design is the art and science of enhancing interior spaces to create comfortable, elegant, and functional environments. Designers thoughtfully select layouts, materials, colors, lighting, and furnishings to reflect each client's lifestyle while maximizing the beauty and usability of every room.",
        icon: iconInterior,
    },
    {
        title: "Residential Renovation",
        description:
            "The art and science of enhancing the interiors of a space to create a more aesthetically pleasing and functional environment. We work with both residential and commercial spaces, focusing on every element of the build.",
        icon: iconRenovation,
    },
];

function Services() {
    return (
        <>
            <PageHero
                eyebrow="Our Services"
                title="Shaping Spaces, Creating Experiences"
                description="From minimalist residences to complex urban landscapes — we deliver architecture and interior design that inspires, functions, and endures."
            />

            <section className="bg-white py-24">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {services.map((service, i) => (
                            <Reveal
                                key={service.title}
                                delay={(i % 2) * 0.12}
                                className="border border-border-light p-10 flex flex-col group hover:border-accent transition-colors">
                                <div className="w-16 h-16 bg-primary text-white flex items-center justify-center mb-6 group-hover:bg-accent transition-colors">
                                    <img
                                        src={service.icon}
                                        alt=""
                                        className="w-8 h-8"
                                    />
                                </div>

                                <h2 className="text-2xl font-heading font-semibold text-primary mb-4">
                                    {service.title}
                                </h2>
                                <p className="text-body-gray leading-relaxed">
                                    {service.description}
                                </p>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}

export default Services;
