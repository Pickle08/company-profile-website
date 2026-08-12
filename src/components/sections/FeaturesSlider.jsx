import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import slideImg from "../../assets/codex/about/dd.webp";

const slides = [
    {
        index: "01",
        title: "Innovation Rooted in Tradition",
        description:
            "A balanced dialogue between heritage craftsmanship and forward-thinking design that defines every structure we create.",
    },
    {
        index: "02",
        title: "Crafting Spaces That Tell a Story",
        description:
            "Every floor plan, material and silhouette is composed to express the narrative of the people who live and work within it.",
    },
    {
        index: "03",
        title: "The Art of Structural Precision",
        description:
            "Engineering rigor applied with an artist's eye — where every joint, line and load is resolved with quiet confidence.",
    },
    {
        index: "04",
        title: "Where Vision Meets Concrete Reality",
        description:
            "We translate ambitious ideas into buildable, enduring architecture that performs beautifully for decades.",
    },
    {
        index: "05",
        title: "Minimalist Form, Maximum Function",
        description:
            "Restrained design language that maximizes light, space and everyday usability without compromising on elegance.",
    },
];

function FeaturesSlider() {
    const [current, setCurrent] = useState(0);
    const total = slides.length;

    const next = () => setCurrent((prev) => (prev + 1) % total);
    const prev = () => setCurrent((prev) => (prev - 1 + total) % total);

    useEffect(() => {
        const timer = setInterval(
            () => setCurrent((prev) => (prev + 1) % total),
            6000
        );
        return () => clearInterval(timer);
    }, [total]);

    const active = slides[current];

    return (
        <section className="bg-neutral-50 py-24">
            <div className="max-w-7xl mx-auto px-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    {/* Slide content */}
                    <div className="relative min-h-[320px]">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={current}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -20 }}
                                transition={{ duration: 0.5, ease: "easeOut" }}>
                                <p className="text-xs uppercase tracking-widest text-accent mb-6">
                                    Why codex.project
                                </p>
                                <h2 className="text-4xl md:text-6xl font-bold leading-tight mb-8">
                                    {active.title}
                                </h2>
                                <p className="text-body-gray leading-relaxed max-w-md mb-12">
                                    {active.description}
                                </p>

                                <div className="flex items-center gap-4">
                                    <button
                                        onClick={prev}
                                        aria-label="Previous feature"
                                        className="w-12 h-12 border border-border-light flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-colors">
                                        <svg
                                            width="16"
                                            height="16"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="2">
                                            <path
                                                d="M11 3L4 9l7 6"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                            />
                                        </svg>
                                    </button>
                                    <button
                                        onClick={next}
                                        aria-label="Next feature"
                                        className="w-12 h-12 border border-border-light flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-colors">
                                        <svg
                                            width="16"
                                            height="16"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="2">
                                            <path
                                                d="M7 3l7 6-7 6"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                            />
                                        </svg>
                                    </button>
                                    <span className="text-sm text-body-gray ml-2">
                                        {active.index} / 0{total}
                                    </span>
                                </div>
                            </motion.div>
                        </AnimatePresence>

                        {/* Dots */}
                        <div className="flex gap-2 mt-10">
                            {slides.map((_, i) => (
                                <button
                                    key={i}
                                    onClick={() => setCurrent(i)}
                                    aria-label={`Go to feature ${i + 1}`}
                                    className={`h-1 transition-all duration-300 ${
                                        i === current
                                            ? "w-8 bg-accent"
                                            : "w-4 bg-neutral-300 hover:bg-neutral-400"
                                    }`}
                                />
                            ))}
                        </div>
                    </div>

                    {/* Slide image */}
                    <div className="relative">
                        <div className="aspect-[4/3] bg-primary overflow-hidden">
                            <motion.img
                                src={slideImg}
                                alt="Architectural design board"
                                className="w-full h-full object-cover"
                                initial={{ filter: "blur(10px)", opacity: 0.5 }}
                                whileInView={{ filter: "blur(0px)", opacity: 1 }}
                                viewport={{ once: true, amount: 0.3 }}
                                transition={{ duration: 1, ease: "easeOut" }}
                            />
                        </div>
                        <div className="absolute -bottom-6 -left-6 bg-white border border-border-light px-6 py-4 hidden md:block">
                            <p className="text-4xl font-heading font-bold text-primary">
                                {active.index}
                            </p>
                            <p className="text-xs uppercase tracking-widest text-body-gray mt-1">
                                / 0{total} Step
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default FeaturesSlider;
