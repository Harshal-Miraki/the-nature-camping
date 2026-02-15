'use client';

import { useState } from 'react';
import { motion, type Easing } from 'framer-motion';
import BookingModal from './BookingModal';
import {
    Tent,
    Flame,
    Music,
    UtensilsCrossed,
    Coffee,
    Mountain,
    Sunrise,
    Star,
    Camera,
    TreePine,
    Car,
    Clock,
    Users,
    AlertTriangle,
    Ship,
    MapPin,
    Check,
    Baby,
    ChevronRight,
} from 'lucide-react';

const packageIncludes = [
    { icon: Tent, text: 'Camping Tent Stay' },
    { icon: Flame, text: 'Bonfire Night' },
    { icon: Music, text: 'Music / DJ Night' },
    { icon: UtensilsCrossed, text: 'Veg / Non-Veg Dinner' },
    { icon: Coffee, text: 'Morning Tea' },
    { icon: Mountain, text: 'Famous Matheran Viewpoint' },
    { icon: Sunrise, text: 'Sunrise • Valley • Dam View' },
    { icon: Star, text: 'Stargazing Experience' },
    { icon: Camera, text: 'Scenic Photo Points' },
    { icon: TreePine, text: 'Nature Walk & Lake View' },
    { icon: Car, text: 'Parking Available' },
];

const schedule = [
    { time: '4:00 PM', event: 'Check-in' },
    { time: '8:00 – 9:30 PM', event: 'Dinner' },
    { time: '9:30 – 11:30 PM', event: 'Bonfire & Music' },
    { time: '6:00 AM', event: 'Early Morning Trek' },
    { time: 'After Trek', event: 'Morning Tea' },
    { time: '10:00 AM', event: 'Check-out' },
];

const childPolicy = [
    { label: '0 – 5 Years', detail: 'Free', icon: Baby },
    { label: '6 – 10 Years', detail: 'Half Charge', icon: Users },
    { label: 'Above 10 Years', detail: 'Full Charge', icon: Users },
];

const importantInfo = [
    'Eco-friendly No-Construction Camping',
    'Portable toilets available',
    'Trek is safe & guided',
    'Speed boating optional & chargeable',
    'Advance booking compulsory',
    'Limited slots available',
];

const containerVariants = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.1,
        },
    },
};

const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' as const } },
};

