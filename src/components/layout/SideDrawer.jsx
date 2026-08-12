import { Link } from "react-router-dom";
import logo from "../../assets/codex/logos/logo-footer.webp";

const socialLinks = [
    { label: "IN.", href: "#" },
    { label: "FB.", href: "#" },
    { label: "X.", href: "#" },
    { label: "PIN.", href: "#" },
];

function SideDrawer({ isOpen, onClose }) {
    return (
        <>
            {/* Backdrop */}
            {isOpen && (
                <div
                    className="fixed inset-0 bg-black/50 z-40"
                    onClick={onClose}
                />
            )}

            {/* Drawer */}
            <div
                className={`fixed top-0 left-0 h-screen w-full sm:w-[420px] bg-primary text-white z-50 transform transition-transform duration-300 ease-in-out ${
                    isOpen ? "translate-x-0" : "-translate-x-full"
                }`}>
                <div className="flex flex-col h-full px-8 py-8 overflow-y-auto">
                    {/* Top: logo + close */}
                    <div className="flex items-center justify-between mb-10">
                        <Link to="/" onClick={onClose} aria-label="codex.project home">
                            <img
                                src={logo}
                                alt="codex.project"
                                className="h-9 w-auto"
                            />
                        </Link>
                        <button
                            onClick={onClose}
                            aria-label="Close menu"
                            className="text-white hover:text-neutral-400 transition-colors">
                            <svg
                                width="20"
                                height="20"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2">
                                <path
                                    d="M2 2l16 16M18 2L2 18"
                                    strokeLinecap="round"
                                />
                            </svg>
                        </button>
                    </div>

                    {/* Description */}
                    <p className="text-neutral-300 text-sm leading-relaxed mb-10">
                        We deliver innovative architecture and interior design
                        solutions with a focus on quality, functionality, and
                        lasting value. Every project is thoughtfully crafted to
                        reflect our clients' vision, combining timeless
                        aesthetics with sustainable practices that enhance the
                        way people live, work, and experience every space.
                    </p>

                    <div className="border-t border-white/10 mb-8" />

                    {/* Contact info */}
                    <div className="flex flex-col gap-6 mb-auto">
                        <div>
                            <p className="text-xs uppercase tracking-wide text-neutral-400">
                                Hubungi Kami
                            </p>
                        </div>
                        <div>
                            <p className="text-lg font-semibold mt-1 max-w-xs">
                                Jl. Mawar Gg. Coklat, Biting, Arjasa,
                                Jember.
                            </p>
                        </div>
                        <div>
                            <a
                                href="mailto:admin@codexproject.dev"
                                className="text-lg font-semibold mt-1 inline-block hover:text-accent transition-colors break-all">
                                admin@codexproject.dev
                            </a>
                        </div>
                        <div>
                            <a
                                href="tel:+6285196912302"
                                className="text-lg font-semibold mt-1 inline-block hover:text-accent transition-colors whitespace-nowrap">
                                +62 851-9691-2302
                            </a>
                        </div>
                    </div>

                    {/* Social links */}
                    <div className="flex items-center justify-between pt-8 mt-8 border-t border-white/10">
                        <span className="text-xs uppercase tracking-wide text-neutral-400">
                            Social
                        </span>
                        <div className="flex items-center gap-5">
                            {socialLinks.map((social) => (
                                <a
                                    key={social.label}
                                    href={social.href}
                                    className="text-sm text-neutral-300 hover:text-white transition-colors">
                                    {social.label}
                                </a>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

export default SideDrawer;
