"use client";

import { motion } from "framer-motion";
import { Reveal, StaggerContainer, StaggerItem } from "@/components/motion/Reveal";
import { ChevronRight, Play } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function Hero() {
    return (
        <section className="relative min-h-[110vh] flex flex-col items-center justify-center pt-20 px-6 overflow-hidden bg-primary">
            {/* Background Narrative Layers */}
            <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-accent/20 blur-[150px] animate-pulse" />
                <div className="absolute bottom-[10%] right-[-10%] w-[50%] h-[50%] bg-gold/10 blur-[150px]" />
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0.05 }}
                    transition={{ duration: 2 }}
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[30rem] md:text-[45rem] font-display font-black text-secondary whitespace-nowrap leading-none select-none tracking-[-0.05em]"
                >
                    BNP
                </motion.div>
            </div>

            <div className="max-w-7xl mx-auto w-full relative z-10">
                <div className="flex flex-col items-start gap-2 mb-8">
                    <Reveal>
                        <div className="flex items-center gap-2 px-4 py-1.5 rounded-full border border-secondary/10 bg-white/50 backdrop-blur-md shadow-sm">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
                            </span>
                            <span className="text-xs font-bold uppercase tracking-widest text-secondary/60">Chennai's Premier Creative Agency</span>
                        </div>
                    </Reveal>
                </div>

                <div className="relative">
                    <Reveal delay={0.3}>
                        <h1 className="text-6xl md:text-[11rem] font-display font-bold text-secondary leading-[0.85] tracking-tighter mb-12">
                            <motion.span
                                initial={{ x: -20, opacity: 0 }}
                                animate={{ x: 0, opacity: 1 }}
                                transition={{ duration: 0.8, delay: 0.5 }}
                                className="block"
                            >
                                CINEMATIC
                            </motion.span>
                            <span className="flex items-baseline gap-4">
                                <span className="text-accent italic font-light">ARTISTRY.</span>
                            </span>
                        </h1>
                    </Reveal>

                    {/* Decorative Geometric Reveal */}
                    <div className="absolute -right-10 top-10 hidden lg:block">
                        <motion.div
                            initial={{ scale: 0, opacity: 0, rotate: -45 }}
                            animate={{ scale: 1, opacity: 1, rotate: 0 }}
                            transition={{ duration: 1.5, delay: 1, ease: "circOut" }}
                            className="w-80 h-80 border-[0.5px] border-accent/20 rounded-[5rem] flex items-center justify-center"
                        >
                            <div className="w-64 h-64 border-[0.5px] border-accent/10 rounded-full animate-spin-slow" />
                        </motion.div>
                    </div>
                </div>

                <div className="flex flex-col md:flex-row items-end justify-between gap-12 w-full mt-10">
                    <Reveal delay={0.6}>
                        <p className="text-xl md:text-2xl text-secondary/70 max-w-xl leading-relaxed font-light">
                            Transforming your vision into <span className="text-secondary font-medium">cinematic experiences</span>. We merge high-end experimental event technology with world-class artistry.
                        </p>
                    </Reveal>

                    <Reveal delay={0.8}>
                        <div className="flex items-center gap-6">
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="px-10 py-5 bg-secondary text-white rounded-full font-bold text-lg hover:bg-accent hover:shadow-2xl hover:shadow-accent/40 transition-all duration-300 flex items-center gap-3 relative group overflow-hidden"
                            >
                                <span className="relative z-10 flex items-center gap-2">
                                    Start Your Story <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
                                </span>
                                <div className="absolute inset-0 bg-accent translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                            </motion.button>

                            <motion.button
                                whileHover={{ scale: 1.1 }}
                                className="w-16 h-16 rounded-full border border-secondary/10 flex items-center justify-center text-secondary hover:text-accent hover:border-accent transition-all duration-300 group"
                            >
                                <Play size={24} fill="currentColor" className="group-hover:text-accent transition-colors" />
                            </motion.button>
                        </div>
                    </Reveal>
                </div>
            </div>

            {/* Premium Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5, duration: 1 }}
                className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
            >
                <span className="text-[10px] uppercase tracking-[0.5em] text-secondary/30 font-bold">Scroll Down</span>
                <div className="relative w-px h-24 bg-secondary/10 overflow-hidden">
                    <motion.div
                        animate={{ y: [-100, 100] }}
                        transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                        className="absolute top-0 left-0 w-full h-1/2 bg-accent shadow-[0_0_10px_#3B82F6]"
                    />
                </div>
            </motion.div>
        </section>
    );
}
