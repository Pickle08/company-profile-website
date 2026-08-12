import PageHero from "../components/ui/PageHero";
import { Reveal } from "../components/ui/Reveal";
import port20 from "../assets/codex/projects/port20.webp";
import port19 from "../assets/codex/projects/port19.webp";
import port18 from "../assets/codex/projects/port18.webp";
import port17 from "../assets/codex/projects/port17.webp";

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

function Projects() {
    return (
        <>
            <PageHero
                eyebrow="Projects"
                title="Featured Projects"
                description="From minimalist residences to complex urban landscapes, discover how we shape spaces that inspire, function, and stand the test of time."
            />

            <section className="bg-white py-24">
                <div className="max-w-7xl mx-auto px-6">
                    {/* Category filter (decorative) */}
                    <div className="flex items-center gap-3 mb-12 pb-6 border-b border-border-light overflow-x-auto scrollbar-hide">
                        {["All", "Residential", "Commercial"].map((cat) => (
                            <button
                                key={cat}
                                className={`text-xs font-semibold tracking-widest px-5 py-3 transition-colors whitespace-nowrap ${
                                    cat === "All"
                                        ? "bg-primary text-white"
                                        : "border border-border-light text-body-gray hover:border-accent hover:text-accent"
                                }`}>
                                {cat}
                            </button>
                        ))}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                        {projects.map((project, i) => (
                            <Reveal key={project.title} delay={(i % 2) * 0.12}>
                                <div className="group">
                                    <div className="relative aspect-[4/3] bg-neutral-200 overflow-hidden">
                                        <img
                                            src={project.image}
                                            alt={project.title}
                                            className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                        />
                                        <span className="absolute top-4 left-4 bg-white text-primary text-xs font-semibold tracking-wide px-4 py-2">
                                            {project.category}
                                        </span>
                                    </div>

                                    <div className="flex items-start justify-between gap-4 mt-6">
                                        <div>
                                            <h2 className="text-xl font-heading font-semibold text-primary group-hover:text-accent transition-colors">
                                                {project.title}
                                            </h2>
                                            <p className="text-xs text-body-gray uppercase tracking-widest mt-1">
                                                {project.location}
                                            </p>
                                        </div>
                                        <div className="w-10 h-10 border border-border-light flex items-center justify-center text-primary group-hover:bg-accent group-hover:text-white group-hover:border-accent transition-colors flex-shrink-0">
                                            <svg
                                                width="14"
                                                height="14"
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
                                </div>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}

export default Projects;
