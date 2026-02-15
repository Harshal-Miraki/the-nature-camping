'use client';

import { motion } from 'framer-motion';
import { useBooking } from '@/components/BookingProvider';

export default function CTASection() {
    const { openBooking } = useBooking();

    return (
        <section id="contact" className="bg-[var(--background)] py-32 px-4 md:px-20 overflow-hidden relative">
            <div className="max-w-4xl mx-auto text-center relative z-10">

                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    viewport={{ once: true }}
                    className="space-y-8"
                >
                    <h2 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold text-[var(--foreground)] tracking-tight leading-[0.9]">
                        Ready to <br /> <span className="text-[var(--color-brand-primary)] italic">disappear?</span>
                    </h2>

                    <p className="text-xl md:text-2xl font-sans text-zinc-500 max-w-lg mx-auto leading-relaxed">
                        Leave the noise behind. The stars are waiting for you.
                    </p>

                    <div className="pt-8">
                        <button
                            onClick={openBooking}
                            className="inline-block bg-[var(--foreground)] text-[var(--background)] px-10 py-5 rounded-full text-lg font-bold uppercase tracking-widest hover:bg-[var(--color-brand-primary)] hover:scale-105 transition-all duration-300 shadow-xl cursor-pointer"
                        >
                            Book Your Stay
                        </button>
                    </div>
                </motion.div>

            </div>

            {/* Background decoration */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] h-[140%] bg-gradient-to-r from-[var(--color-brand-primary)]/5 to-transparent blur-3xl rounded-full pointer-events-none opacity-50" />
        </section>
    );
}
