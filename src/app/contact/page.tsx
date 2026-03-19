"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Reveal, StaggerContainer, StaggerItem } from "@/components/motion/Reveal";
import { MagneticCursor } from "@/components/motion/MagneticCursor";
import { Send, Phone, Mail, MapPin, CheckCircle } from "lucide-react";

export default function ContactPage() {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        // Simulate API call
        setTimeout(() => {
            setIsSubmitting(false);
            setIsSuccess(true);
        }, 2000);
    };

    return (
        <div className="pt-32 pb-40 bg-primary min-h-screen">
            <MagneticCursor />

            <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
                {/* Left Side: Contact Info */}
                <div>
                    <Reveal>
                        <span className="text-accent font-bold uppercase tracking-widest text-sm mb-4 block">Get in Touch</span>
                    </Reveal>
                    <Reveal delay={0.3}>
                        <h1 className="text-6xl md:text-8xl font-display font-bold text-secondary mb-8 tracking-tighter">
                            Let's Create <br />
                            <span className="text-accent italic font-light">Together</span>
                        </h1>
                    </Reveal>
                    <Reveal delay={0.4}>
                        <p className="text-xl text-secondary/60 max-w-lg mb-12 leading-relaxed">
                            Have a vision? We have the technical expertise and cinematic eye to bring it to life. Reach out for consultations, quotes, or collaborations.
                        </p>
                    </Reveal>

                    <StaggerContainer delay={0.5}>
                        <div className="space-y-8">
                            <ContactInfoItem icon={Phone} label="Call Us" value="+91 98765 43210" />
                            <ContactInfoItem icon={Mail} label="Email Us" value="hello@bnpproduction.com" />
                            <ContactInfoItem icon={MapPin} label="Visit Us" value="T. Nagar, Chennai, India" />
                        </div>
                    </StaggerContainer>

                    {/* Map Placeholder */}
                    <Reveal delay={0.8}>
                        <div className="mt-16 w-full h-[300px] glass rounded-[3rem] border-white/50 overflow-hidden relative shadow-2xl">
                            <div className="absolute inset-0 bg-[#E2E8F0] flex items-center justify-center">
                                <div className="text-center group cursor-pointer">
                                    <div className="w-12 h-12 bg-accent rounded-full mx-auto mb-4 flex items-center justify-center text-white shadow-lg animate-bounce">
                                        <MapPin size={24} />
                                    </div>
                                    <span className="font-bold text-secondary/60 uppercase tracking-widest text-sm">Interactive Map</span>
                                </div>
                            </div>
                            {/* Overlay with T. Nagar tag */}
                            <div className="absolute bottom-6 left-6 px-6 py-3 glass rounded-full text-secondary font-bold text-sm shadow-xl">
                                T. Nagar, Chennai
                            </div>
                        </div>
                    </Reveal>
                </div>

                {/* Right Side: Contact Form */}
                <div className="relative">
                    <div className="absolute inset-0 bg-accent/5 rounded-[4rem] blur-3xl -z-10" />

                    <AnimatePresence mode="wait">
                        {!isSuccess ? (
                            <motion.div
                                key="form"
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 1.05 }}
                                className="glass p-12 md:p-16 rounded-[4rem] border-white/50 shadow-2xl"
                            >
                                <form onSubmit={handleSubmit} className="space-y-8">
                                    <div className="space-y-6">
                                        <FormField label="Full Name" placeholder="John Doe" type="text" required />
                                        <FormField label="Email Address" placeholder="john@example.com" type="email" required />
                                        <FormField label="Service Type" placeholder="e.g., Cinematic Video" type="text" />
                                        <div className="space-y-2">
                                            <label className="text-sm font-bold uppercase tracking-wider text-secondary/60 px-4">Your Message</label>
                                            <textarea
                                                rows={4}
                                                placeholder="Tell us about your project..."
                                                className="w-full px-6 py-4 bg-white/50 border border-secondary/10 rounded-3xl focus:outline-none focus:ring-2 focus:ring-accent/20 transition-all resize-none"
                                                required
                                            />
                                        </div>
                                    </div>

                                    <button
                                        disabled={isSubmitting}
                                        className="w-full py-5 bg-secondary text-white rounded-full font-bold text-lg hover:bg-accent hover:shadow-2xl hover:shadow-accent/30 transition-all duration-300 flex items-center justify-center gap-3 disabled:opacity-70"
                                    >
                                        {isSubmitting ? (
                                            <div className="w-6 h-6 border-4 border-white border-t-transparent rounded-full animate-spin" />
                                        ) : (
                                            <>
                                                Send Message <Send size={20} />
                                            </>
                                        )}
                                    </button>
                                </form>
                            </motion.div>
                        ) : (
                            <motion.div
                                key="success"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="glass p-16 rounded-[4rem] border-white/50 shadow-2xl text-center"
                            >
                                <div className="w-24 h-24 bg-green-500 rounded-full mx-auto mb-8 flex items-center justify-center text-white shadow-xl">
                                    <CheckCircle size={48} />
                                </div>
                                <h2 className="text-4xl font-display font-bold text-secondary mb-4 tracking-tight">Message Sent!</h2>
                                <p className="text-secondary/60 mb-10 leading-relaxed text-lg">
                                    Thank you for reaching out. Our team will get back to you within 24 hours to discuss your masterpiece.
                                </p>
                                <button
                                    onClick={() => setIsSuccess(false)}
                                    className="px-8 py-4 border border-secondary/10 rounded-full font-bold hover:bg-secondary hover:text-white transition-all"
                                >
                                    Send Another
                                </button>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
}

function ContactInfoItem({ icon: Icon, label, value }: { icon: any; label: string; value: string }) {
    return (
        <div className="flex items-center gap-6 group cursor-pointer">
            <div className="w-14 h-14 bg-white border border-secondary/10 rounded-2xl flex items-center justify-center text-accent group-hover:scale-110 group-hover:bg-accent group-hover:text-white transition-all duration-300 shadow-sm">
                <Icon size={24} />
            </div>
            <div>
                <p className="text-secondary/40 text-xs font-bold uppercase tracking-widest mb-1">{label}</p>
                <p className="text-xl font-bold text-secondary group-hover:text-accent transition-colors">{value}</p>
            </div>
        </div>
    );
}

function FormField({ label, placeholder, type, required }: { label: string; placeholder: string; type: string; required?: boolean }) {
    return (
        <div className="space-y-2">
            <label className="text-sm font-bold uppercase tracking-wider text-secondary/60 px-4">{label}</label>
            <input
                type={type}
                required={required}
                placeholder={placeholder}
                className="w-full px-6 py-4 bg-white/50 border border-secondary/10 rounded-full focus:outline-none focus:ring-2 focus:ring-accent/20 transition-all"
            />
        </div>
    );
}
