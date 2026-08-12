import { useState } from "react";
import PageHero from "../components/ui/PageHero";
import { Reveal } from "../components/ui/Reveal";

const contactChannels = [
    {
        label: "Address",
        value: "Jl. Mawar Gg. Coklat, Biting, Arjasa, Jember.",
    },
    {
        label: "Email Us",
        value: "admin@codexproject.dev",
    },
    {
        label: "Call Us",
        value: "+62 851-9691-2302",
    },
];

function Contact() {
    const [submitted, setSubmitted] = useState(false);

    return (
        <>
            <PageHero
                eyebrow="Contact Us"
                title="Let's Start Work!"
                description="Want to get in touch? We'd love to hear from you. Fill out the form below and we will contact you via email within 24 hours."
            />

            <section className="bg-white py-24">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                        {/* Contact info */}
                        <Reveal>
                            <p className="text-xs uppercase tracking-widest text-accent mb-4">
                                Get In Touch
                            </p>
                            <h2 className="text-4xl md:text-5xl font-bold text-primary leading-tight mb-10">
                                We'd Love To Hear From You
                            </h2>

                            <div className="flex flex-col gap-8">
                                {contactChannels.map((channel) => (
                                    <div
                                        key={channel.label}
                                        className="border-b border-border-light pb-6">
                                        <p className="text-xs uppercase tracking-wide text-body-gray">
                                            {channel.label}
                                        </p>
                                        <p className="text-2xl font-heading font-semibold text-primary mt-2">
                                            {channel.value}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </Reveal>

                        {/* Form */}
                        <Reveal delay={0.15}>
                            <div className="bg-neutral-50 border border-border-light p-10">
                                {submitted ? (
                                    <div className="text-center py-16">
                                        <p className="text-4xl mb-4">✓</p>
                                        <h3 className="text-2xl font-heading font-semibold text-primary mb-3">
                                            Thank you!
                                        </h3>
                                        <p className="text-body-gray">
                                            Your submission has been received. We'll
                                            be in touch within 24 hours.
                                        </p>
                                    </div>
                                ) : (
                                    <form
                                        onSubmit={(e) => {
                                            e.preventDefault();
                                            setSubmitted(true);
                                        }}
                                        className="flex flex-col gap-6">
                                        <div>
                                            <label className="text-xs uppercase tracking-wide text-body-gray mb-2 block">
                                                Your Name
                                            </label>
                                            <input
                                                type="text"
                                                required
                                                className="w-full bg-white border border-border-light px-4 py-3 text-sm text-primary outline-none focus:border-accent transition-colors"
                                            />
                                        </div>

                                        <div>
                                            <label className="text-xs uppercase tracking-wide text-body-gray mb-2 block">
                                                Email Address
                                            </label>
                                            <input
                                                type="email"
                                                required
                                                className="w-full bg-white border border-border-light px-4 py-3 text-sm text-primary outline-none focus:border-accent transition-colors"
                                            />
                                        </div>

                                        <div>
                                            <label className="text-xs uppercase tracking-wide text-body-gray mb-2 block">
                                                Which part do you want to repair?
                                            </label>
                                            <select
                                                className="w-full bg-white border border-border-light px-4 py-3 text-sm text-primary outline-none focus:border-accent transition-colors">
                                                <option>Living room</option>
                                                <option>Balcony</option>
                                                <option>Entrance</option>
                                                <option>Full renovation</option>
                                            </select>
                                        </div>

                                        <div>
                                            <label className="text-xs uppercase tracking-wide text-body-gray mb-2 block">
                                                Project Budget
                                            </label>
                                            <select className="w-full bg-white border border-border-light px-4 py-3 text-sm text-primary outline-none focus:border-accent transition-colors">
                                                <option>$1,000</option>
                                                <option>$2,000</option>
                                                <option>$3,000</option>
                                                <option>$5,000+</option>
                                            </select>
                                        </div>

                                        <div>
                                            <label className="text-xs uppercase tracking-wide text-body-gray mb-2 block">
                                                Project Details
                                            </label>
                                            <textarea
                                                rows="4"
                                                className="w-full bg-white border border-border-light px-4 py-3 text-sm text-primary outline-none focus:border-accent transition-colors"
                                            />
                                        </div>

                                        <button
                                            type="submit"
                                            className="bg-primary text-white text-xs font-semibold tracking-widest px-6 py-4 hover:bg-accent transition-colors">
                                            SEND A MESSAGE
                                        </button>
                                    </form>
                                )}
                            </div>
                        </Reveal>
                    </div>
                </div>
            </section>
        </>
    );
}

export default Contact;
