import { useState } from "react";
import { Link } from "react-router-dom";
import logo from "../../assets/codex/logos/logo-footer.webp";

const footerColumns = [
    {
        title: "Explore",
        links: ["Discovery", "Work", "Community", "Designer"],
    },
    {
        title: "Services",
        links: [
            "Construction",
            "Architect",
            "Interior Design",
            "Renovation",
        ],
    },
    {
        title: "Resources",
        links: [
            "Support Center",
            "DashBoard",
            "Template Library",
            "Style Guide",
        ],
    },
];

const socialLinks = ["Instagram", "Facebook", "Pinterest"];

function Footer() {
    const [email, setEmail] = useState("");

    return (
        <footer className="bg-primary text-white">
            <div className="max-w-7xl mx-auto px-6 pt-16 pb-8">
                {/* Top: Logo */}
                <Link to="/" aria-label="codex.project home">
                    <img
                        src={logo}
                        alt="codex.project"
                        className="h-12 w-auto"
                    />
                </Link>

                {/* Tagline + CTA */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mt-10">
                    <p className="text-neutral-400 max-w-md">
                        Have a project in mind? We'd love to hear about it.
                        Let's create something great together!
                    </p>
                    <Link
                        to="/contact"
                        className="inline-flex items-center gap-2 bg-white text-primary text-xs font-semibold tracking-wide px-6 py-4 hover:bg-accent hover:text-white transition-colors w-fit">
                        GET IN TOUCH
                        <svg
                            width="14"
                            height="14"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2">
                            <path
                                d="M2 7h10M8 3l4 4-4 4"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                        </svg>
                    </Link>
                </div>

                <div className="border-t border-white/10 mt-12 pt-10" />

                {/* Link columns + Contact + Newsletter */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10">
                    {footerColumns.map((col) => (
                        <div key={col.title}>
                            <h3 className="text-sm font-semibold text-neutral-300 mb-4">
                                {col.title}
                            </h3>
                            <ul className="space-y-2">
                                {col.links.map((link) => (
                                    <li key={link}>
                                        <a
                                            href="#"
                                            className="text-sm text-neutral-400 hover:text-white transition-colors">
                                            {link}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}

                    <div>
                        <h3 className="text-sm font-semibold text-neutral-300 mb-4">
                            Hubungi Kami
                        </h3>
                        <ul className="space-y-2 text-sm text-neutral-400">
                            <li className="max-w-xs leading-relaxed">
                                Jl. Mawar Gg. Coklat, Biting, Arjasa,
                                Jember.
                            </li>
                            <li>
                                <a
                                    href="mailto:admin@codexproject.dev"
                                    className="hover:text-white transition-colors break-all">
                                    admin@codexproject.dev
                                </a>
                            </li>
                            <li>
                                <a
                                    href="tel:+6285196912302"
                                    className="hover:text-white transition-colors whitespace-nowrap">
                                    +62 851-9691-2302
                                </a>
                            </li>
                        </ul>
                    </div>

                    <div>
                        <p className="text-sm text-neutral-400 mb-3">
                            Sign up for our newsletter to get latest insights
                            and updates
                        </p>
                        <form
                            onSubmit={(e) => e.preventDefault()}
                            className="flex items-center border border-white/20">
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="Enter email address"
                                className="flex-1 bg-transparent text-sm text-white placeholder-neutral-500 px-4 py-3 outline-none"
                            />
                            <button
                                type="submit"
                                className="bg-white text-primary text-xs font-semibold tracking-wide px-4 py-3 flex items-center gap-1 hover:bg-accent hover:text-white transition-colors">
                                SUBSCRIBE
                                <svg
                                    width="12"
                                    height="12"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2">
                                    <path
                                        d="M2 6h8M6 2l4 4-4 4"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />
                                </svg>
                            </button>
                        </form>
                    </div>
                </div>

                {/* Bottom bar */}
                <div className="border-t border-white/10 mt-12 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
                    <p className="text-xs text-neutral-500">
                        © {new Date().getFullYear()} codex.project. All Rights
                        Reserved.
                    </p>

                    <ul className="flex items-center gap-4 text-xs text-neutral-400">
                        {socialLinks.map((social, i) => (
                            <li
                                key={social}
                                className="flex items-center gap-4">
                                <a
                                    href="#"
                                    className="hover:text-white transition-colors uppercase tracking-wide">
                                    {social}
                                </a>
                                {i < socialLinks.length - 1 && (
                                    <span className="text-neutral-600">
                                        •
                                    </span>
                                )}
                            </li>
                        ))}
                    </ul>

                    <p className="text-xs text-neutral-500">
                        developed by{" "}
                        <a
                            href="#"
                            className="text-neutral-300 hover:text-white transition-colors">
                            codex.project
                        </a>
                    </p>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
