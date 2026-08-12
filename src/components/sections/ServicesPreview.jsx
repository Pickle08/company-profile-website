import { Link } from "react-router-dom";
import { Reveal } from "../ui/Reveal";
import iconLandscape from "../../assets/codex/services/sv1.svg";
import iconArchitectural from "../../assets/codex/services/sv2.svg";
import iconInterior from "../../assets/codex/services/sv3.svg";
import iconRenovation from "../../assets/codex/services/sv4.svg";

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
            "Architectural design is the process of transforming ideas into functional and visually striking buildings that meet modern living standards with timeless efficiency.",
        icon: iconArchitectural,
    },
    {
        title: "Interior Design",
        description:
            "Interior design is the art and science of enhancing interior spaces to create comfortable, elegant, and functional environments that reflect each client's lifestyle.",
        icon: iconInterior,
    },
    {
        title: "Residential Renovation",
        description:
            "The art and science of enhancing the interiors of a space to create a more aesthetically pleasing and functional environment for both residential and commercial projects.",
        icon: iconRenovation,
    },
];

function ServicesPreview() {
    return (
        <section id="services" className="bg-white py-24">
            <div className="max-w-7xl mx-auto px-6">
                {/* Header */}
                <Reveal className="mb-16">
                    <p className="text-xs uppercase tracking-widest text-accent mb-4">
                        Architectural Services
                    </p>
                    <h2 className="text-4xl md:text-5xl font-bold text-primary max-w-2xl leading-tight">
                        Shaping Spaces, Creating Experiences
                    </h2>
                </Reveal>

                {/* Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-border-light">
                    {services.map((service, i) => (
                        <Reveal
                            key={service.title}
                            delay={i * 0.12}
                            className="border-r border-b border-border-light p-8 flex flex-col group">
                            <div className="w-14 h-14 bg-primary text-white flex items-center justify-center mb-6 group-hover:bg-accent transition-colors">
                                <img
                                    src={service.icon}
                                    alt=""
                                    className="w-7 h-7"
                                />
                            </div>

                            <h3 className="text-xl font-heading font-semibold text-primary mb-3">
                                {service.title}
                            </h3>

                            <p className="text-sm text-body-gray leading-relaxed mb-8 flex-1">
                                {service.description}
                            </p>

                            <Link
                                to="/services"
                                className="inline-flex items-center justify-between border border-border-light text-xs font-semibold tracking-wide text-primary px-5 py-4 hover:bg-primary hover:text-white transition-colors">
                                READ MORE DETAIL
                                <svg
                                    width="14"
                                    height="14"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    className="ml-2">
                                    <path
                                        d="M2 7h10M8 3l4 4-4 4"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />
                                </svg>
                            </Link>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default ServicesPreview;