export default function PricingSection() {
    const [isModalOpen, setIsModalOpen] = useState(false);

    return (
        <>
            <BookingModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
            <section id="pricing" className="bg-[var(--background)] py-20 md:py-32 px-4 md:px-20 overflow-hidden relative">
                {/* Subtle background glow */}
                <div className="absolute top-0 right-0 w-[60%] h-[60%] bg-gradient-to-bl from-[var(--color-brand-primary)]/5 to-transparent blur-3xl rounded-full pointer-events-none" />
                <div className="absolute bottom-0 left-0 w-[40%] h-[40%] bg-gradient-to-tr from-[var(--color-brand-primary)]/3 to-transparent blur-3xl rounded-full pointer-events-none" />

                <div className="max-w-7xl mx-auto relative z-10">

                    {/* Section Header */}
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                        className="text-center mb-16 md:mb-24 space-y-4"
                    >
                        <span className="text-[var(--color-brand-primary)] font-sans tracking-widest text-xs md:text-sm uppercase font-bold">
                            Complete Camping Experience
                        </span>
                        <h2 className="text-4xl md:text-6xl font-serif font-bold text-[var(--foreground)] leading-tight">
                            One Night, <span className="text-[var(--color-brand-primary)] italic">Infinite Memories</span>
                        </h2>
                        <p className="max-w-2xl mx-auto text-zinc-500 font-sans text-base md:text-lg leading-relaxed">
                            Pali – Bhutivali Dam, Near Karjat. An all-inclusive escape into the wild, under the stars.
                        </p>
                    </motion.div>

                    {/* Main Pricing Card */}
                    <motion.div
                        initial={{ opacity: 0, y: 50, scale: 0.97 }}
                        whileInView={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{ duration: 0.8, ease: 'easeOut' }}
                        viewport={{ once: true }}
                        className="relative max-w-4xl mx-auto mb-16 md:mb-24"
                    >
                        {/* Glow behind card */}
                        <div className="absolute -inset-1 bg-gradient-to-r from-[var(--color-brand-primary)]/20 via-[var(--color-brand-primary)]/10 to-[var(--color-brand-primary)]/20 rounded-3xl blur-xl pointer-events-none" />

                        <div className="relative bg-white/60 backdrop-blur-md border border-[var(--color-brand-primary)]/15 rounded-3xl overflow-hidden shadow-xl">

                            {/* Card Header */}
                            <div className="bg-gradient-to-r from-[var(--foreground)] to-[var(--foreground)]/90 px-6 md:px-12 py-8 md:py-12 text-center relative overflow-hidden">
                                {/* Decorative lines */}
                                <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[var(--color-brand-primary)]/50 to-transparent" />

                                <span className="inline-block bg-[var(--color-brand-primary)] text-white text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] px-4 py-1.5 rounded-full mb-4 md:mb-6">
                                    All-Inclusive Package
                                </span>
                                <div className="flex items-baseline justify-center gap-2">
                                    <span className="text-5xl md:text-7xl font-serif font-bold text-white">₹1,499</span>
                                    <span className="text-lg md:text-xl text-white/60 font-sans">/ person</span>
                                </div>
                                <p className="mt-3 text-white/50 font-sans text-sm md:text-base">
                                    Everything you need for the perfect camping getaway
                                </p>
                            </div>

                            {/* Package Includes Grid */}
                            <div className="px-6 md:px-12 py-8 md:py-12">
                                <h3 className="text-xs md:text-sm font-sans font-bold uppercase tracking-widest text-[var(--color-brand-primary)] mb-6 md:mb-8">
                                    Package Includes
                                </h3>
                                <motion.div
                                    variants={containerVariants}
                                    initial="hidden"
                                    whileInView="visible"
                                    viewport={{ once: true }}
                                    className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4"
                                >
                                    {packageIncludes.map((item, i) => (
                                        <motion.div
                                            key={i}
                                            variants={itemVariants}
                                            className="flex items-center gap-3 md:gap-4 p-3 md:p-4 rounded-xl bg-[var(--background)]/80 hover:bg-[var(--background)] border border-transparent hover:border-[var(--color-brand-primary)]/10 transition-all duration-300 group"
                                        >
                                            <div className="shrink-0 w-9 h-9 md:w-10 md:h-10 rounded-full bg-[var(--color-brand-primary)]/10 flex items-center justify-center group-hover:bg-[var(--color-brand-primary)]/20 transition-colors">
                                                <item.icon className="w-4 h-4 md:w-5 md:h-5 text-[var(--color-brand-primary)]" strokeWidth={1.5} />
                                            </div>
                                            <span className="font-sans text-sm md:text-base text-[var(--foreground)]">{item.text}</span>
                                        </motion.div>
                                    ))}
                                </motion.div>

                                {/* Optional: Speed Boating */}
                                <div className="mt-6 md:mt-8 p-4 md:p-5 rounded-xl bg-blue-50/80 border border-blue-200/50 flex items-start gap-3 md:gap-4">
                                    <div className="shrink-0 w-9 h-9 md:w-10 md:h-10 rounded-full bg-blue-100 flex items-center justify-center">
                                        <Ship className="w-4 h-4 md:w-5 md:h-5 text-blue-600" strokeWidth={1.5} />
                                    </div>
                                    <div>
                                        <span className="font-sans font-semibold text-sm md:text-base text-[var(--foreground)]">Speed Boating</span>
                                        <span className="ml-2 text-[10px] md:text-xs font-bold uppercase tracking-wider text-blue-600 bg-blue-100 px-2 py-0.5 rounded-full">Optional</span>
                                        <p className="text-xs md:text-sm text-zinc-500 font-sans mt-1">Charges as per operator • Subject to availability</p>
                                    </div>
                                </div>
                            </div>

                            {/* CTA inside card */}
                            <div className="px-6 md:px-12 pb-8 md:pb-12">
                                <button
                                    onClick={() => setIsModalOpen(true)}
                                    className="block w-full bg-[var(--foreground)] text-[var(--background)] text-center px-8 py-4 md:py-5 rounded-full text-base md:text-lg font-bold uppercase tracking-widest hover:bg-[var(--color-brand-primary)] hover:scale-[1.02] transition-all duration-300 shadow-lg cursor-pointer"
                                >
                                    Book Now
                                    <ChevronRight className="inline-block w-5 h-5 ml-2 -mt-0.5" />
                                </button>
                            </div>
                        </div>
                    </motion.div>

                    {/* Info Cards Row */}
                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8"
                    >
                        {/* Schedule Card */}
                        <motion.div
                            variants={itemVariants}
                            className="bg-white/40 backdrop-blur-sm border border-[var(--foreground)]/5 rounded-2xl p-6 md:p-8 hover:bg-white/70 transition-colors duration-500"
                        >
                            <div className="flex items-center gap-3 mb-6">
                                <div className="w-10 h-10 rounded-full bg-[var(--color-brand-primary)]/10 flex items-center justify-center">
                                    <Clock className="w-5 h-5 text-[var(--color-brand-primary)]" strokeWidth={1.5} />
                                </div>
                                <h3 className="font-serif text-xl md:text-2xl font-bold text-[var(--foreground)]">Schedule</h3>
                            </div>
                            <div className="space-y-4">
                                {schedule.map((s, i) => (
                                    <div key={i} className="flex items-start gap-3">
                                        <div className="shrink-0 mt-1.5 w-2 h-2 rounded-full bg-[var(--color-brand-primary)]" />
                                        <div className="flex flex-col sm:flex-row sm:items-baseline sm:gap-2">
                                            <span className="font-sans font-semibold text-sm text-[var(--foreground)]">{s.time}</span>
                                            <span className="font-sans text-sm text-zinc-500">{s.event}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>

                        {/* Child Policy Card */}
                        <motion.div
                            variants={itemVariants}
                            className="bg-white/40 backdrop-blur-sm border border-[var(--foreground)]/5 rounded-2xl p-6 md:p-8 hover:bg-white/70 transition-colors duration-500"
                        >
                            <div className="flex items-center gap-3 mb-6">
                                <div className="w-10 h-10 rounded-full bg-[var(--color-brand-primary)]/10 flex items-center justify-center">
                                    <Users className="w-5 h-5 text-[var(--color-brand-primary)]" strokeWidth={1.5} />
                                </div>
                                <h3 className="font-serif text-xl md:text-2xl font-bold text-[var(--foreground)]">Child Policy</h3>
                            </div>
                            <div className="space-y-4">
                                {childPolicy.map((c, i) => (
                                    <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-[var(--background)]/80">
                                        <div className="flex items-center gap-3">
                                            <c.icon className="w-4 h-4 text-[var(--color-brand-primary)]" strokeWidth={1.5} />
                                            <span className="font-sans text-sm text-[var(--foreground)]">{c.label}</span>
                                        </div>
                                        <span className="font-sans text-sm font-semibold text-[var(--color-brand-primary)]">{c.detail}</span>
                                    </div>
                                ))}
                            </div>
                        </motion.div>

                        {/* Important Info Card */}
                        <motion.div
                            variants={itemVariants}
                            className="bg-white/40 backdrop-blur-sm border border-[var(--foreground)]/5 rounded-2xl p-6 md:p-8 hover:bg-white/70 transition-colors duration-500"
                        >
                            <div className="flex items-center gap-3 mb-6">
                                <div className="w-10 h-10 rounded-full bg-[var(--color-brand-primary)]/10 flex items-center justify-center">
                                    <AlertTriangle className="w-5 h-5 text-[var(--color-brand-primary)]" strokeWidth={1.5} />
                                </div>
                                <h3 className="font-serif text-xl md:text-2xl font-bold text-[var(--foreground)]">Good to Know</h3>
                            </div>
                            <div className="space-y-3">
                                {importantInfo.map((info, i) => (
                                    <div key={i} className="flex items-start gap-3">
                                        <Check className="w-4 h-4 mt-0.5 text-[var(--color-brand-primary)] shrink-0" strokeWidth={2} />
                                        <span className="font-sans text-sm text-zinc-600">{info}</span>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    </motion.div>

                    {/* Location Footer */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                        viewport={{ once: true }}
                        className="mt-12 md:mt-16 text-center"
                    >
                        <div className="inline-flex items-center gap-2 text-zinc-500 font-sans text-sm">
                            <MapPin className="w-4 h-4 text-[var(--color-brand-primary)]" />
                            <span>Pali – Bhutivali Dam, Near Karjat</span>
                        </div>
                    </motion.div>

                </div>
            </section>
        </>
    );
}
