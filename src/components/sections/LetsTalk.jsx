import { Link } from "react-router-dom";
import { Reveal } from "../ui/Reveal";
import remodelIcon from "../../assets/codex/cta/remodel.svg";
import newbuildIcon from "../../assets/codex/cta/newbuild.svg";
import meetIcon from "../../assets/codex/cta/meet.svg";
import brochureIcon from "../../assets/codex/cta/brochure.svg";

const ctaOptions = [
    { title: "I Want To Remodel", icon: remodelIcon },
    { title: "I Want To New Build", icon: newbuildIcon },
    { title: "I Need To Meet In Person", icon: meetIcon },
    { title: "Download Brochure", icon: brochureIcon },
];

function LetsTalk() {
    return (
        <section className="bg-neutral-50 py-24">
            <div className="max-w-7xl mx-auto px-6 text-center">
                <Reveal>
                    <p className="text-xs uppercase tracking-widest text-accent mb-6 pb-6 border-b border-border-light">
                        Let's Make Something Beautiful Together!
                    </p>
                </Reveal>

                <Reveal>
                    <h2 className="text-4xl sm:text-6xl md:text-8xl font-bold text-primary uppercase py-8 md:py-10 border-b border-border-light">
                        Let's Talk
                    </h2>
                </Reveal>

                <Reveal delay={0.15}>
                    <p className="text-body-gray max-w-xl mx-auto mt-8 mb-16">
                        Want to get in touch? We'd love to hear from you. Here's how
                        you can reach codex.project and its various departments and
                        chapters by phone, email, and mail.
                    </p>
                </Reveal>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {ctaOptions.map((option, i) => (
                        <Reveal key={option.title} delay={i * 0.1}>
                            <Link
                                to="/contact"
                                className="bg-primary text-white aspect-square flex flex-col items-center justify-center gap-6 px-6 hover:bg-accent transition-colors">
                                <img
                                    src={option.icon}
                                    alt=""
                                    className="w-12 h-12"
                                />
                                <span className="font-heading font-semibold text-center leading-snug">
                                    {option.title}
                                </span>
                            </Link>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default LetsTalk;
