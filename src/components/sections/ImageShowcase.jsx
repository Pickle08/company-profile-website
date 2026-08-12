import { useRef } from "react";
import {
    motion,
    useScroll,
    useSpring,
    useTransform,
} from "framer-motion";
import showcaseImg from "../../assets/codex/hero/h3.webp";

function ImageShowcase() {
    const containerRef = useRef(null);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end start"],
    });

    const smoothProgress = useSpring(scrollYProgress, {
        stiffness: 90,
        damping: 28,
        mass: 0.4,
    });

    const blur = useTransform(smoothProgress, [0, 0.45], [28, 0]);
    const scale = useTransform(smoothProgress, [0, 0.45], [1.15, 1]);
    const headingOpacity = useTransform(smoothProgress, [0.5, 0.75], [0, 1]);
    const headingY = useTransform(smoothProgress, [0.5, 0.8], [30, 0]);
    const overlayOpacity = useTransform(smoothProgress, [0.55, 0.85], [0.35, 0.75]);

    return (
        <section ref={containerRef} className="relative h-[260vh] bg-white">
            <div className="sticky top-0 h-screen overflow-hidden">
                <motion.img
                    src={showcaseImg}
                    alt="Modern concrete and wood building"
                    style={{ filter: blur, scale }}
                    className="absolute inset-0 w-full h-full object-cover"
                />
                <motion.div
                    style={{ opacity: overlayOpacity }}
                    className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-black/10"
                />
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
                    <motion.h2
                        style={{ opacity: headingOpacity, y: headingY }}
                        className="text-white text-3xl md:text-6xl font-heading font-bold uppercase leading-tight">
                        Building The Future Cities
                    </motion.h2>
                </div>
            </div>
        </section>
    );
}

export default ImageShowcase;
