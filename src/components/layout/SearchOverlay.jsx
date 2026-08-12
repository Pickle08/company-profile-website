import { useState, useEffect } from "react";

function SearchOverlay({ isOpen, onClose }) {
    const [query, setQuery] = useState("");

    useEffect(() => {
        if (!isOpen) return;
        const handleKey = (e) => {
            if (e.key === "Escape") onClose();
        };
        window.addEventListener("keydown", handleKey);
        return () => window.removeEventListener("keydown", handleKey);
    }, [isOpen, onClose]);

    const handleSubmit = (e) => {
        e.preventDefault();
        onClose();
    };

    return (
        <div
            className={`absolute top-0 left-0 right-0 bg-primary text-white z-20 overflow-hidden transition-all duration-300 ease-in-out ${
                isOpen ? "max-h-64 opacity-100" : "max-h-0 opacity-0"
            }`}>
            <div className="max-w-7xl mx-auto px-6 pt-28 pb-8">
                <form
                    onSubmit={handleSubmit}
                    className="flex items-center gap-4 border-b border-white/20 pb-4">
                    <input
                        type="text"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Search..."
                        autoFocus={isOpen}
                        className="flex-1 bg-transparent text-2xl md:text-3xl text-white placeholder-neutral-400 outline-none font-heading"
                    />
                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Close search"
                        className="text-white hover:text-neutral-400 transition-colors flex-shrink-0">
                        <svg
                            width="24"
                            height="24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2">
                            <path
                                d="M2 2l20 20M22 2L2 22"
                                strokeLinecap="round"
                            />
                        </svg>
                    </button>
                </form>
            </div>
        </div>
    );
}

export default SearchOverlay;
