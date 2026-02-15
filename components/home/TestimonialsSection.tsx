'use client';

import { motion } from 'framer-motion';

const testimonials = [
    {
        text: "Solitude wasn't empty, it was full of everything I needed.",
        author: "Aniket Badekar",
        location: "Navi Mumbai"
    },
    {
        text: "The stars looked different here. Brighter. Closer.",
        author: "Harshal Tupe",
        location: "Karjat"
    },
    {
        text: "luxury that doesn't scream, but whispers.",
        author: "Sahil Deshmukh",
        location: "Mumbai"
    },
    {
        text: "I forgot what day it was, and I didn't care.",
        author: "Rohit Sawant",
        location: "Panvel"
    },
    {
        text: "A masterclass in reconnecting with oneself.",
        author: "Priya M.",
        location: "Mumbai"
    }
];

export default function TestimonialsSection() {
    return (
        <section id="testimonials" className="bg-[var(--background)] py-20 overflow-hidden border-t border-[var(--foreground)]/5">

            <div className="text-center mb-16 space-y-4 px-4">
                <span className="text-[var(--color-brand-primary)] font-sans tracking-widest text-xs uppercase font-bold">
                    Guest Stories
                </span>
                <h2 className="text-3xl md:text-5xl font-serif font-bold text-[var(--foreground)]">
                    Echoes from the Wild
                </h2>
            </div>

            <div className="relative w-full flex overflow-hidden mask-linear-gradient">
                {/* Gradient Masks for smooth fade out at edges */}
                <div className="absolute top-0 left-0 w-20 md:w-60 h-full bg-gradient-to-r from-[var(--background)] to-transparent z-10" />
                <div className="absolute top-0 right-0 w-20 md:w-60 h-full bg-gradient-to-l from-[var(--background)] to-transparent z-10" />

                <motion.div
                    className="flex gap-8 md:gap-16 whitespace-nowrap"
                    animate={{ x: ["0%", "-50%"] }}
                    transition={{
                        repeat: Infinity,
                        ease: "linear",
                        duration: 30
                    }}
                >
                    {/* Double the array to create seamless loop */}
                    {[...testimonials, ...testimonials].map((items, i) => (
                        <div key={i} className="w-[300px] md:w-[450px] shrink-0 p-8 md:p-12 rounded-2xl bg-white/40 border border-[var(--foreground)]/5 backdrop-blur-sm hover:bg-white/80 transition-colors duration-500">
                            <div className="space-y-6 whitespace-normal">
                                <p className="text-xl md:text-2xl font-serif italic text-[var(--foreground)] leading-relaxed opacity-80">
                                    "{items.text}"
                                </p>
                                <div className="flex items-center gap-3">
                                    <div className="h-[1px] w-8 bg-[var(--color-brand-primary)]" />
                                    <div className="flex flex-col text-left">
                                        <span className="text-sm font-bold font-sans tracking-wide text-[var(--foreground)]">{items.author}</span>
                                        <span className="text-xs font-sans text-zinc-500">{items.location}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
