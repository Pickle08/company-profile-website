import { Link } from "react-router-dom";
import PageHero from "../components/ui/PageHero";
import { Reveal, RevealImage } from "../components/ui/Reveal";
import approachImg from "../assets/codex/hero/h2.webp";
import ceoImg from "../assets/codex/about/ceo.webp";

const values = [
    {
        title: "Minimalist Philosophy",
        description:
            "Restrained minimalism, unusual materials, ascetic shapes and colors define our signature approach to every space.",
    },
    {
        title: "Functionality First",
        description:
            "Every design decision is measured against real human experience — light, flow, and everyday usability.",
    },
    {
        title: "Timeless Materials",
        description:
            "We select durable, sustainable materials that age gracefully and preserve structural integrity for decades.",
    },
];

function About() {
    return (
        <>
            <PageHero
                eyebrow="About Us"
                title="Innovation Rooted in Tradition"
                description="Founded in 2011, codex.project has grown into one of the most recognizable and extraordinary architecture studios — defined by ascetic shapes, minimalism, and a deep respect for tradition."
            />

            {/* Intro */}
            <section className="bg-white py-24">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start mb-20">
                        <Reveal>
                            <p className="text-xs uppercase tracking-widest text-accent mb-4">
                                Who We Are
                            </p>
                            <h2 className="text-4xl md:text-5xl font-bold text-primary leading-tight">
                                A Studio Built on Precision and Trust
                            </h2>
                        </Reveal>
                        <Reveal delay={0.15}>
                            <p className="text-body-gray leading-relaxed">
                                Restrained minimalism, unusual materials, ascetic
                                shapes and colors, functionality and space — all
                                this is associated with the codex.project Architects
                                studio. The studio was founded in 2011, during
                                this time it has become one of the most
                                recognizable and extraordinary.
                            </p>
                            <p className="text-body-gray leading-relaxed mt-4">
                                Our main task is to represent the minimalistic
                                approach of the interior and exterior design
                                studio, build the trust of potential clients,
                                and convince them to leave a request on the
                                website.
                            </p>
                        </Reveal>
                    </div>

                    {/* Quote */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
                        <RevealImage
                            src={approachImg}
                            alt="codex.project architecture project"
                            className="aspect-[4/3] md:aspect-auto w-full h-full object-cover"
                        />
                        <Reveal
                            delay={0.15}
                            className="bg-accent text-white p-10 flex flex-col justify-between">
                            <blockquote className="text-2xl md:text-3xl font-heading font-medium leading-snug">
                                "Great architecture is the perfect balance
                                between minimalist form and maximum human
                                experience."
                            </blockquote>
                            <div className="mt-10">
                                <div className="flex items-center gap-4 mb-8">
                                    <img
                                        src={ceoImg}
                                        alt="Alexander Sterling"
                                        className="w-14 h-14 rounded-full object-cover"
                                    />
                                    <div>
                                        <p className="text-sm font-semibold tracking-wide">
                                            Alexander Sterling
                                        </p>
                                        <p className="text-sm text-white/70">
                                            Founder & Principal Architect
                                        </p>
                                    </div>
                                </div>
                                <Link
                                    to="/team"
                                    className="block bg-white text-accent text-xs font-semibold tracking-wide px-6 py-4 text-center hover:bg-primary hover:text-white transition-colors">
                                    MEET OUR TEAM
                                </Link>
                            </div>
                        </Reveal>
                    </div>
                </div>
            </section>

            {/* Values */}
            <section className="bg-neutral-50 py-24">
                <div className="max-w-7xl mx-auto px-6">
                    <Reveal>
                        <p className="text-xs uppercase tracking-widest text-accent mb-4 text-center">
                            Our Values
                        </p>
                        <h2 className="text-4xl md:text-5xl font-bold text-primary text-center mb-16">
                            What Guides Every Project
                        </h2>
                    </Reveal>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                        {values.map((value, i) => (
                            <Reveal
                                key={value.title}
                                delay={i * 0.12}
                                className="bg-white border border-border-light p-10">
                                <h3 className="text-xl font-heading font-semibold text-primary mb-4">
                                    {value.title}
                                </h3>
                                <p className="text-sm text-body-gray leading-relaxed">
                                    {value.description}
                                </p>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}

export default About;
