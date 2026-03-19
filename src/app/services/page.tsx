"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import { Reveal, StaggerContainer, StaggerItem } from "@/components/motion/Reveal";
import { Camera, Video, Settings, Monitor, CheckCircle2 } from "lucide-react";
import { MagneticCursor } from "@/components/motion/MagneticCursor";
import { cn } from "@/lib/utils";

const servicesData = [
    {
        id: "mirror-booths",
        title: "Mirror Photobooths",
        icon: Camera,
        description: "Our premium interactive mirror booths are the ultimate attraction for any event. Featuring instant printing, custom animations, and social sharing.",
        features: ["4K Instant Printing", "Custom Animation Overlays", "Luxury Props & Backdrop", "Online Live Gallery"],
        image: "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=2070&auto=format&fit=crop",
    },
    {
        id: "video-production",
        title: "Video Production",
        icon: Video,
        description: "Cinematic storytelling that captures the essence of your brand or event. From corporate films to high-octane event highlights.",
        features: ["Multi-Cam 4K Coverage", "Ariel Drone Cinematography", "Professional Post-Editing", "Direction & Scripting"],
        image: "https://images.unsplash.com/photo-1492691523567-6170d425339a?q=80&w=2070&auto=format&fit=crop",
    },
    {
        id: "tech-rentals",
        title: "Event Tech Rentals",
        icon: Settings,
        description: "Providing the technical backbone for Chennai's biggest events. High-end audio, lighting, and visual technology.",
        features: ["Line Array Sound Systems", "Intelligent Stage Lighting", "4K Projection Mapping", "Technical Operators"],
        image: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=2070&auto=format&fit=crop",
    },
    {
        id: "virtual-production",
        title: "Virtual Production",
        icon: Monitor,
        description: "Step into the future with our virtual production studio. Real-time rendering and LED wall environments for immersive shoots.",
        features: ["LED Wall Environments", "Real-time Unreal Engine rendering", "Hybrid Live Events", "Interactive Stage Content"],
        image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=2070&auto=format&fit=crop",
    },
];

export default function ServicesPage() {
    const containerRef = useRef(null);

    return (
        <div ref={containerRef} className="pt-32 pb-20 bg-primary min-h-screen">
            <MagneticCursor />

            <div className="max-w-7xl mx-auto px-6 mb-20">
                <Reveal>
                    <span className="text-accent font-bold uppercase tracking-widest text-sm mb-4 block">Our Expertise</span>
                </Reveal>
                <Reveal delay={0.3}>
                    <h1 className="text-5xl md:text-7xl font-display font-bold text-secondary mb-8 tracking-tighter">
                        Elevating Your <span className="text-accent italic font-light">Vision</span>
                    </h1>
                </Reveal>
                <Reveal delay={0.4}>
                    <p className="text-xl text-secondary/60 max-w-2xl leading-relaxed">
                        Discover our range of creative services designed to leave a lasting impact. From technical rentals to full-scale cinematic productions.
                    </p>
                </Reveal>
            </div>

            <div className="space-y-40">
                {servicesData.map((service, index) => (
                    <ServiceSection key={service.id} service={service} index={index} />
                ))}
            </div>
        </div>
    );
}

function ServiceSection({ service, index }: { service: any; index: number }) {
    const isEven = index % 2 === 0;

    return (
        <section id={service.id} className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className={isEven ? "order-1" : "order-1 lg:order-2"}>
                <Reveal>
                    <div className="w-16 h-16 bg-accent/10 rounded-2xl flex items-center justify-center text-accent mb-8 shadow-sm">
                        <service.icon size={32} />
                    </div>
                </Reveal>
                <Reveal delay={0.3}>
                    <h2 className="text-4xl font-display font-bold text-secondary mb-6 tracking-tight">
                        {service.title}
                    </h2>
                </Reveal>
                <Reveal delay={0.4}>
                    <p className="text-lg text-secondary/60 mb-8 leading-relaxed">
                        {service.description}
                    </p>
                </Reveal>

                <StaggerContainer delay={0.5}>
                    <div className="space-y-4 mb-10">
                        {service.features.map((feature: string) => (
                            <StaggerItem key={feature}>
                                <div className="flex items-center gap-3 text-secondary/80">
                                    <CheckCircle2 size={20} className="text-accent shrink-0" />
                                    <span className="font-medium">{feature}</span>
                                </div>
                            </StaggerItem>
                        ))}
                    </div>
                </StaggerContainer>

                <Reveal delay={0.7}>
                    <button className="px-8 py-3 glass rounded-full font-bold hover:bg-secondary hover:text-white transition-all duration-300 shadow-sm border-secondary/10">
                        Get an Instant Quote
                    </button>
                </Reveal>
            </div>

            <div className={cn("relative group", isEven ? "order-2" : "order-2 lg:order-1")}>
                <div className="absolute inset-0 bg-accent/20 rounded-[3rem] blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                <motion.div
                    whileHover={{ scale: 1.02 }}
                    transition={{ duration: 0.5 }}
                    className="relative overflow-hidden rounded-[3rem] border border-white/50 shadow-2xl h-[500px]"
                >
                    <Image
                        src={service.image}
                        alt={service.title}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-1000"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-secondary/60 to-transparent flex items-end p-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                        <span className="text-white text-sm font-bold tracking-widest uppercase">BNP Production x {service.title}</span>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
