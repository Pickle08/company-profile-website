import bannerImg from "../../assets/codex/footer/ft1.webp";

function ClosingBanner() {
    return (
        <section className="bg-primary">
            <img
                src={bannerImg}
                alt="codex.project architecture"
                className="block w-full h-auto object-contain"
            />

            <div className="overflow-hidden py-3 -mt-2">
                <div className="flex animate-marquee whitespace-nowrap leading-none">
                    {Array.from({ length: 4 }).map((_, i) => (
                        <span
                            key={i}
                            className="text-white text-6xl md:text-8xl font-bold uppercase mx-8 font-heading">
                            codex.project Architecture
                        </span>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default ClosingBanner;
