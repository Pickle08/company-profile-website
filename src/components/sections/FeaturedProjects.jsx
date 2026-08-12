import { Link } from "react-router-dom";
import { Reveal } from "../ui/Reveal";
import port20 from "../../assets/codex/projects/port20.webp";
import port19 from "../../assets/codex/projects/port19.webp";
import port18 from "../../assets/codex/projects/port18.webp";
import port17 from "../../assets/codex/projects/port17.webp";

const projects = [
    {
        title: "The Sterling Heritage Pavilion",
        location: "Melbourne, Australia",
        category: "Residential",
        image: port20,
    },
    {
        title: "Minimalist Glass Villa — North Slope",
        location: "Hobart, Australia",
        category: "Residential",
        image: port19,
    },
    {
        title: "Horizon Urban Masterplan",
        location: "Stockholm, Sweden",
        category: "Commercial",
        image: port18,
    },
    {
        title: "The Minimalist Concrete Oasis",
        location: "Sydney, Australia",
        category: "Commercial",
        image: port17,
    },
];

function FeaturedProjects() {
    return (
        <section id="projects" className="bg-white py-24">
            <div className="max-w-7xl mx-auto px-6">
                {/* Heading */}
                <Reveal>
                    <h2 className="text-center text-4xl sm:text-6xl md:text-8xl font-bold text-primary uppercase py-8 md:py-10 border-b border-border-light">
                        Featured Projects
                    </h2>
                </Reveal>

                {/* Subtext */}
                <Reveal delay={0.15}>
                    <p className="text-center text-body-gray max-w-2xl mx-auto mt-8 mb-16">
                        From minimalist residences to complex urban landscapes,
                        discover how we shape spaces that inspire, function, and
                        stand the test of time.
                    </p>
                </Reveal>

                {/* Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {projects.map((project, i) => (
                        <Reveal key={project.title} delay={i * 0.12}>
                            <Link to="/projects" className="group flex flex-col">
                                <div className="relative aspect-[4/5] bg-neutral-200 overflow-hidden">
                                    <img
                                        src={project.image}
                                        alt={project.title}
                                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                    />
                                    <span className="absolute top-4 left-4 bg-white text-primary text-xs font-semibold tracking-wide px-4 py-2">
                                        {project.category}
                                    </span>

                                    <div className="absolute bottom-4 right-4 w-10 h-10 bg-white text-primary flex items-center justify-center translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                                        <svg
                                            width="16"
                                            height="16"
                                            viewBox="0 0 14 14"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="1.5">
                                            <path
                                                d="M7 13V1M7 1L1.5 6.5M7 1L12.5 6.5"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                            />
                                        </svg>
                                    </div>
                                </div>

                                <h3 className="text-lg font-heading font-semibold text-primary mt-5 mb-1 group-hover:text-accent transition-colors">
                                    {project.title}
                                </h3>
                                <p className="text-xs text-body-gray uppercase tracking-widest">
                                    {project.location}
                                </p>
                            </Link>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default FeaturedProjects;
