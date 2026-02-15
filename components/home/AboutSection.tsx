'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

export default function AboutSection() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ['start end', 'end start'],
    });

    const yText = useTransform(scrollYProgress, [0, 1], [100, -100]);
    const yImage = useTransform(scrollYProgress, [0, 1], [-50, 50]);

    return (
        <section
            id="about"
            ref={containerRef}
            className="bg-[var(--background)] min-h-screen flex items-center justify-center py-20 px-4 md:px-20 overflow-hidden"
        >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center max-w-7xl mx-auto">

                {/* Text Side (Parallax Up) */}
                <motion.div style={{ y: yText }} className="space-y-6 z-10 text-center lg:text-left">
                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-[var(--foreground)] leading-tight">
                        Not just camping,<br /> it's a <span className="text-[var(--color-brand-primary)] italic">reawakening.</span>
                    </h2>
                    <p className="text-lg md:text-xl font-sans text-zinc-600 leading-relaxed max-w-lg mx-auto lg:mx-0">
                        We believe that nature isn't a place to visit, it's home. Our curated experiences are designed to strip away the noise of modern life and reconnect you with the rhythms of the earth.
                    </p>
                    <div className="pt-4 flex justify-center lg:justify-start">
                        <button className="border-b-2 border-[var(--foreground)] pb-1 text-sm font-bold uppercase tracking-widest hover:text-[var(--color-brand-primary)] hover:border-[var(--color-brand-primary)] transition-all">
                            Read Our Story
                        </button>
                    </div>
                </motion.div>

                {/* Image Side (Parallax Down) */}
                <motion.div style={{ y: yImage }} className="relative h-[50vh] md:h-[60vh] lg:h-[700px] w-full rounded-2xl overflow-hidden shadow-2xl">
                    <img
                        src="https://ik.imagekit.io/1s1zyxkfn/Gemini_Generated_Image_dbx4a1dbx4a1dbx4.png"
                        alt="Camping under stars"
                        className="absolute inset-0 w-full h-full object-cover transform scale-110"
                    />
                    {/* Overlay Gradient */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
                </motion.div>

            </div>
        </section>
    );
}
