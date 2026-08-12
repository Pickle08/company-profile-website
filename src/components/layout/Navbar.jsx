import { useState } from "react";
import { Link } from "react-router-dom";
import SideDrawer from "./SideDrawer";
import SearchOverlay from "./SearchOverlay";
import logo from "../../assets/codex/logos/logo.webp";

function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [isDrawerOpen, setIsDrawerOpen] = useState(false);
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false);

    return (
        <header className="absolute top-0 left-0 right-0 z-30">
            <div className="max-w-7xl mx-auto flex items-center justify-between px-6 pt-8 relative z-30">
                {/* Left: dot icon + logo */}
                <div className="flex items-center gap-5">
                    <button
                        onClick={() => setIsDrawerOpen(true)}
                        aria-label="Open menu"
                        className="hidden md:grid grid-cols-2 gap-1 cursor-pointer">
                        <span className="w-1.5 h-1.5 rounded-full bg-white" />
                        <span className="w-1.5 h-1.5 rounded-full bg-white" />
                        <span className="w-1.5 h-1.5 rounded-full bg-white" />
                        <span className="w-1.5 h-1.5 rounded-full bg-white" />
                    </button>

                    <Link to="/" aria-label="codex.project home">
                        <img src={logo} alt="codex.project" className="h-9 w-auto" />
                    </Link>
                </div>

                {/* Center: pill nav */}
                {!isSearchOpen && (
                    <div
                        className="hidden md:block relative"
                        onMouseEnter={() => setIsMegaMenuOpen(true)}
                        onMouseLeave={() => setIsMegaMenuOpen(false)}>
                        <div className="flex items-center bg-primary overflow-hidden">
                            <Link
                                to="/"
                                className="px-6 py-4 text-white text-sm font-medium border-r border-white/10 hover:text-accent transition-colors">
                                H.
                            </Link>

                            <button
                                className="px-5 py-4 text-white text-sm font-medium hover:text-accent transition-colors">
                                Pages
                            </button>

                            <Link
                                to="/services"
                                className="px-5 py-4 text-white text-sm font-medium hover:text-accent transition-colors">
                                Services
                            </Link>
                            <Link
                                to="/projects"
                                className="px-5 py-4 text-white text-sm font-medium hover:text-accent transition-colors">
                                Projects
                            </Link>

                            <button
                                onClick={() => setIsSearchOpen(true)}
                                className="px-5 py-4 text-white border-l border-white/10 hover:text-accent transition-colors"
                                aria-label="Search">
                                <svg
                                    width="16"
                                    height="16"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2">
                                    <circle cx="7" cy="7" r="5.5" />
                                    <path
                                        d="M11 11l4 4"
                                        strokeLinecap="round"
                                    />
                                </svg>
                            </button>

                            <Link
                                to="/contact"
                                className="bg-white text-primary text-xs font-semibold tracking-wide px-6 py-4 hover:bg-accent hover:text-white transition-colors">
                                REQUEST A QUOTE
                            </Link>
                        </div>

                        {/* Mega menu dropdown */}
                        {isMegaMenuOpen && (
                            <div className="absolute top-full left-0 right-0 bg-white shadow-xl overflow-hidden py-3">
                                {[
                                    { label: "Home", to: "/" },
                                    { label: "About Us", to: "/about" },
                                    { label: "Our Team", to: "/team" },
                                    { label: "Our Services", to: "/services" },
                                    { label: "Projects", to: "/projects" },
                                ].map((link) => (
                                    <Link
                                        key={link.to}
                                        to={link.to}
                                        className="block px-6 py-2.5 text-sm text-body-gray hover:text-accent hover:bg-neutral-50 transition-colors">
                                        {link.label}
                                    </Link>
                                ))}
                            </div>
                        )}
                    </div>
                )}

                {/* Close button — search open state */}
                {isSearchOpen && (
                    <button
                        onClick={() => setIsSearchOpen(false)}
                        aria-label="Close search"
                        className="hidden md:flex w-11 h-11 bg-white text-primary items-center justify-center hover:bg-neutral-100 transition-colors">
                        <svg
                            width="18"
                            height="18"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2">
                            <path
                                d="M2 2l14 14M16 2L2 16"
                                strokeLinecap="round"
                            />
                        </svg>
                    </button>
                )}

                {/* Mobile Toggle */}
                {!isSearchOpen && (
                    <button
                        className="md:hidden text-white"
                        onClick={() => setIsOpen(!isOpen)}
                        aria-label="Toggle menu">
                        <svg
                            width="24"
                            height="24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2">
                            {isOpen ? (
                                <path
                                    d="M6 6l12 12M6 18L18 6"
                                    strokeLinecap="round"
                                />
                            ) : (
                                <path
                                    d="M3 6h18M3 12h18M3 18h18"
                                    strokeLinecap="round"
                                />
                            )}
                        </svg>
                    </button>
                )}
            </div>

            {/* Mobile Menu */}
            {isOpen && !isSearchOpen && (
                <div className="md:hidden mx-6 mt-2 bg-primary rounded-2xl overflow-hidden relative z-30">
                    {[
                        { label: "Home", to: "/" },
                        { label: "About Us", to: "/about" },
                        { label: "Our Team", to: "/team" },
                        { label: "Our Services", to: "/services" },
                        { label: "Projects", to: "/projects" },
                    ].map((link) => (
                        <Link
                            key={link.to}
                            to={link.to}
                            onClick={() => setIsOpen(false)}
                            className="block px-6 py-3 text-white text-sm font-medium hover:text-accent transition-colors">
                            {link.label}
                        </Link>
                    ))}
                    <Link
                        to="/contact"
                        onClick={() => setIsOpen(false)}
                        className="block bg-white text-primary text-sm font-semibold text-center px-6 py-3">
                        Request a Quote
                    </Link>
                </div>
            )}

            <SearchOverlay
                isOpen={isSearchOpen}
                onClose={() => setIsSearchOpen(false)}
            />
            <SideDrawer
                isOpen={isDrawerOpen}
                onClose={() => setIsDrawerOpen(false)}
            />
        </header>
    );
}

export default Navbar;
