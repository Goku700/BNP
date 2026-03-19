import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import SmoothScrollProvider from "@/components/providers/SmoothScrollProvider";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { cn } from "@/lib/utils";
import PageTransition from "@/components/motion/PageTransition";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-space-grotesk" });

export const metadata: Metadata = {
    title: "BNP Production | Chennai's Premier Creative Agency",
    description: "Specializing in experimental event services and cinematic video production.",
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en" className="scroll-smooth">
            <body className={cn(inter.variable, spaceGrotesk.variable, "antialiased font-sans bg-primary text-secondary overflow-x-hidden")}>
                <SmoothScrollProvider>
                    <Navbar />
                    <main className="min-h-screen">
                        <PageTransition>
                            {children}
                        </PageTransition>
                    </main>
                    <Footer />
                </SmoothScrollProvider>
            </body>
        </html>
    );
}
