import Hero from "@/components/home/Hero";
import Services from "@/components/home/Services";
import Stats from "@/components/home/Stats";
import { MagneticCursor } from "@/components/motion/MagneticCursor";

export default function HomePage() {
    return (
        <>
            <MagneticCursor />
            <Hero />
            <Services />
            <Stats />

            {/* Short About/Mission Section */}
            <section className="py-24 px-6 bg-primary overflow-hidden">
                <div className="max-w-4xl mx-auto text-center">
                    <h2 className="text-3xl md:text-5xl font-display font-bold text-secondary mb-10 tracking-tight leading-tight">
                        We are a team of <span className="text-accent italic font-light">innovators</span>, creators, and technologists dedicated to cinematic excellence.
                    </h2>
                    <div className="w-20 h-1 bg-accent mx-auto mb-10" />
                    <p className="text-xl text-secondary/60 leading-relaxed italic">
                        "Chennai's premier creative production company specializing in experimental event services and cinematic video production."
                    </p>
                </div>
            </section>
        </>
    );
}
