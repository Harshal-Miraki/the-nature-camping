'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function SplashScreen({ children }: { children: React.ReactNode }) {
    const [showSplash, setShowSplash] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => {
            setShowSplash(false);
        }, 2400);
        return () => clearTimeout(timer);
    }, []);

    return (
        <>
            <AnimatePresence>
                {showSplash && (
                    <motion.div
                        key="splash"
                        initial={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                        className="fixed inset-0 z-[99999] flex items-center justify-center" style={{ backgroundColor: '#EDE8DA' }}
                    >
                        {/* Subtle radial glow behind logo */}
                        <div className="absolute w-[300px] h-[300px] bg-[var(--color-brand-primary)]/15 rounded-full blur-[100px] pointer-events-none" />

                        <div className="relative flex flex-col items-center gap-8">
                            {/* Logo animation */}
                            <motion.div
                                initial={{ scale: 0.5, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                transition={{
                                    duration: 0.8,
                                    ease: [0.22, 1, 0.36, 1],
                                    delay: 0.1,
                                }}
                            >
                                <motion.img
                                    src="/logo.jpg"
                                    alt="Nature Camping"
                                    className="w-44 h-44 md:w-56 md:h-56 object-contain"
                                />
                            </motion.div>

                            {/* Brand text */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.5, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                                className="text-center"
                            >
                                <h1 className="text-2xl md:text-3xl font-serif font-bold text-[var(--foreground)] tracking-wide">
                                    The Nature <span className="text-[var(--color-brand-primary)] italic">Camping</span>
                                </h1>
                                <motion.p
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 0.5 }}
                                    transition={{ delay: 0.9, duration: 0.5 }}
                                    className="text-[var(--foreground)]/40 font-sans text-xs md:text-sm tracking-[0.3em] uppercase mt-2"
                                >
                                    Reconnect with Nature
                                </motion.p>
                            </motion.div>

                            {/* Loading bar */}
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.8, duration: 0.3 }}
                                className="w-32 h-[2px] bg-[var(--foreground)]/10 rounded-full overflow-hidden mt-2"
                            >
                                <motion.div
                                    initial={{ x: '-100%' }}
                                    animate={{ x: '0%' }}
                                    transition={{ delay: 0.9, duration: 1.3, ease: [0.22, 1, 0.36, 1] }}
                                    className="h-full w-full bg-gradient-to-r from-[var(--color-brand-primary)] to-[var(--color-brand-primary)]/60 rounded-full"
                                />
                            </motion.div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Main content - render immediately but hidden behind splash */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: showSplash ? 0 : 1 }}
                transition={{ duration: 0.4, delay: 0.1 }}
            >
                {children}
            </motion.div>
        </>
    );
}
