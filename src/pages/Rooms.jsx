import React from 'react';
import { motion } from 'framer-motion';
import { Bed, Bath, Utensils, Trees, Users, Wifi } from 'lucide-react';

const Rooms = ({ onOpenBooking }) => {
    const rooms = [
        {
            title: 'Master Bedroom 1',
            desc: 'Luxury en-suite room with a queen-size bed and garden view.',
            image: 'https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&q=80&w=800',
            amenities: ['En-suite', 'Queen Bed', 'Garden View', 'Workspace']
        },
        {
            title: 'Master Bedroom 2',
            desc: 'Spacious en-suite room, perfect for couples seeking privacy.',
            image: 'https://images.unsplash.com/photo-1560185127-6ed189bf02f4?auto=format&fit=crop&q=80&w=800',
            amenities: ['En-suite', 'Queen Bed', 'AC', 'Closet']
        },
        {
            title: 'Bedroom 3',
            desc: 'Comfortable twin room with easy access to the shared bathroom.',
            image: 'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&q=80&w=800',
            amenities: ['Shared Bath', 'Twin Beds', 'Garden Access']
        }
    ];

    return (
        <div className="bg-white">
            {/* Header */}
            <section className="bg-secondary/30 py-20">
                <div className="container mx-auto px-4 text-center">
                    <h1 className="text-5xl font-serif font-bold text-primary mb-4">Rooms & House</h1>
                    <p className="text-gray-600 max-w-2xl mx-auto">Explore the living spaces of Nyumbani Annex. Designed for comfort, privacy, and a touch of luxury.</p>
                </div>
            </section>

            {/* House Overview */}
            <section className="py-24">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-center mb-24">
                        <div className="col-span-2">
                            <img src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1200" alt="Full House" className="rounded-3xl shadow-2xl" />
                        </div>
                        <div className="space-y-8">
                            <h2 className="text-3xl font-serif font-bold text-primary">Your Entire Home</h2>
                            <p className="text-gray-600 leading-relaxed">
                                Nyumbani Annex is a private 3-bedroom holiday home located in a quiet neighborhood.
                                With 2 en-suite bathrooms, a fully equipped kitchen, and a lush garden, it's the ideal place for families or groups of colleagues.
                            </p>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="flex items-center gap-3 text-gray-700 font-medium">
                                    <Bed className="text-accent" /> 3 Bedrooms
                                </div>
                                <div className="flex items-center gap-3 text-gray-700 font-medium">
                                    <Bath className="text-accent" /> 3 Bathrooms
                                </div>
                                <div className="flex items-center gap-3 text-gray-700 font-medium">
                                    <Users className="text-accent" /> 6 Guests
                                </div>
                                <div className="flex items-center gap-3 text-gray-700 font-medium">
                                    <Trees className="text-accent" /> Large Garden
                                </div>
                            </div>
                            <button
                                onClick={onOpenBooking}
                                className="bg-primary text-white px-8 py-3 rounded-full font-bold hover:bg-primary/95 transition-all"
                            >
                                Book the Entire House
                            </button>
                        </div>
                    </div>

                    {/* Individual Rooms */}
                    <div className="space-y-24">
                        {rooms.map((room, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8 }}
                                viewport={{ once: true }}
                                className={`flex flex-col ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} gap-12 items-center`}
                            >
                                <div className="md:w-1/2">
                                    <img src={room.image} alt={room.title} className="rounded-2xl shadow-lg w-full h-[400px] object-cover" />
                                </div>
                                <div className="md:w-1/2 space-y-6">
                                    <h3 className="text-2xl font-serif font-bold text-primary">{room.title}</h3>
                                    <p className="text-gray-600 italic">"{room.desc}"</p>
                                    <ul className="grid grid-cols-2 gap-3">
                                        {room.amenities.map((a, j) => (
                                            <li key={j} className="text-sm border-l-2 border-accent pl-3 py-1 font-medium">{a}</li>
                                        ))}
                                    </ul>
                                    <button
                                        onClick={onOpenBooking}
                                        className="text-accent font-bold hover:underline"
                                    >
                                        Check Availability for this Room
                                    </button>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Rooms;
