'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

const journalItems = [
    {
        src: 'https://ik.imagekit.io/1s1zyxkfn/cg.png',
        title: 'The Road Less Traveled',
        date: 'Oct 12, 2025'
    },
    {
        src: 'https://ik.imagekit.io/1s1zyxkfn/Gemini_Generated_Image_gv37zngv37zngv37.png',
        title: 'Morning Mist',
        date: 'Nov 03, 2025'
    },
    {
        src: 'https://ik.imagekit.io/1s1zyxkfn/Gemini_Generated_Image_ow23u0ow23u0ow23.png',
        title: 'Camping under Stars',
        date: 'Dec 15, 2025'
    },
    {
        src: 'https://ik.imagekit.io/1s1zyxkfn/Gemini_Generated_Image_2qca1i2qca1i2qca.png',
        title: 'Into the Wild',
        date: 'Jan 08, 2026'
    },
    {
        src: 'https://ik.imagekit.io/1s1zyxkfn/Gemini_Generated_Image_9qco6w9qco6w9qco.png',
        title: 'Coffee & Views',
        date: 'Jan 22, 2026'
    },
    {
        src: 'https://images.unsplash.com/photo-1517824806704-9040b037703b?q=80&w=2070&auto=format&fit=crop',
        title: 'Midnight Stories',
        date: 'Feb 14, 2026'
    }
];

export default function JournalSection() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ['start end', 'end start']
    });

    // Desktop Parallax: Columns move at slight different speeds
    const y1 = useTransform(scrollYProgress, [0, 1], [0, -50]);
    const y2 = useTransform(scrollYProgress, [0, 1], [0, -150]);
    const y3 = useTransform(scrollYProgress, [0, 1], [0, -80]);

    return (
        <section id="gallery" ref={containerRef} className="bg-[var(--background)] py-20 md:py-32 overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 md:px-10">

                {/* Header */}
                <div className="relative z-20 flex flex-col md:flex-row items-end justify-between mb-24 md:mb-40 gap-6">
                    <div className="max-w-2xl">
                        <span className="text-[var(--color-brand-primary)] font-sans tracking-widest text-xs md:text-sm uppercase font-bold">The Journal</span>
                        <h2 className="text-4xl md:text-6xl font-serif font-bold text-[var(--foreground)] mt-3 leading-tight">
                            Stories from the Wild
                        </h2>
                    </div>
                    <div className="max-w-sm text-sm md:text-base text-zinc-500 font-sans">
                        Moments captured by our community. Real stories, real adventures, and the silence that speaks louder than words.
                    </div>
                </div>

                {/* MOBILE: Horizontal Scroll Snap */}
                <div className="md:hidden flex overflow-x-auto gap-4 pb-8 -mx-4 px-4 snap-x snap-mandatory scrollbar-hide">
                    {journalItems.map((item, i) => (
                        <div key={i} className="snap-center shrink-0 w-[85vw] flex flex-col gap-3">
                            <div className="h-[50vh] w-full rounded-2xl overflow-hidden relative shadow-lg">
                                <img src={item.src} alt={item.title} className="absolute inset-0 w-full h-full object-cover" />
                                <div className="absolute inset-0 bg-black/10" />
                            </div>
                            <div className="flex justify-between items-baseline px-1">
                                <h3 className="font-serif text-2xl text-[var(--foreground)]">{item.title}</h3>
                                <span className="text-xs text-zinc-400 font-sans">{item.date}</span>
                            </div>
                        </div>
                    ))}
                </div>

                {/* TABLET: 2-Column Parallax Grid (MD Only) */}
                <div className="hidden md:grid lg:hidden grid-cols-2 gap-8 min-h-[100vh]">
                    {/* Column 1 */}
                    <motion.div style={{ y: y1 }} className="flex flex-col gap-12 pt-16">
                        {/* Items 0, 2, 4 */}
                        {[journalItems[0], journalItems[2], journalItems[4]].map((item, i) => (
                            <Card key={i} item={item} height={i === 1 ? "h-[60vh]" : "h-[45vh]"} />
                        ))}
                    </motion.div>

                    {/* Column 2 */}
                    <motion.div style={{ y: y2 }} className="flex flex-col gap-12 pt-0">
                        {/* Items 1, 3, 5 */}
                        {[journalItems[1], journalItems[3], journalItems[5]].map((item, i) => (
                            <Card key={i} item={item} height={i === 1 ? "h-[50vh]" : "h-[55vh]"} />
                        ))}
                    </motion.div>
                </div>

                {/* DESKTOP: 3-Column Parallax Grid (LG+) */}
                <div className="hidden lg:grid grid-cols-3 gap-8 min-h-[100vh]">

                    {/* Column 1 */}
                    <motion.div style={{ y: y1 }} className="flex flex-col gap-12 pt-24">
                        {journalItems.slice(0, 2).map((item, i) => (
                            <Card key={i} item={item} height="h-[50vh]" />
                        ))}
                    </motion.div>

                    {/* Column 2 - Starts higher */}
                    <motion.div style={{ y: y2 }} className="flex flex-col gap-12 pt-0">
                        {journalItems.slice(2, 4).map((item, i) => (
                            <Card key={i} item={item} height="h-[60vh]" />
                        ))}
                    </motion.div>

                    {/* Column 3 */}
                    <motion.div style={{ y: y3 }} className="flex flex-col gap-12 pt-12">
                        {journalItems.slice(4, 6).map((item, i) => (
                            <Card key={i} item={item} height="h-[45vh]" />
                        ))}
                    </motion.div>

                </div>

            </div>
        </section>
    );
}

function Card({ item, height }: { item: any, height: string }) {
    return (
        <div className="group cursor-pointer">
            <div className={`relative ${height} w-full rounded-2xl overflow-hidden mb-4 shadow-md transition-shadow hover:shadow-xl`}>
                <img
                    src={item.src}
                    alt={item.title}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500" />
            </div>
            <div className="flex justify-between items-baseline">
                <h3 className="font-serif text-xl font-medium text-[var(--foreground)] group-hover:text-[var(--color-brand-primary)] transition-colors">
                    {item.title}
                </h3>
                <span className="text-xs text-zinc-400 font-sans uppercase tracking-wider">{item.date}</span>
            </div>
        </div>
    )
}
