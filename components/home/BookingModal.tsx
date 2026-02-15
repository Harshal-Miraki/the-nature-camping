'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, User, Phone, Calendar, Users, MessageSquare, Sparkles, TreePine } from 'lucide-react';

interface BookingModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function BookingModal({ isOpen, onClose }: BookingModalProps) {
    const [form, setForm] = useState({
        name: '',
        phone: '',
        date: '',
        guests: '',
        message: '',
    });
    const [submitted, setSubmitted] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        const text = [
            `*Booking Request - The Nature Camping*`,
            ``,
            `*Name:* ${form.name}`,
            `*Phone:* ${form.phone}`,
            `*Date:* ${form.date}`,
            `*Guests:* ${form.guests}`,
            form.message ? `*Message:* ${form.message}` : '',
        ]
            .filter(Boolean)
            .join('\n');

        const encoded = encodeURIComponent(text);
        const whatsappUrl = `https://wa.me/917391881222?text=${encoded}`;
        window.open(whatsappUrl, '_blank');
        setSubmitted(true);
    };

    const handleClose = () => {
        setSubmitted(false);
        setForm({ name: '', phone: '', date: '', guests: '', message: '' });
        onClose();
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="fixed inset-0 z-[9999] flex items-center justify-center p-4"
                    onClick={handleClose}
                >
                    {/* Backdrop */}
                    <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />

                    {/* Modal */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 30 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 30 }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                        onClick={(e) => e.stopPropagation()}
                        className="relative w-full max-w-lg bg-[var(--background)] rounded-3xl shadow-2xl overflow-hidden max-h-[90vh]"
                    >
                        {/* Hide webkit scrollbar */}
                        <style>{`
                            .booking-modal-scroll::-webkit-scrollbar { display: none; }
                        `}</style>

                        {/* Inner scrollable wrapper — data-lenis-prevent stops Lenis from hijacking scroll */}
                        <div
                            data-lenis-prevent
                            className="booking-modal-scroll overflow-y-auto max-h-[90vh]"
                            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
                        >
                            <AnimatePresence mode="wait">
                                {!submitted ? (
                                    /* ─── FORM VIEW ─── */
                                    <motion.div
                                        key="form"
                                        initial={{ opacity: 0, x: 0 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: -40 }}
                                        transition={{ duration: 0.3 }}
                                        className="booking-modal-scroll"
                                    >
                                        {/* Header */}
                                        <div className="bg-[var(--foreground)] px-6 md:px-8 py-6 md:py-8 text-center relative">
                                            <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[var(--color-brand-primary)]/50 to-transparent" />

                                            <button
                                                onClick={handleClose}
                                                className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors cursor-pointer"
                                                aria-label="Close modal"
                                            >
                                                <X className="w-4 h-4 text-white" />
                                            </button>

                                            <h3 className="text-2xl md:text-3xl font-serif font-bold text-white">
                                                Book Your <span className="text-[var(--color-brand-primary)] italic">Escape</span>
                                            </h3>
                                            <p className="mt-2 text-white/50 font-sans text-sm">
                                                Fill in the details and we'll connect on WhatsApp
                                            </p>
                                        </div>

                                        {/* Form */}
                                        <form onSubmit={handleSubmit} className="px-6 md:px-8 py-6 md:py-8 space-y-5">

                                            {/* Name */}
                                            <div className="space-y-1.5">
                                                <label htmlFor="booking-name" className="flex items-center gap-2 text-xs font-sans font-bold uppercase tracking-widest text-[var(--foreground)]/70">
                                                    <User className="w-3.5 h-3.5" /> Full Name
                                                </label>
                                                <input
                                                    id="booking-name"
                                                    name="name"
                                                    type="text"
                                                    required
                                                    value={form.name}
                                                    onChange={handleChange}
                                                    placeholder="Your full name"
                                                    className="w-full px-4 py-3 rounded-xl bg-white/60 border border-[var(--foreground)]/10 font-sans text-sm text-[var(--foreground)] placeholder:text-zinc-400 focus:outline-none focus:border-[var(--color-brand-primary)]/40 focus:ring-2 focus:ring-[var(--color-brand-primary)]/10 transition-all"
                                                />
                                            </div>

                                            {/* Phone */}
                                            <div className="space-y-1.5">
                                                <label htmlFor="booking-phone" className="flex items-center gap-2 text-xs font-sans font-bold uppercase tracking-widest text-[var(--foreground)]/70">
                                                    <Phone className="w-3.5 h-3.5" /> Phone Number
                                                </label>
                                                <input
                                                    id="booking-phone"
                                                    name="phone"
                                                    type="tel"
                                                    required
                                                    value={form.phone}
                                                    onChange={handleChange}
                                                    placeholder="+91 XXXXX XXXXX"
                                                    className="w-full px-4 py-3 rounded-xl bg-white/60 border border-[var(--foreground)]/10 font-sans text-sm text-[var(--foreground)] placeholder:text-zinc-400 focus:outline-none focus:border-[var(--color-brand-primary)]/40 focus:ring-2 focus:ring-[var(--color-brand-primary)]/10 transition-all"
                                                />
                                            </div>

                                            {/* Date & Guests row */}
                                            <div className="grid grid-cols-2 gap-4">
                                                <div className="space-y-1.5">
                                                    <label htmlFor="booking-date" className="flex items-center gap-2 text-xs font-sans font-bold uppercase tracking-widest text-[var(--foreground)]/70">
                                                        <Calendar className="w-3.5 h-3.5" /> Date
                                                    </label>
                                                    <input
                                                        id="booking-date"
                                                        name="date"
                                                        type="date"
                                                        required
                                                        value={form.date}
                                                        onChange={handleChange}
                                                        className="w-full px-4 py-3 rounded-xl bg-white/60 border border-[var(--foreground)]/10 font-sans text-sm text-[var(--foreground)] focus:outline-none focus:border-[var(--color-brand-primary)]/40 focus:ring-2 focus:ring-[var(--color-brand-primary)]/10 transition-all"
                                                    />
                                                </div>
                                                <div className="space-y-1.5">
                                                    <label htmlFor="booking-guests" className="flex items-center gap-2 text-xs font-sans font-bold uppercase tracking-widest text-[var(--foreground)]/70">
                                                        <Users className="w-3.5 h-3.5" /> Guests
                                                    </label>
                                                    <input
                                                        id="booking-guests"
                                                        name="guests"
                                                        type="number"
                                                        min="1"
                                                        required
                                                        value={form.guests}
                                                        onChange={handleChange}
                                                        placeholder="e.g. 4"
                                                        className="w-full px-4 py-3 rounded-xl bg-white/60 border border-[var(--foreground)]/10 font-sans text-sm text-[var(--foreground)] placeholder:text-zinc-400 focus:outline-none focus:border-[var(--color-brand-primary)]/40 focus:ring-2 focus:ring-[var(--color-brand-primary)]/10 transition-all"
                                                    />
                                                </div>
                                            </div>

                                            {/* Message */}
                                            <div className="space-y-1.5">
                                                <label htmlFor="booking-message" className="flex items-center gap-2 text-xs font-sans font-bold uppercase tracking-widest text-[var(--foreground)]/70">
                                                    <MessageSquare className="w-3.5 h-3.5" /> Message <span className="font-normal normal-case tracking-normal text-zinc-400">(optional)</span>
                                                </label>
                                                <textarea
                                                    id="booking-message"
                                                    name="message"
                                                    rows={3}
                                                    value={form.message}
                                                    onChange={handleChange}
                                                    placeholder="Any special requests or questions..."
                                                    className="w-full px-4 py-3 rounded-xl bg-white/60 border border-[var(--foreground)]/10 font-sans text-sm text-[var(--foreground)] placeholder:text-zinc-400 focus:outline-none focus:border-[var(--color-brand-primary)]/40 focus:ring-2 focus:ring-[var(--color-brand-primary)]/10 transition-all resize-none"
                                                />
                                            </div>

                                            {/* Submit Button */}
                                            <button
                                                type="submit"
                                                className="w-full flex items-center justify-center gap-3 bg-[#25D366] hover:bg-[#1ebe5a] text-white px-8 py-4 rounded-full text-base font-bold uppercase tracking-widest hover:scale-[1.02] transition-all duration-300 shadow-lg mt-2 cursor-pointer"
                                            >
                                                <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
                                                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                                                </svg>
                                                Book via WhatsApp
                                            </button>

                                            <p className="text-center text-xs text-zinc-400 font-sans">
                                                You'll be redirected to WhatsApp with your booking details
                                            </p>
                                        </form>
                                    </motion.div>
                                ) : (
                                    /* ─── SUCCESS / CONFIRMATION VIEW ─── */
                                    <motion.div
                                        key="success"
                                        initial={{ opacity: 0, x: 40 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0 }}
                                        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                                        className="px-6 md:px-8 py-12 md:py-16 text-center relative overflow-hidden"
                                    >
                                        {/* Background sparkle decoration */}
                                        <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
                                            <div className="absolute top-6 left-8 w-2 h-2 bg-[var(--color-brand-primary)]/30 rounded-full animate-pulse" />
                                            <div className="absolute top-16 right-12 w-3 h-3 bg-[var(--color-brand-primary)]/20 rounded-full animate-pulse" style={{ animationDelay: '0.5s' }} />
                                            <div className="absolute bottom-20 left-16 w-2.5 h-2.5 bg-[var(--color-brand-primary)]/25 rounded-full animate-pulse" style={{ animationDelay: '1s' }} />
                                            <div className="absolute bottom-12 right-10 w-2 h-2 bg-[var(--color-brand-primary)]/30 rounded-full animate-pulse" style={{ animationDelay: '0.3s' }} />
                                        </div>

                                        {/* Close button */}
                                        <button
                                            onClick={handleClose}
                                            className="absolute top-4 right-4 w-8 h-8 rounded-full bg-[var(--foreground)]/5 hover:bg-[var(--foreground)]/10 flex items-center justify-center transition-colors cursor-pointer"
                                            aria-label="Close modal"
                                        >
                                            <X className="w-4 h-4 text-[var(--foreground)]" />
                                        </button>

                                        {/* Animated icon */}
                                        <motion.div
                                            initial={{ scale: 0 }}
                                            animate={{ scale: 1 }}
                                            transition={{ delay: 0.1, type: 'spring', stiffness: 200, damping: 12 }}
                                            className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-[var(--color-brand-primary)]/10 mb-6"
                                        >
                                            <motion.div
                                                initial={{ rotate: -30 }}
                                                animate={{ rotate: 0 }}
                                                transition={{ delay: 0.3, type: 'spring', stiffness: 150 }}
                                            >
                                                <TreePine className="w-10 h-10 text-[var(--color-brand-primary)]" strokeWidth={1.5} />
                                            </motion.div>
                                        </motion.div>

                                        <motion.div
                                            initial={{ opacity: 0, y: 15 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ delay: 0.2, duration: 0.5 }}
                                            className="space-y-3 mb-8"
                                        >
                                            <h3 className="text-2xl md:text-3xl font-serif font-bold text-[var(--foreground)]">
                                                You're Almost <span className="text-[var(--color-brand-primary)] italic">There!</span>
                                            </h3>
                                            <div className="flex items-center justify-center gap-1.5 text-[var(--color-brand-primary)]">
                                                <Sparkles className="w-4 h-4" />
                                                <span className="text-xs font-sans font-bold uppercase tracking-widest">Booking Received</span>
                                                <Sparkles className="w-4 h-4" />
                                            </div>
                                        </motion.div>

                                        <motion.p
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ delay: 0.35, duration: 0.5 }}
                                            className="text-zinc-500 font-sans text-sm md:text-base leading-relaxed max-w-sm mx-auto mb-10"
                                        >
                                            Our team will reach out to you shortly to confirm your adventure. Get ready to unplug and unwind under the stars!
                                        </motion.p>

                                        <motion.button
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ delay: 0.5, duration: 0.4 }}
                                            onClick={handleClose}
                                            className="inline-block bg-[var(--foreground)] text-[var(--background)] px-8 py-3.5 rounded-full text-sm font-bold uppercase tracking-widest hover:bg-[var(--color-brand-primary)] hover:scale-[1.02] transition-all duration-300 shadow-lg cursor-pointer"
                                        >
                                            Back to Exploring
                                        </motion.button>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
