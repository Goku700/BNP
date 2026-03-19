"use client";

import { motion } from "framer-motion";
import { Reveal, StaggerContainer, StaggerItem } from "@/components/motion/Reveal";
import { MagneticCursor } from "@/components/motion/MagneticCursor";
import Image from "next/image";
import { Github, Linkedin, Twitter, Instagram } from "lucide-react";
import Link from "next/link";

const team = [
    {
        name: "Arjun Sharma",
        role: "Founding Director",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1974&auto=format&fit=crop",
        bio: "Visionary filmmaker with 15+ years in Chennai's production scene.",
    },
    {
        name: "Priya Nair",
        role: "Head of Content",
        image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1974&auto=format&fit=crop",
        bio: "Master storyteller specializing in brand transformations and narratives.",
    },
    {
        name: "Vikram Raj",
        role: "Creative Technologist",
        image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1974&auto=format&fit=crop",
        bio: "Pioneer in interactive event tech and experimental media systems.",
    },
    {
        name: "Sanya Gupta",
        role: "Cinematographer",
        image: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=1974&auto=format&fit=crop",
        bio: "Expert in 4K aerial shots and high-speed motion capture.",
    },
    {
        name: "Rohan V",
        role: "VFX & Art Lead",
        image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=2070&auto=format&fit=crop",
        bio: "Unreal Engine veteran creating immersive virtual environments.",
    },
    {
        name: "Ananya R",
        role: "Project Director",
        image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=1974&auto=format&fit=crop",
        bio: "Ensuring every event is executed with surgical precision.",
    },
];

export default function TeamPage() {
    return (
        <div className="pt-32 pb-40 bg-primary min-h-screen">
            <MagneticCursor />

            <div className="max-w-7xl mx-auto px-6 mb-24">
                <Reveal>
                    <span className="text-accent font-bold uppercase tracking-widest text-sm mb-4 block">The Collective</span>
                </Reveal>
                <Reveal delay={0.3}>
                    <h1 className="text-5xl md:text-8xl font-display font-bold text-secondary mb-8 tracking-tighter">
                        Meet the <span className="text-accent italic font-light">Creators</span>
                    </h1>
                </Reveal>
                <Reveal delay={0.4}>
                    <p className="text-xl text-secondary/60 max-w-2xl leading-relaxed">
                        Our team is a fusion of cinematic artists, technical wizards, and strategic thinkers. Together, we bring your wildest visions to life.
                    </p>
                </Reveal>
            </div>

            <div className="max-w-7xl mx-auto px-6">
                <StaggerContainer>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                        {team.map((member, i) => (
                            <StaggerItem key={i}>
                                <motion.div
                                    whileHover={{ y: -20 }}
                                    className="group relative h-[500px] overflow-hidden rounded-[3rem] border border-white/50 shadow-xl bg-white"
                                >
                                    <Image
                                        src={member.image}
                                        alt={member.name}
                                        fill
                                        className="object-cover group-hover:scale-105 transition-transform duration-700"
                                    />

                                    {/* Glass Bio Overlay */}
                                    <div className="absolute inset-x-4 bottom-4 glass p-8 rounded-[2rem] translate-y-2 group-hover:translate-y-0 transition-transform duration-500 shadow-2xl">
                                        <span className="text-accent font-bold text-xs uppercase tracking-widest mb-2 block">{member.role}</span>
                                        <h3 className="text-2xl font-display font-bold text-secondary mb-3">{member.name}</h3>
                                        <p className="text-secondary/60 text-sm leading-relaxed mb-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                                            {member.bio}
                                        </p>
                                        <div className="flex gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-200">
                                            {[Linkedin, Twitter, Instagram].map((Icon, j) => (
                                                <Link key={j} href="#" className="text-secondary/40 hover:text-accent transition-colors">
                                                    <Icon size={18} />
                                                </Link>
                                            ))}
                                        </div>
                                    </div>
                                </motion.div>
                            </StaggerItem>
                        ))}
                    </div>
                </StaggerContainer>
            </div>
        </div>
    );
}
