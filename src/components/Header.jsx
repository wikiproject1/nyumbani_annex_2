import React from 'react';
import { Menu, X, Phone, Calendar } from 'lucide-react';

const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = React.useState(false);

    const navLinks = [
        { name: 'Home', href: '/' },
        { name: 'Rooms', href: '/rooms' },
        { name: 'Gallery', href: '/gallery' },
        { name: 'Amenities', href: '/amenities' },
        { name: 'Location', href: '/location' },
        { name: 'Contact', href: '/contact' },
    ];

    return (
        <header className="fixed top-0 left-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-border">
            <div className="container mx-auto px-4 h-20 flex items-center justify-between">
                {/* Logo */}
                <div className="flex items-center gap-2">
                    <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                        <span className="text-white font-serif text-xl font-bold">N</span>
                    </div>
                    <div className="flex flex-col">
                        <span className="font-serif text-lg font-bold text-primary leading-tight">Nyumbani Annex</span>
                        <span className="text-[10px] uppercase tracking-[0.2em] text-accent font-semibold leading-tight">Holiday Home • Moshi</span>
                    </div>
                </div>

                {/* Desktop Nav */}
                <nav className="hidden md:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className="text-sm font-medium text-foreground hover:text-accent transition-colors duration-300"
                        >
                            {link.name}
                        </a>
                    ))}
                    <a
                        href="/book"
                        className="bg-primary text-white px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-primary/90 transition-all duration-300 shadow-sm hover:shadow-md flex items-center gap-2"
                    >
                        <Calendar size={16} />
                        Book Now
                    </a>
                </nav>

                {/* Mobile Menu Button */}
                <button
                    className="md:hidden text-foreground p-2"
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                >
                    {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* Mobile Nav */}
            {isMenuOpen && (
                <div className="md:hidden absolute top-20 left-0 w-full bg-white border-b border-border py-4 px-4 flex flex-col gap-4 shadow-xl animate-in slide-in-from-top duration-300">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className="text-base font-medium text-foreground hover:text-accent py-2"
                            onClick={() => setIsMenuOpen(false)}
                        >
                            {link.name}
                        </a>
                    ))}
                    <a
                        href="/book"
                        className="bg-primary text-white px-6 py-3 rounded-xl text-center font-semibold hover:bg-primary/90 transition-all duration-300 flex items-center justify-center gap-2"
                        onClick={() => setIsMenuOpen(false)}
                    >
                        <Calendar size={18} />
                        Book Now
                    </a>
                </div>
            )}
        </header>
    );
};

export default Header;
