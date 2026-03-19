"use client";

import { useEffect, useState } from "react";
import { motion, useSpring } from "framer-motion";

export function MagneticCursor() {
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
    const [isHovering, setIsHovering] = useState(false);

    const cursorX = useSpring(mousePosition.x, { damping: 20, stiffness: 250 });
    const cursorY = useSpring(mousePosition.y, { damping: 20, stiffness: 250 });

    useEffect(() => {
        const moveMouse = (e: MouseEvent) => {
            setMousePosition({ x: e.clientX, y: e.clientY });
        };

        const handleHover = (e: MouseEvent) => {
            const target = e.target as HTMLElement;
            if (target.tagName === "A" || target.tagName === "BUTTON" || target.closest("a") || target.closest("button")) {
                setIsHovering(true);
            } else {
                setIsHovering(false);
            }
        };

        window.addEventListener("mousemove", moveMouse);
        window.addEventListener("mouseover", handleHover);

        return () => {
            window.removeEventListener("mousemove", moveMouse);
            window.removeEventListener("mouseover", handleHover);
        };
    }, []);

    return (
        <motion.div
            className="fixed top-0 left-0 w-8 h-8 rounded-full border border-accent pointer-events-none z-[9999] mix-blend-difference"
            style={{
                translateX: cursorX,
                translateY: cursorY,
                x: "-50%",
                y: "-50%",
                scale: isHovering ? 2 : 1,
                backgroundColor: isHovering ? "rgba(59, 130, 246, 0.2)" : "transparent",
            }}
            transition={{ type: "spring", damping: 30, stiffness: 200 }}
        />
    );
}
