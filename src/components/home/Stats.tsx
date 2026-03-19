"use client";

import { motion, useScroll, useTransform, useSpring, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const stats = [
    { label: "Successful Events", value: 500, suffix: "+" },
    { label: "Happy Clients", value: 200, suffix: "+" },
    { label: "Years Experience", value: 12, suffix: "+" },
    { label: "Expert Team", value: 25, suffix: "" },
];

function Counter({ value, suffix }: { value: number; suffix: string }) {
    const [count, setCount] = useState(0);
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-50px" });

    useEffect(() => {
        if (isInView) {
            let start = 0;
            const end = value;
            const duration = 2000;
            let startTimestamp: number | null = null;

            const step = (timestamp: number) => {
                if (!startTimestamp) startTimestamp = timestamp;
                const progress = Math.min((timestamp - startTimestamp) / duration, 1);
                setCount(Math.floor(progress * (end - start) + start));
                if (progress < 1) {
                    window.requestAnimationFrame(step);
                }
            };
            window.requestAnimationFrame(step);
        }
    }, [isInView, value]);

    return (
        <span ref={ref} className="text-5xl md:text-7xl font-display font-bold text-accent tracking-tighter">
            {count}{suffix}
        </span>
    );
}

export default function Stats() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"],
    });

    const y = useTransform(scrollYProgress, [0, 1], [100, -100]);

    return (
        <section ref={containerRef} className="py-32 px-6 bg-secondary text-white relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none overflow-hidden">
                <div className="absolute top-[-10%] left-[-10%] w-[120%] h-[120%] bg-[radial-gradient(circle_at_center,_var(--accent)_0%,_transparent_70%)]" />
            </div>

            <div className="max-w-7xl mx-auto relative z-10">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 md:gap-20">
                    {stats.map((stat, i) => (
                        <motion.div
                            key={stat.label}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1, duration: 0.8 }}
                            className="flex flex-col items-center text-center"
                        >
                            <Counter value={stat.value} suffix={stat.suffix} />
                            <p className="mt-4 text-white/50 uppercase tracking-widest text-sm font-bold">
                                {stat.label}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Parallax Background Text */}
            <motion.div
                style={{ y }}
                className="absolute bottom-0 left-0 w-full text-[15rem] md:text-[25rem] font-display font-black text-white/5 whitespace-nowrap leading-none select-none pointer-events-none"
            >
                PRODUCTION EXPERTISE
            </motion.div>
        </section>
    );
}
