import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import heroImg from "../../assets/codex/hero/h1.webp";

const marqueeItems = [
    "Architectural Excellence",
    "Interior & Exterior Design",
    "Built On Tradition",
    "Minimalist Forms",
    "Timeless Structures",
];

const fadeUp = {
    initial: { opacity: 0, y: 40 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.9, ease: "easeOut" },
};

function Hero() {
    return (
        <section
            id="home"
            className="relative min-h-screen flex flex-col justify-end overflow-hidden bg-primary">
            <motion.img
                src={heroImg}
                alt="Modern single-story wooden house with large windows"
                className="absolute inset-0 w-full h-full object-cover"
                initial={{ scale: 1.12, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 2.2, ease: "easeOut" }}
            />
            <div className="absolute inset-0 bg-black/25" />

            {/* Content */}
            <div className="relative z-10 max-w-7xl mx-auto w-full px-6 pb-24">
                <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8">
                    {/* Headline */}
                    <motion.h1
                        className="text-white font-bold text-4xl md:text-6xl leading-[1.05] max-w-3xl"
                        {...fadeUp}
                        transition={{ ...fadeUp.transition, delay: 0.3 }}>
                        Honoring the Past, Building the Future
                    </motion.h1>

                    {/* Tagline card + CTA */}
                    <motion.div
                        className="flex flex-col sm:flex-row flex-shrink-0 sm:max-w-md"
                        {...fadeUp}
                        transition={{ ...fadeUp.transition, delay: 0.55 }}>
                        <div className="bg-white px-6 py-5 flex-1">
                            <p className="text-sm text-gray-700">
                                Focusing on the foundation of design to create
                                structures that truly stand the test of time.
                            </p>
                        </div>
                        <Link
                            to="/services"
                            className="bg-primary text-white text-xs font-semibold tracking-wide px-6 py-5 flex items-center justify-center text-center hover:bg-accent transition-colors whitespace-nowrap">
                            VIEW ALL SERVICES
                        </Link>
                    </motion.div>
                </div>
            </div>

            {/* Marquee */}
            <motion.div
                className="relative z-10 border-t border-white/20 bg-black/20 backdrop-blur-sm overflow-hidden py-3"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: 0.8 }}>
                <div className="flex animate-marquee whitespace-nowrap">
                    {[...marqueeItems, ...marqueeItems].map((item, i) => (
                        <span
                            key={i}
                            className="text-white/80 text-sm font-medium mx-6 flex items-center gap-6 uppercase tracking-wide">
                            {item}
                            <span className="w-1.5 h-1.5 rounded-full bg-white/50" />
                        </span>
                    ))}
                </div>
            </motion.div>
        </section>
    );
}

export default Hero;
