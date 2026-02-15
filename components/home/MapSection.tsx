'use client';

import { motion } from 'framer-motion';

export default function MapSection() {
    return (
        <section id="location" className="bg-[var(--background)] py-20 md:py-32 px-4 md:px-20 overflow-hidden">
            <div className="max-w-7xl mx-auto text-center space-y-12">

                {/* Title Group */}
                <div className="space-y-4">
                    <span className="text-[var(--color-brand-primary)] font-sans tracking-widest text-sm uppercase font-bold">
                        Explore the Grounds
                    </span>
                    <h2 className="text-4xl md:text-6xl font-serif font-bold text-[var(--foreground)]">
                        Find Your Path
                    </h2>
                    <p className="max-w-xl mx-auto text-zinc-600 font-sans text-lg">
                        Wander through our vast landscapes. Every trail leads to a new discovery.
                    </p>
                </div>

                {/* Map Image Container */}
                <motion.div
                    initial={{ opacity: 0, y: 50, scale: 0.95 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    viewport={{ once: true, margin: "-100px" }}
                    className="relative w-full rounded-xs overflow-hidden border border-white/20"
                >
                    <img
                        src="https://ik.imagekit.io/1s1zyxkfn/ChatGPT%20Image%20Jan%2018,%202026,%2004_40_06%20PM.png"
                        alt="Illustrated Camping Map"
                        className="w-full h-auto object-cover "
                    />
                </motion.div>

            </div>
        </section>
    );
}
