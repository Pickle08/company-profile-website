import { Reveal, RevealImage } from "../ui/Reveal";
import step1Img from "../../assets/codex/process/ab7.webp";
import step2Img from "../../assets/codex/process/ab8.webp";
import step3Img from "../../assets/codex/process/ab9.webp";
import playIcon from "../../assets/codex/process/play.svg";

const steps = [
    {
        step: "STEP 01",
        title: "Concept Research",
        description:
            "We begin by immersing ourselves in your unique vision and the site's natural context. This stage is dedicated to exploring innovative ideas that define the project's future narrative.",
        image: step1Img,
        imageFirst: true,
    },
    {
        step: "STEP 02",
        title: "Strategic Blueprint",
        description:
            "Our team develops comprehensive architectural drawings that balance aesthetic elegance with structural integrity, ensuring every modular detail is calculated for long-term performance.",
        image: step2Img,
        imageFirst: false,
    },
    {
        step: "STEP 03",
        title: "Tech & Materials",
        description:
            "We integrate state-of-the-art engineering with carefully selected sustainable materials. This ensures your project is not only visually iconic but also energy-efficient.",
        image: step3Img,
        imageFirst: true,
        withPlayButton: true,
    },
];

function OurProcess() {
    return (
        <section className="bg-white py-24">
            <div className="max-w-7xl mx-auto px-6">
                {/* Header */}
                <Reveal className="text-center mb-20">
                    <p className="text-xs uppercase tracking-widest text-accent mb-4">
                        Our Process
                    </p>
                    <h2 className="text-4xl md:text-5xl font-bold text-primary max-w-2xl mx-auto leading-tight">
                        From Abstract Sketches to Concrete Realities
                    </h2>
                </Reveal>

                {/* Timeline */}
                <div className="relative">
                    {/* Vertical line */}
                    <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-border-light -translate-x-1/2" />

                    <div className="flex flex-col gap-20">
                        {steps.map((item, i) => (
                            <div
                                key={item.step}
                                className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
                                <RevealImage
                                    src={item.image}
                                    alt={item.title}
                                    delay={i * 0.05}
                                    className={`aspect-[4/3] bg-neutral-100 object-cover w-full ${
                                        item.imageFirst ? "" : "order-1 md:order-2"
                                    }`}
                                />
                                <Reveal
                                    delay={0.15}
                                    className={`${
                                        item.imageFirst
                                            ? "md:pl-10"
                                            : "md:pr-10 order-2 md:order-1"
                                    }`}>
                                    <span className="inline-block bg-accent text-white text-xs font-semibold tracking-widest px-4 py-2 mb-6">
                                        {item.step}
                                    </span>
                                    <h3 className="text-2xl font-heading font-semibold text-primary mb-4">
                                        {item.title}
                                    </h3>
                                    <p className="text-body-gray leading-relaxed max-w-md">
                                        {item.description}
                                    </p>

                                    {item.withPlayButton && (
                                        <button
                                            aria-label="Play video"
                                            className="mt-10 w-20 h-20 border border-border-light flex items-center justify-center text-primary hover:bg-primary hover:text-white hover:border-primary transition-colors group">
                                            <img
                                                src={playIcon}
                                                alt=""
                                                className="w-5 h-5 group-hover:invert transition"
                                            />
                                        </button>
                                    )}
                                </Reveal>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

export default OurProcess;
