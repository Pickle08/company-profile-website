import { motion } from "framer-motion";
import heroImg from "../../assets/codex/hero/h3.webp";

const fadeUp = {
    initial: { opacity: 0, y: 40 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, ease: "easeOut" },
};

function PageHero({ eyebrow, title, description }) {
    return (
        <section className="relative bg-primary overflow-hidden">
            <motion.img
                src={heroImg}
                alt=""
                className="absolute inset-0 w-full h-full object-cover opacity-40"
                initial={{ scale: 1.12 }}
                animate={{ scale: 1 }}
                transition={{ duration: 2.2, ease: "easeOut" }}
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/40 to-primary/80" />

            <div className="relative z-10 max-w-7xl mx-auto px-6 pt-44 pb-24">
                <motion.p
                    className="text-xs uppercase tracking-widest text-white/70 mb-6"
                    {...fadeUp}>
                    {eyebrow}
                </motion.p>
                <motion.h1
                    className="text-4xl md:text-7xl font-bold text-white max-w-3xl leading-tight"
                    {...fadeUp}
                    transition={{ ...fadeUp.transition, delay: 0.15 }}>
                    {title}
                </motion.h1>
                {description && (
                    <motion.p
                        className="text-white/70 max-w-xl mt-6 leading-relaxed"
                        {...fadeUp}
                        transition={{ ...fadeUp.transition, delay: 0.3 }}>
                        {description}
                    </motion.p>
                )}
            </div>
        </section>
    );
}

export default PageHero;
