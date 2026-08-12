import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Reveal } from "../ui/Reveal";
import harrisonImg from "../../assets/codex/testimonials/harrison.webp";
import michaelImg from "../../assets/codex/testimonials/michael.webp";
import starImg from "../../assets/codex/testimonials/star.webp";
import partner1 from "../../assets/codex/partners/p1.svg";
import partner2 from "../../assets/codex/partners/p2.svg";
import partner3 from "../../assets/codex/partners/p3.svg";
import partner4 from "../../assets/codex/partners/p4.svg";
import partner5 from "../../assets/codex/partners/p5.svg";
import partner6 from "../../assets/codex/partners/p6.svg";

const testimonials = [
    {
        quote:
            "Professionalism at its finest. The team delivered a modular workspace that perfectly balances aesthetic elegance with high-efficiency functionality for our entire staff.",
        name: "Harrison Reed",
        role: "Real Estate Developer",
        rating: 5,
        image: harrisonImg,
    },
    {
        quote:
            "Their creativity, precision, and professionalism exceeded our expectations. The completed project seamlessly combines modern aesthetics with practical functionality.",
        name: "Michael Anderson",
        role: "Business Owner",
        rating: 5,
        image: michaelImg,
    },
];

const clientLogos = [
    partner1,
    partner2,
    partner3,
    partner4,
    partner5,
    partner6,
];

function Testimonials() {
    const [current, setCurrent] = useState(0);

    const handlePrev = () => {
        setCurrent((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
    };

    const handleNext = () => {
        setCurrent((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
    };

    const active = testimonials[current];

    return (
        <section className="bg-primary text-white">
            <div className="max-w-7xl mx-auto px-6 py-24">
                {/* Header */}
                <Reveal>
                    <h2 className="text-center text-4xl sm:text-6xl md:text-8xl font-bold uppercase py-8 md:py-10 border-y border-white/10">
                        Testimonials
                    </h2>
                </Reveal>

                <Reveal delay={0.15}>
                    <p className="text-center text-sm text-neutral-400 mt-8 mb-16">
                        Trusted by{" "}
                        <span className="text-white font-semibold">2,368+</span>{" "}
                        Premium Home Owners
                    </p>
                </Reveal>

                {/* Testimonial content */}
                <div className="grid grid-cols-1 md:grid-cols-[auto_1fr] gap-10 items-start">
                    {/* Avatar + info */}
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={active.name}
                            className="flex items-center gap-4 md:flex-col md:items-start"
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 20 }}
                            transition={{ duration: 0.4, ease: "easeOut" }}>
                            <img
                                src={active.image}
                                alt={active.name}
                                className="w-16 h-16 rounded-full object-cover flex-shrink-0"
                            />
                            <div>
                                <p className="text-sm font-semibold tracking-wide">
                                    {active.name.toUpperCase()}
                                </p>
                                <p className="text-sm text-neutral-400">
                                    {active.role}
                                </p>
                                <div className="flex gap-1 mt-2">
                                    {Array.from({ length: active.rating }).map(
                                        (_, i) => (
                                            <img
                                                key={i}
                                                src={starImg}
                                                alt=""
                                                className="w-4 h-4"
                                            />
                                        )
                                    )}
                                </div>
                            </div>
                        </motion.div>
                    </AnimatePresence>

                    {/* Quote + navigation */}
                    <div>
                        <AnimatePresence mode="wait">
                            <motion.blockquote
                                key={active.quote}
                                className="text-2xl md:text-3xl font-heading font-medium leading-snug mb-10"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -20 }}
                                transition={{ duration: 0.4, ease: "easeOut" }}>
                                "{active.quote}"
                            </motion.blockquote>
                        </AnimatePresence>

                        <div className="flex gap-3">
                            <button
                                onClick={handlePrev}
                                aria-label="Previous testimonial"
                                className="w-14 h-14 bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors">
                                <svg
                                    width="18"
                                    height="18"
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
                                onClick={handleNext}
                                aria-label="Next testimonial"
                                className="w-14 h-14 bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors">
                                <svg
                                    width="18"
                                    height="18"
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
                        </div>
                    </div>
                </div>
            </div>

            {/* Client logos marquee */}
            <div className="bg-white border-t border-neutral-200 overflow-hidden py-10">
                <div className="flex animate-marquee whitespace-nowrap items-center">
                    {[...clientLogos, ...clientLogos].map((logo, i) => (
                        <img
                            key={i}
                            src={logo}
                            alt="Client logo"
                            className="h-8 mx-12 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all cursor-pointer"
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Testimonials;
