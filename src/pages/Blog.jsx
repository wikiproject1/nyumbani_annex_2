import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Tag, ArrowRight } from 'lucide-react';

const Blog = () => {
    const posts = [
        {
            title: 'Top 5 Coffee Tours in Moshi',
            desc: 'Discover the rich history of Kilimanjaro coffee and the best places to taste it.',
            image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=600',
            date: 'March 15, 2024',
            tag: 'Experience'
        },
        {
            title: 'How to Prepare for Your Kili Trek',
            desc: 'Expert tips on gear, physical prep, and what to expect on the mountain.',
            image: 'https://images.unsplash.com/photo-1589182397057-b82d719d3330?auto=format&fit=crop&q=80&w=600',
            date: 'March 10, 2024',
            tag: 'Guide'
        },
        {
            title: 'Best Time to Visit Kilimanjaro Region',
            desc: 'A breakdown of seasons and weather patterns in Northern Tanzania.',
            image: 'https://images.unsplash.com/photo-1510797215324-95aa89f43c33?auto=format&fit=crop&q=80&w=600',
            date: 'March 5, 2024',
            tag: 'Travel Tips'
        }
    ];

    return (
        <div className="bg-white min-h-screen">
            <section className="bg-secondary/30 py-20">
                <div className="container mx-auto px-4 text-center">
                    <h1 className="text-5xl font-serif font-bold text-primary mb-4">Travel Blog</h1>
                    <p className="text-gray-600 max-w-2xl mx-auto">Tips, stories, and guides for your amazing Tanzania adventure.</p>
                </div>
            </section>

            <div className="container mx-auto px-4 py-24">
                {/* Featured Post */}
                <div className="relative h-[500px] rounded-3xl overflow-hidden mb-16 group cursor-pointer shadow-2xl">
                    <img src="https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80&w=1200" alt="Featured" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end p-12">
                        <div className="max-w-2xl space-y-4">
                            <span className="bg-accent text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest">Featured Post</span>
                            <h2 className="text-4xl font-serif font-bold text-white">Hidden Gems of Moshi: Beyond the Mountain</h2>
                            <p className="text-gray-300 text-lg">Explore the vibrant markets, local café culture, and secret waterfalls that only locals know about.</p>
                            <button className="flex items-center gap-2 text-white font-bold hover:text-accent transition-colors">Read Full Article <ArrowRight size={20} /></button>
                        </div>
                    </div>
                </div>

                {/* Post Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                    {posts.map((post, i) => (
                        <motion.div
                            key={i}
                            whileHover={{ y: -10 }}
                            className="group cursor-pointer"
                        >
                            <div className="relative h-64 rounded-2xl overflow-hidden mb-6 shadow-lg">
                                <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-lg text-[10px] font-bold uppercase tracking-widest text-primary">
                                    {post.tag}
                                </div>
                            </div>
                            <div className="flex items-center gap-4 text-gray-400 text-xs mb-3">
                                <Calendar size={14} /> {post.date}
                            </div>
                            <h3 className="text-xl font-serif font-bold text-primary mb-3 group-hover:text-accent transition-colors">{post.title}</h3>
                            <p className="text-gray-500 text-sm leading-relaxed mb-4">{post.desc}</p>
                            <button className="text-primary font-bold text-sm flex items-center gap-1 group-hover:translate-x-2 transition-transform">Read More <ArrowRight size={16} /></button>
                        </motion.div>
                    ))}
                </div>

                {/* Pagination placeholder */}
                <div className="mt-24 flex justify-center gap-4">
                    {[1, 2, 3].map(n => (
                        <button key={n} className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${n === 1 ? 'bg-primary text-white' : 'border border-border text-primary hover:bg-secondary/20'}`}>{n}</button>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Blog;
