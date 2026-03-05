import React from 'react';
import { motion } from 'framer-motion';
import { Send, Phone, Mail, MapPin, Instagram } from 'lucide-react';

const Contact = () => {
    return (
        <div className="bg-white min-h-screen">
            <section className="bg-secondary/30 py-20">
                <div className="container mx-auto px-4 text-center">
                    <h1 className="text-5xl font-serif font-bold text-primary mb-4">Contact Us</h1>
                    <p className="text-gray-600 max-w-2xl mx-auto">Have questions or want to make a special request? We'd love to hear from you.</p>
                </div>
            </section>

            <div className="container mx-auto px-4 py-24">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
                    {/* Contact Info */}
                    <div className="space-y-12">
                        <div>
                            <h2 className="text-3xl font-serif font-bold text-primary mb-8">Get in Touch</h2>
                            <div className="space-y-8">
                                <div className="flex gap-6 items-start">
                                    <div className="w-12 h-12 bg-secondary/50 rounded-full flex items-center justify-center text-accent shrink-0">
                                        <Phone size={24} />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-primary mb-1">Call / WhatsApp</h3>
                                        <p className="text-gray-600">+255 (0) 123 456 789</p>
                                    </div>
                                </div>
                                <div className="flex gap-6 items-start">
                                    <div className="w-12 h-12 bg-secondary/50 rounded-full flex items-center justify-center text-accent shrink-0">
                                        <Mail size={24} />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-primary mb-1">Email</h3>
                                        <p className="text-gray-600">stay@nyumbaniannex.com</p>
                                    </div>
                                </div>
                                <div className="flex gap-6 items-start">
                                    <div className="w-12 h-12 bg-secondary/50 rounded-full flex items-center justify-center text-accent shrink-0">
                                        <MapPin size={24} />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-primary mb-1">Location</h3>
                                        <p className="text-gray-600">Kiboriloni, Moshi, Kilimanjaro, Tanzania</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="p-8 bg-dark rounded-3xl text-white">
                            <h3 className="text-xl font-bold mb-4">Follow Our Journey</h3>
                            <p className="text-gray-400 mb-6">See daily life at Nyumbani Annex and beautiful Moshi sunsets.</p>
                            <a href="#" className="flex items-center gap-2 text-accent font-bold hover:text-accent/80 transition-colors">
                                <Instagram size={20} /> @nyumbani_annex
                            </a>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="bg-white rounded-3xl shadow-2xl p-10 border border-border">
                        <form className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-xs uppercase tracking-widest font-bold text-gray-500">Name</label>
                                    <input type="text" className="w-full border-b border-gray-200 py-3 focus:outline-none focus:border-primary text-gray-700 bg-transparent" placeholder="Your Name" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs uppercase tracking-widest font-bold text-gray-500">Email</label>
                                    <input type="email" className="w-full border-b border-gray-200 py-3 focus:outline-none focus:border-primary text-gray-700 bg-transparent" placeholder="your@email.com" />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs uppercase tracking-widest font-bold text-gray-500">Subject</label>
                                <input type="text" className="w-full border-b border-gray-200 py-3 focus:outline-none focus:border-primary text-gray-700 bg-transparent" placeholder="How can we help?" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs uppercase tracking-widest font-bold text-gray-500">Message</label>
                                <textarea rows="4" className="w-full border-b border-gray-200 py-3 focus:outline-none focus:border-primary text-gray-700 bg-transparent resize-none" placeholder="Tell us more..."></textarea>
                            </div>
                            <button className="w-full bg-primary text-white py-4 rounded-xl font-bold hover:bg-primary/95 transition-all flex items-center justify-center gap-2">
                                <Send size={18} /> Send Message
                            </button>
                        </form>
                    </div>
                </div>
            </div>

            {/* Map Placeholder */}
            <section className="h-[400px] bg-gray-100 grayscale hover:grayscale-0 transition-all duration-700">
                <div className="w-full h-full flex items-center justify-center text-gray-400">
                    <div className="text-center">
                        <MapPin size={48} className="mx-auto mb-4 opacity-20" />
                        <p className="font-serif italic text-lg text-gray-400">Interactive Map Integration Coming Soon</p>
                        <p className="text-sm">Kiboriloni, Moshi</p>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Contact;
