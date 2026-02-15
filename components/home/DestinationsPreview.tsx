'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import Link from 'next/link';

const destinations = [
    {
        id: 1,
        name: 'Glacier National Park',
        location: 'Montana, USA',
        image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=2070&auto=format&fit=crop',
        description: 'A wilderness of pristine lakes and alpine meadows.',
    },
    {
        id: 2,
        name: 'Dolomites',
        location: 'Italy',
        image: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?q=80&w=2068&auto=format&fit=crop',
        description: 'Dramatic peaks and charming mountain villages.',
    },
    {
        id: 3,
        name: 'Swiss Alps',
        location: 'Switzerland',
        image: 'https://images.unsplash.com/photo-1531366936337-7c912a4589a7?q=80&w=2070&auto=format&fit=crop',
        description: 'Iconic peaks and world-class hiking trails.',
    },
    {
        id: 4,
        name: 'Banff',
        location: 'Canada',
        image: 'https://images.unsplash.com/photo-1533240332313-0db49b459ad6?q=80&w=2066&auto=format&fit=crop',
        description: 'Turquoise water and endless mountain views.',
    }
];

export default function DestinationsPreview() {
    const targetRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: targetRef,
    });

    // Transform scroll progress to horizontal translation
    // Moves the "row" div to the left as we scroll down
    const x = useTransform(scrollYProgress, [0, 1], ['1%', '-75%']);

    return (
        <section ref={targetRef} className="relative h-[300vh] bg-[var(--background)]">
            {/* Sticky container that stays in view while we scroll through the 300vh height */}
            <div className="sticky top-0 flex h-screen items-center overflow-hidden">

                {/* Title overlay (optional, fixed on left) */}
                <div className="absolute top-10 left-10 md:left-20 z-10">
                    <h2 className="text-4xl md:text-5xl font-serif font-bold text-[var(--foreground)]">
                        Featured <br /><span className="text-[var(--color-brand-primary)]">Destinations</span>
                    </h2>
                </div>

                {/* The moving track */}
                <motion.div style={{ x }} className="flex gap-10 pl-[20vw] md:pl-[30vw]">
                    {destinations.map((dest) => (
                        <div
                            key={dest.id}
                            className="group relative h-[60vh] w-[80vw] md:w-[40vw] flex-shrink-0 overflow-hidden rounded-3xl bg-zinc-900"
                        >
                            <img
                                src={dest.image}
                                alt={dest.name}
                                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors" />

                            <div className="absolute bottom-0 left-0 p-8 text-white">
                                <span className="text-sm font-sans tracking-widest uppercase opacity-80">{dest.location}</span>
                                <h3 className="text-3xl font-serif font-bold mt-2">{dest.name}</h3>
                                <p className="mt-2 text-sm text-zinc-200 max-w-xs line-clamp-2 md:line-clamp-none">
                                    {dest.description}
                                </p>
                                <Link href="/destinations" className="inline-block mt-4 text-xs font-bold uppercase tracking-wider border-b border-white pb-1 hover:text-[var(--color-brand-primary)] hover:border-[var(--color-brand-primary)]">
                                    Explore
                                </Link>
                            </div>
                        </div>
                    ))}

                    {/* Last "See more" card */}
                    <div className="h-[60vh] w-[30vh] flex-shrink-0 flex items-center justify-center">
                        <Link href="/destinations" className="h-24 w-24 rounded-full border border-[var(--foreground)] flex items-center justify-center hover:bg-[var(--foreground)] hover:text-[var(--background)] transition-all">
                            View All
                        </Link>
                    </div>

                </motion.div>
            </div>
        </section>
    );
}
