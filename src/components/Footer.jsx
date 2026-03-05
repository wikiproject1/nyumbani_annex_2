import React from 'react';
import { Instagram, Facebook, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-dark text-white pt-20 pb-10">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                    {/* Brand Info */}
                    <div className="space-y-6">
                        <div className="flex items-center gap-3">
                            <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
                                <span className="text-white font-serif text-2xl font-bold">N</span>
                            </div>
                            <span className="font-serif text-2xl font-bold text-white">Nyumbani Annex</span>
                        </div>
                        <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
                            Luxury and nature at our 3-bedroom holiday home in Moshi. Your private sanctuary near Mount Kilimanjaro.
                        </p>
                        <div className="flex gap-4">
                            <a href="#" className="w-10 h-10 rounded-full border border-gray-700 flex items-center justify-center hover:bg-primary hover:border-primary transition-all duration-300">
                                <Instagram size={18} />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div className="space-y-6">
                        <h4 className="font-serif text-lg font-semibold">Explore</h4>
                        <ul className="space-y-4">
                            <li><a href="/" className="text-gray-400 hover:text-accent transition-colors">Home</a></li>
                            <li><a href="/rooms" className="text-gray-400 hover:text-accent transition-colors">Rooms & House</a></li>
                            <li><a href="/gallery" className="text-gray-400 hover:text-accent transition-colors">Gallery</a></li>
                            <li><a href="/amenities" className="text-gray-400 hover:text-accent transition-colors">Amenities</a></li>
                            <li><a href="/contact" className="text-gray-400 hover:text-accent transition-colors">Contact</a></li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div className="space-y-6">
                        <h4 className="font-serif text-lg font-semibold">Contact Us</h4>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-3">
                                <MapPin className="text-accent shrink-0" size={20} />
                                <span className="text-gray-400 text-sm">Kiboriloni, Moshi, Kilimanjaro, Tanzania</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Phone className="text-accent shrink-0" size={20} />
                                <span className="text-gray-400 text-sm">+255 (0) 123 456 789</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Mail className="text-accent shrink-0" size={20} />
                                <span className="text-gray-400 text-sm">stay@nyumbaniannex.com</span>
                            </li>
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div className="space-y-6">
                        <h4 className="font-serif text-lg font-semibold">Newsletter</h4>
                        <p className="text-gray-400 text-sm leading-relaxed">
                            Subscribe to get latest updates on tours and special offers.
                        </p>
                        <form className="flex flex-col gap-3">
                            <input
                                type="email"
                                placeholder="Your email address"
                                className="bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-accent transition-colors"
                                required
                            />
                            <button
                                type="submit"
                                className="bg-accent text-white px-6 py-3 rounded-lg text-sm font-semibold hover:bg-accent/90 transition-all duration-300 shadow-lg shadow-accent/20"
                            >
                                Subscribe Now
                            </button>
                        </form>
                    </div>
                </div>

                <div className="pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500 uppercase tracking-widest">
                    <p>© 2024 Nyumbani Annex. All rights reserved.</p>
                    <div className="flex gap-8">
                        <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
