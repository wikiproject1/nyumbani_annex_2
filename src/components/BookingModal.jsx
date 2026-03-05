import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Calendar, Users, Send, CheckCircle, Phone } from 'lucide-react';

const BookingModal = ({ isOpen, onClose }) => {
    const [step, setStep] = React.useState(1);
    const [formData, setFormData] = React.useState({
        name: '',
        email: '',
        phone: '',
        checkIn: '',
        checkOut: '',
        guests: 1,
        message: ''
    });
    const [isSubmitting, setIsSubmitting] = React.useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        try {
            const response = await fetch('http://localhost:5000/api/bookings', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });

            if (response.ok) {
                setStep(3);
            } else {
                alert('Something went wrong. Please try again.');
            }
        } catch (error) {
            console.error('Error submitting booking:', error);
            alert('Connection error. Is the server running?');
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={onClose}
                className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />

            <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                className="bg-white rounded-[2.5rem] w-full max-w-xl overflow-hidden relative z-10 shadow-2xl"
            >
                <button
                    onClick={onClose}
                    className="absolute top-6 right-6 p-2 rounded-full hover:bg-secondary/30 transition-colors z-20"
                >
                    <X size={24} className="text-primary" />
                </button>

                <div className="p-10">
                    {step === 1 && (
                        <div className="space-y-8">
                            <div className="text-center">
                                <h2 className="text-3xl font-serif font-bold text-primary mb-2">Book Your Stay</h2>
                                <p className="text-gray-500">Choose your preferred way to contact us.</p>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <a
                                    href="https://wa.me/2550123456789"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-4 bg-[#25D366]/10 p-6 rounded-2xl hover:bg-[#25D366]/20 transition-all border border-[#25D366]/20 group"
                                >
                                    <div className="w-12 h-12 bg-[#25D366] rounded-full flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform">
                                        <Phone size={24} />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-primary">WhatsApp</h3>
                                        <p className="text-xs text-gray-500">Instant Chat</p>
                                    </div>
                                </a>
                                <a
                                    href="mailto:stay@nyumbaniannex.com"
                                    className="flex items-center gap-4 bg-accent/10 p-6 rounded-2xl hover:bg-accent/20 transition-all border border-accent/20 group"
                                >
                                    <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform">
                                        <Send size={24} />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-primary">Email Us</h3>
                                        <p className="text-xs text-gray-500">Direct Inquiry</p>
                                    </div>
                                </a>
                            </div>

                            <div className="relative flex items-center gap-4 py-4">
                                <div className="flex-grow h-px bg-border" />
                                <span className="text-[10px] uppercase tracking-widest font-bold text-gray-400">Or use the form</span>
                                <div className="flex-grow h-px bg-border" />
                            </div>

                            <div className="grid grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-xs uppercase tracking-widest font-bold text-gray-400">Check-In</label>
                                    <input
                                        type="date"
                                        name="checkIn"
                                        onChange={handleChange}
                                        className="w-full border-b-2 border-border py-2 focus:outline-none focus:border-accent text-primary font-medium"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs uppercase tracking-widest font-bold text-gray-400">Check-Out</label>
                                    <input
                                        type="date"
                                        name="checkOut"
                                        onChange={handleChange}
                                        className="w-full border-b-2 border-border py-2 focus:outline-none focus:border-accent text-primary font-medium"
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs uppercase tracking-widest font-bold text-gray-400">Number of Guests</label>
                                <div className="flex items-center gap-4 bg-secondary/20 p-4 rounded-2xl">
                                    <Users className="text-accent" />
                                    <select
                                        name="guests"
                                        onChange={handleChange}
                                        className="w-full bg-transparent focus:outline-none font-bold text-primary"
                                    >
                                        {[1, 2, 3, 4, 5, 6].map(n => <option key={n} value={n}>{n} Guests</option>)}
                                    </select>
                                </div>
                            </div>

                            <button
                                onClick={() => setStep(2)}
                                className="w-full bg-primary text-white py-5 rounded-2xl font-bold text-lg hover:bg-primary/95 transition-all"
                            >
                                Continue Booking
                            </button>
                        </div>
                    )}

                    {step === 2 && (
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="text-center mb-8">
                                <h2 className="text-3xl font-serif font-bold text-primary mb-2">Almost There</h2>
                                <p className="text-gray-500">Tell us a bit about yourself.</p>
                            </div>

                            <div className="space-y-4">
                                <input
                                    required
                                    type="text"
                                    name="name"
                                    placeholder="Full Name"
                                    onChange={handleChange}
                                    className="w-full bg-secondary/20 p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent/20"
                                />
                                <input
                                    required
                                    type="email"
                                    name="email"
                                    placeholder="Email Address"
                                    onChange={handleChange}
                                    className="w-full bg-secondary/20 p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent/20"
                                />
                                <input
                                    type="tel"
                                    name="phone"
                                    placeholder="Phone Number (WhatsApp preferred)"
                                    onChange={handleChange}
                                    className="w-full bg-secondary/20 p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent/20"
                                />
                                <textarea
                                    name="message"
                                    placeholder="Any special requests or details about your trip?"
                                    onChange={handleChange}
                                    className="w-full bg-secondary/20 p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent/20 h-32 resize-none"
                                />
                            </div>

                            <div className="flex gap-4">
                                <button
                                    type="button"
                                    onClick={() => setStep(1)}
                                    className="flex-1 bg-secondary text-primary py-4 rounded-xl font-bold hover:bg-secondary/80 transition-all font-sans"
                                >
                                    Back
                                </button>
                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="flex-[2] bg-primary text-white py-4 rounded-xl font-bold hover:bg-primary/95 transition-all flex items-center justify-center gap-2"
                                >
                                    {isSubmitting ? 'Sending...' : <><Send size={18} /> Confirm Request</>}
                                </button>
                            </div>
                        </form>
                    )}

                    {step === 3 && (
                        <div className="text-center py-12 space-y-6">
                            <div className="flex justify-center">
                                <CheckCircle size={80} className="text-accent animate-bounce" />
                            </div>
                            <h2 className="text-4xl font-serif font-bold text-primary">Request Sent!</h2>
                            <p className="text-gray-500 leading-relaxed">
                                Thank you for choosing Nyumbani Annex. We've received your booking request and will get back to you within 24 hours to confirm availability.
                            </p>
                            <button
                                onClick={onClose}
                                className="bg-primary text-white px-10 py-4 rounded-full font-bold hover:bg-primary/95 transition-all"
                            >
                                Done
                            </button>
                        </div>
                    )}
                </div>
            </motion.div>
        </div>
    );
};

export default BookingModal;
