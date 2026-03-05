import React from 'react';
import { motion } from 'framer-motion';
import { Wifi, Home, Coffee, Wind, Utensils, Waves, Car, Shield, Luggage, MapPin, Users } from 'lucide-react';

const Amenities = ({ onOpenBooking }) => {
    const amenityGroups = [
        {
            title: 'Comfort & Essentials',
            items: [
                { icon: <Wifi size={24} />, name: 'High-speed WiFi' },
                { icon: <Home size={24} />, name: '3 Bedrooms' },
                { icon: <Wind size={24} />, name: 'Air Conditioning' },
                { icon: <Shield size={24} />, name: 'Secure Compound' },
            ]
        },
        {
            title: 'Kitchen & Dining',
            items: [
                { icon: <Utensils size={24} />, name: 'Fully Equipped Kitchen' },
                { icon: <Coffee size={24} />, name: 'Coffee Maker' },
                { icon: <Waves size={24} />, name: 'Hot Water' },
                { icon: <Luggage size={24} />, name: 'Fridge & Storage' },
            ]
        },
        {
            title: 'Outdoor & Services',
            items: [
                { icon: <Home size={24} />, name: 'Private Garden' },
                { icon: <Car size={24} />, name: 'Free Secure Parking' },
                { icon: <MapPin size={24} />, name: 'Airport Pickup (Paid)' },
                { icon: <Users size={24} />, name: 'Work-friendly Space' },
            ]
        }
    ];

    return (
        <div className="bg-white min-h-screen">
            <section className="bg-secondary/30 py-20">
                <div className="container mx-auto px-4 text-center">
                    <h1 className="text-5xl font-serif font-bold text-primary mb-4">Amenities</h1>
                    <p className="text-gray-600 max-w-2xl mx-auto">Everything you need for a comfortable and productive stay in Moshi.</p>
                </div>
            </section>

            <div className="container mx-auto px-4 py-24">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
                    {amenityGroups.map((group, i) => (
                        <div key={i} className="space-y-8">
                            <h2 className="text-2xl font-serif font-bold text-primary border-b-2 border-accent inline-block pb-2">{group.title}</h2>
                            <ul className="space-y-6">
                                {group.items.map((item, j) => (
                                    <motion.li
                                        key={j}
                                        initial={{ opacity: 0, x: -10 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        transition={{ delay: j * 0.1 }}
                                        viewport={{ once: true }}
                                        className="flex items-center gap-4 text-gray-700 font-medium"
                                    >
                                        <div className="w-10 h-10 bg-secondary/30 rounded-full flex items-center justify-center text-accent">
                                            {item.icon}
                                        </div>
                                        {item.name}
                                    </motion.li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                {/* CTA section */}
                <div className="mt-24 p-12 bg-primary rounded-3xl text-center text-white">
                    <h3 className="text-3xl font-serif font-bold mb-6">Need anything else?</h3>
                    <p className="text-gray-300 mb-8 max-w-xl mx-auto">We are happy to assist with special requests, car rentals, or tour arrangements. Just let us know!</p>
                    <button
                        onClick={onOpenBooking}
                        className="bg-accent text-white px-8 py-3 rounded-full font-bold hover:bg-accent/90 transition-all"
                    >
                        Contact Host
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Amenities;
