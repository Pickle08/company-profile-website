import { Link } from "react-router-dom";
import { Reveal } from "../ui/Reveal";
import teamHover from "../../assets/codex/team/team-hover.svg";
import member1 from "../../assets/codex/team/ab10.webp";
import member2 from "../../assets/codex/team/ab11.webp";
import member3 from "../../assets/codex/team/ab12.webp";
import member4 from "../../assets/codex/team/ab13.webp";
import member5 from "../../assets/codex/team/ab14.webp";
import member6 from "../../assets/codex/team/ab15.webp";

const team = [
    { name: "Marcus Thorne", role: "Technical Lead & Engineer", image: member1 },
    {
        name: "Alexander Sterling",
        role: "Founder & Principal Architect",
        image: member2,
    },
    { name: "Ethan Brooks", role: "Design Director", image: member3 },
    {
        name: "Sophia Bennett",
        role: "Interior Design Lead",
        image: member4,
    },
    { name: "Daniel Harris", role: "Project Manager", image: member5 },
    {
        name: "Noah Walker",
        role: "Visualization Specialist",
        image: member6,
    },
];

function TeamPreview() {
    return (
        <section className="bg-neutral-50 py-24">
            <div className="max-w-7xl mx-auto px-6">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-10 mb-16">
                    <Reveal className="max-w-2xl">
                        <p className="text-xs uppercase tracking-widest text-accent mb-4">
                            The Architect
                        </p>
                        <h2 className="text-4xl md:text-5xl font-bold text-primary leading-tight">
                            The Visionary Minds Behind Every Structural
                            Masterpiece
                        </h2>
                    </Reveal>

                    <Reveal
                        delay={0.15}
                        className="flex flex-col items-start gap-8 md:max-w-xs">
                        <Link
                            to="/team"
                            className="bg-primary text-white text-xs font-semibold tracking-widest px-6 py-4 hover:bg-accent transition-colors">
                            VIEW ALL ARCHITECT
                        </Link>
                        <p className="text-body-gray leading-relaxed">
                            A collective of visionary minds dedicated to
                            transforming complex architectural concepts into
                            iconic realities.
                        </p>
                    </Reveal>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
                    {team.map((member, i) => (
                        <Reveal key={member.name} delay={i * 0.08}>
                            <Link to="/team" className="group flex flex-col">
                                <div className="relative aspect-[3/4] bg-neutral-200 overflow-hidden">
                                    <img
                                        src={member.image}
                                        alt={member.name}
                                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                    />

                                    <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/60 transition-colors duration-300 flex items-center justify-center">
                                        <img
                                            src={teamHover}
                                            alt=""
                                            className="w-10 h-10 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300"
                                        />
                                    </div>
                                </div>

                                <h3 className="text-sm font-heading font-semibold text-primary mt-4 group-hover:text-accent transition-colors">
                                    {member.name}
                                </h3>
                                <p className="text-xs text-body-gray mt-1">
                                    {member.role}
                                </p>
                            </Link>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default TeamPreview;
