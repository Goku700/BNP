"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { Reveal, StaggerContainer, StaggerItem } from "@/components/motion/Reveal";
import { ArrowUpRight, PlayCircle } from "lucide-react";
import { MagneticCursor } from "@/components/motion/MagneticCursor";
import { cn } from "@/lib/utils";

const projects = [
    {
        title: "The Grand Wedding",
        category: "Cinematic Video",
        image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=2069&auto=format&fit=crop",
        wide: true,
    },
    {
        title: "Tech Summit 2025",
        category: "Event Tech",
        image: "https://images.unsplash.com/photo-1540575861501-7ad05823c93f?q=80&w=2070&auto=format&fit=crop",
        wide: false,
    },
    {
        title: "Luxury Gala",
        category: "Mirror Booth",
        image: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=2070&auto=format&fit=crop",
        wide: false,
    },
    {
        title: "Corporate Launch",
        category: "Virtual Production",
        image: "https://images.unsplash.com/photo-1505373673749-994bb0f01c99?q=80&w=2070&auto=format&fit=crop",
        wide: true,
    },
    {
        title: "Music Festival",
        category: "Event Tech",
        image: "https://images.unsplash.com/photo-1459749411177-042180ce6a90?q=80&w=2070&auto=format&fit=crop",
        wide: false,
    },
    {
        title: "Brand Film",
        category: "Cinematic Video",
        image: "https://images.unsplash.com/photo-1492724441997-5dc865305da7?q=80&w=2070&auto=format&fit=crop",
        wide: false,
    },
];

export default function ShowcasePage() {
    return (
        <div className="pt-32 bg-primary min-h-screen">
            <MagneticCursor />

            {/* Header */}
            <div className="max-w-7xl mx-auto px-6 mb-20 text-center">
                <Reveal>
                    <span className="text-accent font-bold uppercase tracking-widest text-sm mb-4 block">Our Work</span>
                </Reveal>
                <Reveal delay={0.3}>
                    <h1 className="text-6xl md:text-8xl font-display font-bold text-secondary mb-8 tracking-tighter">
                        The <span className="text-accent italic font-light">Showcase</span>
                    </h1>
                </Reveal>
            </div>

            {/* Masonry Grid */}
            <section className="max-w-7xl mx-auto px-6 mb-40">
                <StaggerContainer>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {projects.map((project, i) => (
                            <StaggerItem key={i}>
                                <motion.div
                                    whileHover={{ y: -10 }}
                                    className={cn(
                                        "relative group h-[400px] overflow-hidden rounded-[2rem] border border-white/50 shadow-xl",
                                        project.wide && "md:col-span-2"
                                    )}
                                >
                                    <Image
                                        src={project.image}
                                        alt={project.title}
                                        fill
                                        className="object-cover group-hover:scale-110 transition-transform duration-1000 grayscale group-hover:grayscale-0"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-secondary/80 to-transparent flex flex-col justify-end p-8 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                                        <span className="text-accent text-sm font-bold uppercase tracking-widest mb-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                                            {project.category}
                                        </span>
                                        <h3 className="text-white text-3xl font-display font-bold tracking-tight">
                                            {project.title}
                                        </h3>
                                        <div className="mt-4 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-200">
                                            <button className="flex items-center gap-2 text-white/70 hover:text-white transition-colors">
                                                <PlayCircle size={20} /> View Case Study
                                            </button>
                                            <ArrowUpRight size={24} className="text-accent" />
                                        </div>
                                    </div>
                                </motion.div>
                            </StaggerItem>
                        ))}
                    </div>
                </StaggerContainer>
            </section>

            {/* New Cinematic Philosophy Section */}
            <section className="py-40 bg-secondary text-white relative overflow-hidden">
                <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1492691523567-6170d425339a?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-fixed grayscale opacity-10" />
                <div className="max-w-5xl mx-auto px-6 relative z-10">
                    <Reveal>
                        <h2 className="text-5xl md:text-8xl font-display font-bold leading-none tracking-tighter mb-12">
                            WE DON'T JUST CAPTURE.<br />
                            WE <span className="text-accent italic font-light">ELEVATE.</span>
                        </h2>
                    </Reveal>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-end">
                        <Reveal delay={0.3}>
                            <p className="text-xl md:text-2xl text-white/60 leading-relaxed font-light">
                                In the space between reality and cinematic fiction, we find the magic. Every frame is a promise of quality, and every event is an experimental masterpiece.
                            </p>
                        </Reveal>
                        <Reveal delay={0.5}>
                            <div className="flex flex-col gap-6">
                                <div className="border-l-2 border-accent pl-6">
                                    <h4 className="text-lg font-bold text-accent uppercase tracking-widest mb-2">PIONEERING</h4>
                                    <p className="text-white/40">Pushing the boundaries of event technology since 2012.</p>
                                </div>
                                <div className="border-l-2 border-accent pl-6">
                                    <h4 className="text-lg font-bold text-accent uppercase tracking-widest mb-2">PRECISION</h4>
                                    <p className="text-white/40">4K results with zero compromise on artistic integrity.</p>
                                </div>
                            </div>
                        </Reveal>
                    </div>
                </div>
            </section>

            {/* Final CTA */}
            <section className="py-40 bg-white text-center px-6">
                <Reveal>
                    <h2 className="text-4xl md:text-6xl font-display font-bold text-secondary mb-10 tracking-tighter">
                        Ready to start <span className="text-accent italic font-light">your</span> story?
                    </h2>
                </Reveal>
                <Reveal delay={0.3}>
                    <Link href="/contact" className="inline-block px-12 py-5 bg-secondary text-white rounded-full font-bold text-lg hover:bg-accent hover:shadow-2xl hover:shadow-accent/30 transition-all duration-300">
                        Let's Collaborate
                    </Link>
                </Reveal>
            </section>
        </div>
    );
}

