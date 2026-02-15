export default function Footer() {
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
                            <li><a href="#" className="hover:opacity-100">Destinations</a></li>
                            <li><a href="#" className="hover:opacity-100">Experiences</a></li>
                            <li><a href="#" className="hover:opacity-100">Gallery</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-bold mb-4">Company</h4>
                        <ul className="space-y-2 text-sm opacity-70">
                            <li><a href="#" className="hover:opacity-100">About</a></li>
                            <li><a href="#" className="hover:opacity-100">Contact</a></li>
                            <li><a href="#" className="hover:opacity-100">Privacy</a></li>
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
