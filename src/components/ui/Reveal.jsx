import { motion } from "framer-motion";

export function Reveal({ children, delay = 0, y = 28, className }) {
    return (
        <motion.div
            className={className}
            initial={{ opacity: 0, y }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: "easeOut", delay }}>
            {children}
        </motion.div>
    );
}

export function RevealImage({ src, alt, className, delay = 0 }) {
    return (
        <motion.img
            src={src}
            alt={alt}
            className={className}
            initial={{ opacity: 0.4, filter: "blur(12px)", scale: 1.05 }}
            whileInView={{ opacity: 1, filter: "blur(0px)", scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 1, ease: "easeOut", delay }}
        />
    );
}
