import React from 'react';
import { motion } from 'framer-motion';
import { Mountain, Heart, Coffee, Shield } from 'lucide-react';

const About = () => {
    return (
        <div className="bg-white min-h-screen">
            <section className="bg-secondary/30 py-20">
                <div className="container mx-auto px-4 text-center">
                    <h1 className="text-5xl font-serif font-bold text-primary mb-4">About Nyumbani Annex</h1>
                    <p className="text-gray-600 max-w-2xl mx-auto">Discover the story behind our peaceful haven in the heart of Moshi.</p>
                </div>
            </section>

            <div className="container mx-auto px-4 py-24">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
                    <div className="relative">
                        <img src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=80&w=1000" alt="About Nyumbani" className="rounded-3xl shadow-2xl relative z-10" />
                        <div className="absolute -top-6 -left-6 w-full h-full border-2 border-accent rounded-3xl -z-10" />
                    </div>
                    <div className="space-y-6">
                        <h2 className="text-3xl font-serif font-bold text-primary">A Vision of African Luxury</h2>
                        <p className="text-gray-600 leading-relaxed">
                            Nyumbani Annex was born from a desire to create a space where modern luxury meets the raw beauty of Kilimanjaro's foothills.
                            The name "Nyumbani" means "at home" in Swahili, and that's exactly the feeling we strive to provide for every guest.
                        </p>
                        <p className="text-gray-600 leading-relaxed">
                            Whether you're here to conquer the mountain, explore the vibrant culture of Moshi, or simply find a quiet corner to write,
                            our home is designed to be your sanctuary.
                        </p>
                        <div className="grid grid-cols-2 gap-8 pt-6">
                            <div className="space-y-2">
                                <Mountain className="text-accent" />
                                <h4 className="font-bold text-primary">Mountain Views</h4>
                                <p className="text-sm text-gray-500">Wake up to the majestic sights of Mount Kilimanjaro.</p>
                            </div>
                            <div className="space-y-2">
                                <Heart className="text-accent" />
                                <h4 className="font-bold text-primary">Warm Hospitality</h4>
                                <p className="text-sm text-gray-500">Experienced hosts dedicated to your comfort.</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Philosophy */}
                <div className="p-16 bg-primary rounded-[3rem] text-white">
                    <div className="max-w-4xl mx-auto text-center space-y-8">
                        <h2 className="text-4xl font-serif font-bold italic">"Luxury is the ease of a peaceful mind and the comfort of a home that understands you."</h2>
                        <div className="w-20 h-1 bg-accent mx-auto" />
                        <p className="text-lg text-gray-300">
                            We believe in sustainable tourism, supporting local guides, and providing a space that feels personal and curated.
                            From the choice of linens to the garden plants, every detail at Nyumbani Annex tells a story of care and quality.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default About;
