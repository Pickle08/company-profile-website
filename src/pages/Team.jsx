import PageHero from "../components/ui/PageHero";
import { Reveal } from "../components/ui/Reveal";
import teamHover from "../assets/codex/team/team-hover.svg";
import member1 from "../assets/codex/team/ab10.webp";
import member2 from "../assets/codex/team/ab11.webp";
import member3 from "../assets/codex/team/ab12.webp";
import member4 from "../assets/codex/team/ab13.webp";
import member5 from "../assets/codex/team/ab14.webp";
import member6 from "../assets/codex/team/ab15.webp";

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

function Team() {
    return (
        <>
            <PageHero
                eyebrow="Our Team"
                title="The Visionary Minds Behind Every Structural Masterpiece"
                description="A collective of visionary minds dedicated to transforming complex architectural concepts into iconic realities."
            />

            <section className="bg-white py-24">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                        {team.map((member, i) => (
                            <Reveal key={member.name} delay={(i % 3) * 0.12}>
                                <div className="group flex flex-col">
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

                                    <h3 className="text-lg font-heading font-semibold text-primary mt-5 group-hover:text-accent transition-colors">
                                        {member.name}
                                    </h3>
                                    <p className="text-sm text-body-gray mt-1">
                                        {member.role}
                                    </p>
                                </div>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}

export default Team;
