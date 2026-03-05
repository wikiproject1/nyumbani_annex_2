import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Users, Home as HomeIcon, MapPin, Star, ArrowRight } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const Home = ({ onOpenBooking }) => {
    const stockImages = {
        hero: 'https://images.unsplash.com/photo-1510797215324-95aa89f43c33?auto=format&fit=crop&q=80&w=1920',
        livingRoom: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=800',
        garden: 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&q=80&w=800',
        bedroom: 'https://images.unsplash.com/photo-1590608897129-79da98d15969?auto=format&fit=crop&q=80&w=800',
        kitchen: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&q=80&w=800',
    };

    const features = [
        { icon: <HomeIcon className="text-accent" />, title: '3 Bedrooms', desc: 'Space for everyone' },
        { icon: <Users className="text-accent" />, title: '6 Guests', desc: 'Perfect for families' },
        { icon: <MapPin className="text-accent" />, title: 'Moshi Town', desc: 'Prime location' },
        { icon: <Star className="text-accent" />, title: 'Luxury Stay', desc: 'Premium comfort' },
    ];

    const experiences = [
        { title: 'Kilimanjaro Trekking', image: 'https://images.unsplash.com/photo-1589182397057-b82d719d3330?auto=format&fit=crop&q=80&w=600' },
        { title: 'Materuni Waterfalls', image: 'https://images.unsplash.com/photo-1433086566005-c73c3fa36173?auto=format&fit=crop&q=80&w=600' },
        { title: 'Coffee Tours', image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=600' },
    ];

    return (
        <div className="overflow-hidden">
            {/* Hero Section */}
            <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <img
                        src={stockImages.hero}
                        alt="Nyumbani Annex View"
                        className="w-full h-full object-cover scale-105 animate-pulse-slow"
                    />
                    <div className="absolute inset-0 bg-black/40" />
                </div>

                <div className="container mx-auto px-4 relative z-10 text-center text-white">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="text-5xl md:text-7xl font-serif font-bold mb-6"
                    >
                        Experience Peace in Moshi
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="text-xl md:text-2xl mb-12 font-light tracking-wide"
                    >
                        Stay at Nyumbani Annex - Your Home Near Mount Kilimanjaro
                    </motion.p>
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.4 }}
                        className="flex flex-col md:flex-row items-center justify-center gap-6"
                    >
                        <button
                            onClick={onOpenBooking}
                            className="bg-accent text-white px-10 py-4 rounded-full text-lg font-semibold hover:bg-accent/90 transition-all transform hover:scale-105 shadow-xl"
                        >
                            Check Availability
                        </button>
                        <button className="bg-white/10 backdrop-blur-md border border-white/30 text-white px-10 py-4 rounded-full text-lg font-semibold hover:bg-white/20 transition-all transform hover:scale-105">
                            View Gallery
                        </button>
                    </motion.div>
                </div>
            </section>

            {/* Quick Booking Widget */}
            <section className="container mx-auto px-4 -mt-16 relative z-20">
                <div className="bg-white rounded-2xl shadow-2xl p-8 grid grid-cols-1 md:grid-cols-4 gap-6 items-end">
                    <div className="space-y-2">
                        <label className="text-xs uppercase tracking-widest font-bold text-gray-500">Check-In</label>
                        <input type="date" className="w-full border-b border-gray-200 py-2 focus:outline-none focus:border-primary text-gray-700" />
                    </div>
                    <div className="space-y-2">
                        <label className="text-xs uppercase tracking-widest font-bold text-gray-500">Check-Out</label>
                        <input type="date" className="w-full border-b border-gray-200 py-2 focus:outline-none focus:border-primary text-gray-700" />
                    </div>
                    <div className="space-y-2">
                        <label className="text-xs uppercase tracking-widest font-bold text-gray-500">Guests</label>
                        <select className="w-full border-b border-gray-200 py-2 focus:outline-none focus:border-primary text-gray-700 bg-transparent">
                            <option>1 Guest</option>
                            <option>2 Guests</option>
                            <option>3 Guests</option>
                            <option>4 Guests</option>
                            <option>5 Guests</option>
                            <option>6 Guests</option>
                        </select>
                    </div>
                    <button
                        onClick={onOpenBooking}
                        className="w-full bg-primary text-white py-4 rounded-xl font-bold hover:bg-primary/95 transition-all"
                    >
                        Find Availability
                    </button>
                </div>
            </section>

            {/* Property Overview */}
            <section className="py-24 bg-secondary/30">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-16">
                        <span className="text-accent font-bold uppercase tracking-widest text-sm">Welcome Home</span>
                        <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mt-4">Your Private Sanctuary</h2>
                    </div>
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
                        {features.map((f, i) => (
                            <motion.div
                                key={i}
                                whileHover={{ y: -5 }}
                                className="bg-white p-8 rounded-2xl shadow-sm border border-border text-center"
                            >
                                <div className="flex justify-center mb-4">{f.icon}</div>
                                <h3 className="font-bold text-primary mb-2">{f.title}</h3>
                                <p className="text-gray-500 text-sm whitespace-nowrap">{f.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Showcase Grid */}
            <section className="py-24">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        <div className="lg:col-span-2 relative overflow-hidden rounded-3xl group h-[400px]">
                            <img src={stockImages.livingRoom} alt="Living Room" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-8">
                                <h3 className="text-white text-3xl font-serif font-bold">Spacious Living Area</h3>
                            </div>
                        </div>
                        <div className="relative overflow-hidden rounded-3xl group h-[400px]">
                            <img src={stockImages.garden} alt="Garden" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-8">
                                <h3 className="text-white text-3xl font-serif font-bold">Private Garden</h3>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Call to Action */}
            <section className="py-24 bg-secondary">
                <div className="container mx-auto px-4 text-center">
                    <h2 className="text-4xl md:text-6xl font-serif font-bold text-primary mb-8">Ready to start your journey?</h2>
                    <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto">Contact us directly via WhatsApp or Email to secure your dates at Nyumbani Annex.</p>
                    <button
                        onClick={onOpenBooking}
                        className="bg-primary text-white px-12 py-5 rounded-full text-xl font-bold hover:bg-primary/95 shadow-2xl transition-all"
                    >
                        Book Your Stay Today
                    </button>
                </div>
            </section>
        </div>
    );
};

export default Home;
