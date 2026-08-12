import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import approachImg from "../../assets/codex/hero/h2.webp";
import ceoImg from "../../assets/codex/about/ceo.webp";

function Approach() {
    const [years, setYears] = useState(0);
    const counterRef = useRef(null);
    const started = useRef(false);

    useEffect(() => {
        const el = counterRef.current;
        if (!el) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting && !started.current) {
                    started.current = true;
                    const duration = 1800;
                    let startTime = 0;
                    const step = (now) => {
                        if (!startTime) startTime = now;
                        const progress = Math.min(
                            (now - startTime) / duration,
                            1
                        );
                        const eased = 1 - Math.pow(1 - progress, 3);
                        setYears(Math.round(eased * 13));
                        if (progress < 1) {
                            requestAnimationFrame(step);
                        }
                    };
                    requestAnimationFrame(step);
                }
            },
            { threshold: 0.4 }
        );

        observer.observe(el);
        return () => observer.disconnect();
    }, []);

    return (
        <>
            {/* Intro + stats */}
            <section id="about" className="bg-white py-24">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-20">
                        <div>
                            <p className="text-xs uppercase tracking-widest text-accent mb-4">
                                Introduction
                            </p>
                            <p className="text-body-gray leading-relaxed">
                                Restrained minimalism, unusual materials, ascetic
                                shapes and colors, functionality and space — all
                                this is associated with the codex.project Architects
                                studio. The studio was founded in 2011, during
                                this time it has become one of the most
                                recognizable and extraordinary.
                            </p>
                        </div>

                        <div>
                            <p className="text-xs uppercase tracking-widest text-accent mb-4">
                                Main Task
                            </p>
                            <p className="text-body-gray leading-relaxed">
                                The main task was to create a design approach
                                that represents the minimalistic style of our
                                interior and exterior studio, build the trust of
                                potential clients, and convince them to start a
                                conversation about their next project.
                            </p>
                        </div>

                        <div
                            ref={counterRef}
                            className="flex flex-col items-start md:items-end text-left md:text-right">
                            <span className="text-6xl md:text-7xl font-heading font-bold text-primary">
                                {years}
                            </span>
                            <p className="text-xs uppercase tracking-widest text-body-gray mt-3 max-w-[200px]">
                                Years of Architectural Excellence
                            </p>
                        </div>
                    </div>

                    {/* Image + quote */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
                        <motion.img
                            src={approachImg}
                            alt="Architecture studio project"
                            initial={{ filter: "blur(16px)", opacity: 0.6 }}
                            whileInView={{ filter: "blur(0px)", opacity: 1 }}
                            viewport={{ once: true, amount: 0.3 }}
                            transition={{ duration: 1, ease: "easeOut" }}
                            className="aspect-[4/3] md:aspect-auto w-full h-full object-cover"
                        />

                        <div className="bg-accent text-white p-10 flex flex-col justify-between">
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
                                    to="/about"
                                    className="block bg-white text-accent text-xs font-semibold tracking-wide px-6 py-4 text-center hover:bg-primary hover:text-white transition-colors">
                                    MORE ABOUT US
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}

export default Approach;
