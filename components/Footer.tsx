'use client';

export default function Footer() {
    const scrollTo = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
        e.preventDefault();
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    return (
        <footer className="bg-[var(--foreground)] text-[var(--background)] py-20 px-4 md:px-20">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start gap-12">

                <div>
                    <h2 className="text-3xl font-serif font-bold">Nature</h2>
                    <p className="mt-4 max-w-sm text-sm opacity-70 font-sans">
                        Reconnecting you with the wild spaces that heal the soul.
                        Premium camping experiences across the globe.
                    </p>
                </div>

                <div className="grid grid-cols-2 gap-16 font-sans">
                    <div>
                        <h4 className="font-bold mb-4">Explore</h4>
                        <ul className="space-y-2 text-sm opacity-70">
                            <li><a href="#location" onClick={(e) => scrollTo(e, 'location')} className="hover:opacity-100 cursor-pointer">Destinations</a></li>
                            <li><a href="#pricing" onClick={(e) => scrollTo(e, 'pricing')} className="hover:opacity-100 cursor-pointer">Experiences</a></li>
                            <li><a href="#gallery" onClick={(e) => scrollTo(e, 'gallery')} className="hover:opacity-100 cursor-pointer">Gallery</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-bold mb-4">Company</h4>
                        <ul className="space-y-2 text-sm opacity-70">
                            <li><a href="#about" onClick={(e) => scrollTo(e, 'about')} className="hover:opacity-100 cursor-pointer">About</a></li>
                            <li><a href="#contact" onClick={(e) => scrollTo(e, 'contact')} className="hover:opacity-100 cursor-pointer">Contact</a></li>
                            <li><a href="#testimonials" onClick={(e) => scrollTo(e, 'testimonials')} className="hover:opacity-100 cursor-pointer">Testimonials</a></li>
                        </ul>
                    </div>
                </div>

            </div>
            <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-white/20 text-center text-xs opacity-50 font-sans">
                © 2026 Nature Camping. All rights reserved.
            </div>
        </footer>
    );
}
