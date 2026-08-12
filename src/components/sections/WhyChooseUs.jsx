import { Link } from "react-router-dom";
import { Reveal, RevealImage } from "../ui/Reveal";
import featuredImg from "../../assets/codex/why/sv5.webp";

const stats = [
    { value: "38", suffix: "+", label: "Expert Architects" },
    { value: "99", suffix: "%", label: "Client Retention" },
    { value: "2,638", suffix: "+", label: "Completed Projects" },
    { value: "31", suffix: "", label: "International Awards" },
];

const valueProps = [
    {
        title: "Creative Ideas",
        description:
            "Turning abstract visions into iconic structures through artistic precision and innovation.",
    },
    {
        title: "High Efficiency",
        description:
            "Optimizing project timelines using modular workflows to ensure high-performance delivery.",
    },
    {
        title: "Best Solution",
        description:
            "Delivering tailored designs that balance aesthetic elegance with functional integrity.",
    },
];

function WhyChooseUs() {
    return (
        <section className="bg-primary text-white">
            <div className="max-w-7xl mx-auto px-6 pt-20 pb-0">
                {/* Header */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10 pb-16">
                    <Reveal>
                        <p className="text-xs uppercase tracking-widest text-accent mb-4">
                            Why Choose Us?
                        </p>
                        <h2 className="text-4xl md:text-5xl font-heading font-bold text-white leading-tight">
                            Where Structural Precision Meets Aesthetic
                            Excellence
                        </h2>
                    </Reveal>

                    <Reveal delay={0.15} className="flex items-end">
                        <p className="text-neutral-400 leading-relaxed">
                            We're a small team, but we stand out from the crowd.
                            Our commitment is to develop a long-lasting
                            relationship with all of our clients, by providing a
                            full set of robust drawings and durable results.
                        </p>
                    </Reveal>
                </div>
            </div>

            {/* Stats bar */}
            <div className="border-t border-white/10 grid grid-cols-2 md:grid-cols-5">
                {stats.slice(0, 2).map((stat, i) => (
                    <Reveal
                        key={stat.label}
                        delay={i * 0.12}
                        className="border-r border-white/10 px-6 py-10 text-center">
                        <p className="text-4xl md:text-5xl font-heading font-bold text-white">
                            {stat.value}
                            <span className="text-accent">{stat.suffix}</span>
                        </p>
                        <p className="text-sm text-neutral-400 mt-2">
                            {stat.label}
                        </p>
                    </Reveal>
                ))}

                {/* CTA box */}
                <Reveal delay={0.25} className="col-span-2 md:col-span-1">
                    <Link
                        to="/contact"
                        className="bg-white text-primary flex flex-col items-center justify-center text-center w-full h-full px-6 py-10 hover:bg-accent hover:text-white transition-colors">
                        <span className="font-heading font-semibold">
                            Let's Talk
                        </span>
                        <span className="font-heading font-semibold">
                            Your Plans!
                        </span>
                    </Link>
                </Reveal>

                {stats.slice(2, 4).map((stat, i) => (
                    <Reveal
                        key={stat.label}
                        delay={0.37 + i * 0.12}
                        className="border-l border-white/10 px-6 py-10 text-center">
                        <p className="text-4xl md:text-5xl font-heading font-bold text-white">
                            {stat.value}
                            <span className="text-accent">{stat.suffix}</span>
                        </p>
                        <p className="text-sm text-neutral-400 mt-2">
                            {stat.label}
                        </p>
                    </Reveal>
                ))}
            </div>

            {/* Featured image */}
            <div className="w-full">
                <RevealImage
                    src={featuredImg}
                    alt="Elevated concrete and wood building"
                    className="w-full h-[50vh] object-cover"
                />
            </div>

            {/* Value props */}
            <div className="bg-white text-primary">
                <div className="max-w-7xl mx-auto px-6 py-16">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-10 text-center">
                        {valueProps.map((prop, i) => (
                            <Reveal key={prop.title} delay={i * 0.12}>
                                <h3 className="text-xl font-heading font-semibold mb-3">
                                    {prop.title}
                                </h3>
                                <p className="text-sm text-body-gray leading-relaxed">
                                    {prop.description}
                                </p>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

export default WhyChooseUs;
