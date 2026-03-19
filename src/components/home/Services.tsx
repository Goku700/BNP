"use client";

import { motion } from "framer-motion";
import { CardMotion } from "@/components/motion/CardMotion";
import { Reveal, StaggerContainer, StaggerItem } from "@/components/motion/Reveal";
import { Camera, Video, Settings, Monitor, ArrowUpRight } from "lucide-react";
import Link from "next/link";

const services = [
    {
        title: "Mirror Photobooths",
        description: "Premium interactive mirror booths with instant printing and luxury animations.",
        icon: Camera,
        color: "bg-blue-500",
        href: "/services#mirror-booths",
    },
    {
        title: "Video Production",
        description: "Cinematic storytelling, corporate films, and high-end event coverage.",
        icon: Video,
        color: "bg-purple-500",
        href: "/services#video-production",
    },
    {
        title: "Event Tech Rentals",
        description: "State-of-the-art sound, lighting, and visual equipment for any scale.",
        icon: Settings,
        color: "bg-orange-500",
        href: "/services#tech-rentals",
    },
    {
        title: "Virtual Production",
        description: "Cutting-edge LED walls and real-time rendering for immersive environments.",
        icon: Monitor,
        color: "bg-teal-500",
        href: "/services#virtual-production",
    },
];

export default function Services() {
    return (
        <section className="py-24 px-6 bg-white relative overflow-hidden">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-16">
                    <div className="max-w-2xl">
                        <Reveal>
                            <h2 className="text-4xl md:text-5xl font-display font-bold text-secondary mb-6 tracking-tighter">
                                Experimental <span className="text-accent italic font-light">Services</span> That Push Boundaries
                            </h2>
                        </Reveal>
                        <Reveal delay={0.3}>
                            <p className="text-secondary/60 text-lg leading-relaxed">
                                We combine technical expertise with creative flair to deliver unforgettable experiences. From cinematic films to interactive event tech.
                            </p>
                        </Reveal>
                    </div>
                    <Reveal delay={0.4}>
                        <Link href="/services" className="text-accent font-bold flex items-center gap-2 group border-b border-accent/20 pb-2">
                            Explore All Services <ArrowUpRight size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                        </Link>
                    </Reveal>
                </div>

                <StaggerContainer>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {services.map((service, i) => (
                            <StaggerItem key={service.title}>
                                <CardMotion className="h-full">
                                    <div className="h-full p-8 glass rounded-[2rem] border-white/50 shadow-xl shadow-blue-500/5 group hover:shadow-accent/10 transition-all duration-500">
                                        <div className={`w-14 h-14 rounded-2xl ${service.color} flex items-center justify-center text-white mb-8 shadow-lg shadow-${service.color.split('-')[1]}-500/20`}>
                                            <service.icon size={28} />
                                        </div>
                                        <h3 className="text-2xl font-display font-bold text-secondary mb-4 tracking-tight">
                                            {service.title}
                                        </h3>
                                        <p className="text-secondary/60 mb-8 leading-relaxed">
                                            {service.description}
                                        </p>
                                        <Link href={service.href} className="text-secondary font-bold text-sm tracking-wider uppercase flex items-center gap-2 group-hover:text-accent transition-colors">
                                            Learn More <ArrowUpRight size={16} />
                                        </Link>
                                    </div>
                                </CardMotion>
                            </StaggerItem>
                        ))}
                    </div>
                </StaggerContainer>
            </div>
        </section>
    );
}
