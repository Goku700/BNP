import Link from "next/link";
import { Mail, Phone, MapPin, Instagram, Youtube, Linkedin, Twitter } from "lucide-react";

export default function Footer() {
    return (
        <footer className="bg-secondary text-white border-t border-white/5 pt-20 pb-10 px-6 overflow-hidden">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
                <div className="col-span-1 md:col-span-2">
                    <h2 className="text-3xl font-display font-bold text-white mb-6 tracking-tighter">
                        BNP PRODUCTION
                    </h2>
                    <p className="text-white/60 max-w-sm mb-8 leading-relaxed">
                        Chennai's premier creative production company specializing in experimental event services and cinematic video production. Bringing your vision to life with world-class tech and artistry.
                    </p>
                    <div className="flex gap-4">
                        {[Instagram, Youtube, Linkedin, Twitter].map((Icon, i) => (
                            <Link
                                key={i}
                                href="#"
                                className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-accent hover:text-white hover:border-accent transition-all duration-300"
                            >
                                <Icon size={18} />
                            </Link>
                        ))}
                    </div>
                </div>

                <div>
                    <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-6">Contact Us</h3>
                    <ul className="space-y-4">
                        <li className="flex items-start gap-3 text-white/70">
                            <Phone size={18} className="text-accent mt-1 shrink-0" />
                            <span>+91 98765 43210</span>
                        </li>
                        <li className="flex items-start gap-3 text-white/70">
                            <Mail size={18} className="text-accent mt-1 shrink-0" />
                            <span>hello@bnpproduction.com</span>
                        </li>
                        <li className="flex items-start gap-3 text-white/70">
                            <MapPin size={18} className="text-accent mt-1 shrink-0" />
                            <span>T. Nagar, Chennai, India</span>
                        </li>
                    </ul>
                </div>

                <div>
                    <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-6">Quick Links</h3>
                    <ul className="space-y-4">
                        {["Services", "Showcase", "Team", "Careers", "Contact"].map((item) => (
                            <li key={item}>
                                <Link
                                    href={`/${item.toLowerCase()}`}
                                    className="text-white/70 hover:text-accent transition-colors"
                                >
                                    {item}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>

            <div className="max-w-7xl mx-auto border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                <p className="text-white/40 text-sm">
                    © 2026 BNP Production. All rights reserved.
                </p>
                <div className="flex gap-8 text-white/40 text-sm">
                    <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
                    <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
                </div>
            </div>
        </footer>
    );
}
