"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { useRef } from "react";
import { Reveal, StaggerContainer, StaggerItem } from "@/components/motion/Reveal";
import { MagneticCursor } from "@/components/motion/MagneticCursor";
import { cn } from "@/lib/utils";
import Image from "next/image";

const milestones = [
    {
        year: "2014",
        title: "The Genesis",
        description: "BNP Production was founded with a single camera and a vision to redefine cinematic storytelling in Chennai.",
        icon: "🎬",
    },
    {
        year: "2017",
        title: "Experimental Event Tech",
        description: "Introduced the first Mirror Photobooth to the South Indian market, revolutionizing interactive event experiences.",
        icon: "🪞",
    },
    {
        year: "2020",
        title: "Virtual Production Hub",
        description: "Pivoted during the global shift to offer high-end virtual production and LED wall services for brand films.",
        icon: "🎥",
    },
    {
        year: "2023",
        title: "Premier Agency Status",
        description: "Recognized as Chennai's leading creative production house for experimental event services.",
        icon: "🌟",
    },
    {
        year: "2026",
        title: "The Future",
        description: "Continuing to push boundaries with AI-driven production and immersive event technologies.",
        icon: "🚀",
    },
];

export default function CompanyPage() {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"],
    });

    const scaleY = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001
    });

    return (
        <div ref={containerRef} className="pt-32 pb-40 bg-primary min-h-screen">
            <MagneticCursor />

            <div className="max-w-7xl mx-auto px-6 mb-32 text-center">
                <Reveal>
                    <span className="text-accent font-bold uppercase tracking-widest text-sm mb-4 block">Our Story</span>
                </Reveal>
                <Reveal delay={0.3}>
                    <h1 className="text-5xl md:text-8xl font-display font-bold text-secondary mb-8 tracking-tighter">
                        A Journey of <span className="text-accent italic font-light">Innovation</span>
                    </h1>
                </Reveal>
                <Reveal delay={0.4}>
                    <p className="text-xl text-secondary/60 max-w-3xl mx-auto leading-relaxed">
                        From humble beginnings to Chennai's premier production house, our path has been defined by a relentless pursuit of cinematic excellence and technical innovation.
                    </p>
                </Reveal>
            </div>

            <div className="max-w-4xl mx-auto px-6 relative">
                {/* Vertical Line */}
                <motion.div
                    className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-1 bg-secondary/10 origin-top hidden md:block"
                    style={{ scaleY }}
                />

                <div className="space-y-32">
                    {milestones.map((milestone, index) => (
                        <TimelineItem key={index} milestone={milestone} index={index} />
                    ))}
                </div>
            </div>

            {/* Founder Quote */}
            <section className="mt-40 max-w-5xl mx-auto px-6">
                <div className="glass p-12 md:p-20 rounded-[4rem] text-center border-white/50 shadow-2xl">
                    <Reveal>
                        <div className="w-20 h-20 bg-accent rounded-full mx-auto mb-10 overflow-hidden border-4 border-white shadow-lg relative">
                            <Image src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1974&auto=format&fit=crop" alt="Founder" fill className="object-cover" />
                        </div>
                    </Reveal>
                    <Reveal delay={0.3}>
                        <blockquote className="text-2xl md:text-4xl font-display font-medium text-secondary mb-10 leading-snug">
                            "We don't just capture moments; we create legacies. Our mission is to bridge the gap between imagination and reality through world-class production."
                        </blockquote>
                    </Reveal>
                    <Reveal delay={0.4}>
                        <p className="text-accent font-bold tracking-widest uppercase">Founder & Visionary — BNP Production</p>
                    </Reveal>
                </div>
            </section>
        </div>
    );
}

function TimelineItem({ milestone, index }: { milestone: any; index: number }) {
    const isEven = index % 2 === 0;

    return (
        <div className={cn("relative flex items-center justify-between gap-10 md:gap-20", isEven ? "md:flex-row-reverse" : "md:flex-row")}>
            <div className="hidden md:block w-1/2" />

            {/* Circle Marker */}
            <div className="absolute left-1/2 -translate-x-1/2 w-6 h-6 rounded-full bg-accent border-4 border-primary z-10 hidden md:block shadow-lg" />

            <motion.div
                whileInView={{ opacity: 1, x: 0 }}
                initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                viewport={{ once: true }}
                className="w-full md:w-1/2 p-8 glass rounded-[2.5rem] border-white/50 shadow-xl group hover:shadow-accent/5 transition-all duration-500"
            >
                <span className="text-4xl mb-4 block">{milestone.icon}</span>
                <span className="text-accent font-bold text-2xl font-display mb-2 block">{milestone.year}</span>
                <h3 className="text-2xl font-bold text-secondary mb-4 tracking-tight">{milestone.title}</h3>
                <p className="text-secondary/60 leading-relaxed">{milestone.description}</p>
            </motion.div>
        </div>
    );
}
