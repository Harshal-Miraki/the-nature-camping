'use client';

import { useState, useEffect, useCallback } from 'react';
import { useBooking } from './BookingProvider';

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const { openBooking } = useBooking();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Home', href: '#home' },
        { name: 'About', href: '#about' },
        { name: 'Gallery', href: '#gallery' },
        { name: 'Location', href: '#location' },
        { name: 'Testimonials', href: '#testimonials' },
        { name: 'Pricing', href: '#pricing' },
    ];

    const scrollToSection = useCallback((e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>, href: string) => {
        e.preventDefault();
        const id = href.replace('#', '');
        const el = document.getElementById(id);
        if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
        setIsOpen(false);
    }, []);

    return (
        <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[95%] md:w-auto transition-all duration-300">
            <div className={`
        backdrop-blur-md rounded-full px-10 py-2.5 shadow-lg flex items-center justify-between md:justify-center transition-all duration-500
        ${scrolled
                    ? 'bg-white/70 border border-zinc-200/50 shadow-xl'
                    : 'bg-white/10 border border-white/20'
                }
      `}>

                {/* Logo / Brand (Mobile only) */}
                <div className="md:hidden -ml-4">
                    <img
                        src="https://ik.imagekit.io/1s1zyxkfn/logo-nature-text.png"
                        alt="Nature"
                        className={`h-8 w-auto object-contain transition-all duration-300 ${scrolled ? '' : 'brightness-0 invert'}`}
                    />
                </div>

                {/* Desktop Logo */}
                <div className="hidden md:block mr-8 w-32">
                    <img
                        src="https://ik.imagekit.io/1s1zyxkfn/logo-nature-text.png"
                        alt="Nature Logo"
                        className={`h-8 w-full object-contain transition-all duration-300 ${scrolled ? '' : 'brightness-0 invert'}`}
                    />
                </div>

                {/* Desktop Links */}
                <ul className="hidden md:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <li key={link.name}>
                            <a
                                href={link.href}
                                onClick={(e) => scrollToSection(e, link.href)}
                                className={`
                  text-sm font-medium tracking-wide transition-colors font-sans hover:scale-105 transform duration-200 cursor-pointer
                  ${scrolled
                                        ? 'text-zinc-600 hover:text-[var(--color-brand-primary)]'
                                        : 'text-white/90 hover:text-white hover:shadow-[0_0_20px_rgba(255,255,255,0.5)]'
                                    }
                `}
                            >
                                {link.name}
                            </a>
                        </li>
                    ))}
                    <li>
                        <button
                            onClick={() => { openBooking(); setIsOpen(false); }}
                            className="ml-4 bg-brand-primary text-white px-5 py-2 rounded-full text-sm font-light w-max hover:bg-brand-secondary transition-colors font-sans shadow-md cursor-pointer"
                        >
                            Book Now
                        </button>
                    </li>
                </ul>

                {/* Mobile Menu Button */}
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className={`md:hidden p-2 focus:outline-none cursor-pointer ${scrolled ? 'text-zinc-800' : 'text-white'}`}
                >
                    <div className="w-6 h-6 flex flex-col justify-center gap-1.5">
                        <span className={`block w-full h-0.5 transition-transform ${scrolled ? 'bg-zinc-800' : 'bg-white'} ${isOpen ? 'rotate-45 translate-y-2' : ''}`} />
                        <span className={`block w-full h-0.5 transition-opacity ${scrolled ? 'bg-zinc-800' : 'bg-white'} ${isOpen ? 'opacity-0' : ''}`} />
                        <span className={`block w-full h-0.5 transition-transform ${scrolled ? 'bg-zinc-800' : 'bg-white'} ${isOpen ? '-rotate-45 -translate-y-2' : ''}`} />
                    </div>
                </button>
            </div>

            {/* Mobile Menu Dropdown */}
            {isOpen && (
                <div className="absolute top-full mt-4 left-0 w-full md:hidden">
                    <div className="bg-black/80 backdrop-blur-xl rounded-2xl border border-white/10 p-4 flex flex-col gap-4 shadow-2xl animate-fade-in-up">
                        {navLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                className="text-white/80 hover:text-white text-lg font-medium text-center font-sans cursor-pointer"
                                onClick={(e) => scrollToSection(e, link.href)}
                            >
                                {link.name}
                            </a>
                        ))}
                        <button
                            onClick={() => { openBooking(); setIsOpen(false); }}
                            className="bg-brand-primary text-white w-full py-3 rounded-xl font-semibold mt-2 font-sans shadow-md hover:bg-brand-secondary transition-colors cursor-pointer"
                        >
                            Book Your Stay
                        </button>
                    </div>
                </div>
            )}
        </nav>
    );
}
