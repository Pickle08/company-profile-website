import { Reveal } from "../ui/Reveal";
import pg8 from "../../assets/codex/blog/pg8.webp";
import pg7 from "../../assets/codex/blog/pg7.webp";
import pg6 from "../../assets/codex/blog/pg6.webp";
import pg5 from "../../assets/codex/blog/pg5.webp";
import pg4 from "../../assets/codex/blog/pg4.webp";

const posts = [
    {
        day: "23",
        month: "June",
        category: "Insights",
        title: "The Power of Minimalist Form in Modern Living Spaces",
        image: pg8,
    },
    {
        day: "21",
        month: "June",
        category: "Design",
        title: "How Natural Light Shapes Contemporary Interior Aesthetics",
        image: pg7,
    },
    {
        day: "17",
        month: "June",
        category: "Renovation",
        title: "Honoring Heritage: The Art of Adaptive Structural Reuse",
        image: pg6,
    },
    {
        day: "20",
        month: "June",
        category: "Urbanism",
        title: "Finding the Perfect Synthesis Between Engineering and Art",
        image: pg5,
    },
    {
        day: "15",
        month: "June",
        category: "Thoughts",
        title: "The Impact of Minimalist Design on Contemporary Living Spaces",
        image: pg4,
    },
];

function BlogPreview() {
    return (
        <section className="bg-white py-24">
            <div className="max-w-7xl mx-auto px-6">
                {/* Header */}
                <Reveal className="text-center mb-16">
                    <p className="text-xs uppercase tracking-widest text-accent mb-4">
                        Our Blog
                    </p>
                    <h2 className="text-4xl md:text-5xl font-bold text-primary max-w-2xl mx-auto leading-tight">
                        Shaping Tomorrow's Spaces Through Editorial Curations
                    </h2>
                </Reveal>

                {/* Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
                    {posts.map((post, i) => (
                        <Reveal key={post.title} delay={i * 0.08}>
                            <a href="#" className="group flex flex-col">
                                <div className="relative aspect-[3/4] bg-neutral-100 overflow-hidden">
                                    <img
                                        src={post.image}
                                        alt={post.title}
                                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                    />
                                    <div className="absolute top-4 left-4 bg-primary text-white text-center px-3 py-2">
                                        <p className="text-xl font-heading font-bold leading-none">
                                            {post.day}
                                        </p>
                                        <p className="text-xs mt-1">{post.month}</p>
                                    </div>

                                    <div className="absolute bottom-4 right-4 w-10 h-10 bg-white text-primary flex items-center justify-center translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                                        <svg
                                            width="16"
                                            height="16"
                                            viewBox="0 0 14 14"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="1.5">
                                            <path
                                                d="M7 13V1M7 1L1.5 6.5M7 1L12.5 6.5"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                            />
                                        </svg>
                                    </div>
                                </div>

                                <p className="text-xs uppercase tracking-widest text-body-gray mt-4 mb-2">
                                    {post.category}
                                </p>
                                <h3 className="text-base font-heading font-semibold text-primary leading-snug group-hover:text-accent transition-colors">
                                    {post.title}
                                </h3>
                            </a>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default BlogPreview;
