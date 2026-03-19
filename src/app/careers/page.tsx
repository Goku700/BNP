"use client";

import { motion } from "framer-motion";
import { Reveal, StaggerContainer, StaggerItem } from "@/components/motion/Reveal";
import { MagneticCursor } from "@/components/motion/MagneticCursor";
import { ArrowRight, Briefcase, Zap, Globe, Heart } from "lucide-react";
import Link from "next/link";

const roles = [
    {
        title: "Senior Cinematographer",
        type: "Full-time",
        location: "Chennai, India",
        salary: "₹12L - ₹18L per annum",
    },
    {
        title: "VFX / Unreal Engine Artist",
        type: "Remote / Hybrid",
        location: "India",
        salary: "₹10L - ₹20L per annum",
    },
    {
        title: "Event Tech Lead",
        type: "Contract",
        location: "T. Nagar, Chennai",
        salary: "Per Project",
    },
    {
        title: "Creative Content Strategist",
        type: "Full-time",
        location: "Chennai, India",
        salary: "₹8L - ₹14L per annum",
    },
];

export default function CareersPage() {
    return (
        <div className="pt-32 pb-40 bg-primary min-h-screen">
            <MagneticCursor />

            <div className="max-w-7xl mx-auto px-6 mb-24">
                <Reveal>
                    <span className="text-accent font-bold uppercase tracking-widest text-sm mb-4 block">Join the Revolution</span>
                </Reveal>
                <Reveal delay={0.3}>
                    <h1 className="text-5xl md:text-8xl font-display font-bold text-secondary mb-8 tracking-tighter">
                        We are <span className="text-accent italic font-light">Growing</span>
                    </h1>
                </Reveal>
                <Reveal delay={0.4}>
                    <p className="text-xl text-secondary/60 max-w-2xl leading-relaxed">
                        We're always looking for ambitious creators, technical wizards, and storytellers to push the boundaries of cinematic production.
                    </p>
                </Reveal>
            </div>

            {/* Perks Grid */}
            <div className="max-w-7xl mx-auto px-6 mb-32 grid grid-cols-1 md:grid-cols-3 gap-8">
                <PerkCard icon={Zap} title="Innovation-First" text="Access to the latest production tech and virtual environments." />
                <PerkCard icon={Globe} title="Diverse Work" text="From high-end weddings to massive tech summits and films." />
                <PerkCard icon={Heart} title="Creative Freedom" text="A culture that values experimental ideas and artistry." />
            </div>

            {/* Job Board */}
            <div className="max-w-7xl mx-auto px-6">
                <Reveal>
                    <h2 className="text-3xl font-display font-bold text-secondary mb-12 flex items-center gap-4">
                        <Briefcase className="text-accent" /> Open Positions
                    </h2>
                </Reveal>

                <StaggerContainer>
                    <div className="space-y-6">
                        {roles.map((role, i) => (
                            <StaggerItem key={i}>
                                <motion.div
                                    whileHover={{ x: 10 }}
                                    className="glass p-8 rounded-[2rem] border-white/50 flex flex-col md:flex-row justify-between items-center gap-6 shadow-sm hover:shadow-xl transition-all duration-300"
                                >
                                    <div className="text-center md:text-left">
                                        <h3 className="text-2xl font-bold text-secondary mb-2">{role.title}</h3>
                                        <div className="flex flex-wrap justify-center md:justify-start gap-4 text-secondary/40 text-sm font-medium">
                                            <span>{role.type}</span>
                                            <span>•</span>
                                            <span>{role.location}</span>
                                            <span>•</span>
                                            <span className="text-accent">{role.salary}</span>
                                        </div>
                                    </div>
                                    <Link
                                        href="/contact"
                                        className="group bg-secondary text-white px-8 py-4 rounded-full font-bold flex items-center gap-2 hover:bg-accent transition-colors shrink-0"
                                    >
                                        Apply Now <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                                    </Link>
                                </motion.div>
                            </StaggerItem>
                        ))}
                    </div>
                </StaggerContainer>
            </div>
        </div>
    );
}

function PerkCard({ icon: Icon, title, text }: { icon: any; title: string; text: string }) {
    return (
        <div className="p-8 glass rounded-[2.5rem] border-white/50">
            <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center text-accent mb-6">
                <Icon size={24} />
            </div>
            <h3 className="text-xl font-bold text-secondary mb-3">{title}</h3>
            <p className="text-secondary/60 leading-relaxed text-sm">{text}</p>
        </div>
    );
}
