import { useEffect, useState } from "react";
import { motion } from "motion/react";

export default function Cursor() {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [isHovering, setIsHovering] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    // Ultra safe checking
    if (
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(pointer: coarse)").matches
    ) {
      setIsMobile(true);
      return;
    }

    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseOver = (e: MouseEvent) => {
      try {
        const target = e.target as HTMLElement;
        if (target && typeof target.closest === "function") {
          if (target.closest('a, button, [role="button"], input, textarea')) {
            setIsHovering(true);
          } else {
            setIsHovering(false);
          }
        }
      } catch (err) {
        // ignore safely
      }
    };

    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseover", handleMouseOver);
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);

    document.body.classList.add("hide-native-cursor");

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseover", handleMouseOver);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
      document.body.classList.remove("hide-native-cursor");
    };
  }, [isVisible]);

  if (isMobile) return null;

  return (
    <div
      style={{ opacity: isVisible ? 1 : 0 }}
      className="pointer-events-none transition-opacity duration-300"
    >
      {/* Outer Ring */}
      <motion.div
        className="fixed top-0 left-0 w-8 h-8 rounded-full border border-brand-accent/50 pointer-events-none z-[9998]"
        animate={{
          x: position.x - 16,
          y: position.y - 16,
          scale: isHovering ? 1.5 : 1,
          backgroundColor: isHovering
            ? "rgba(0, 255, 65, 0.1)"
            : "rgba(0, 0, 0, 0)",
          borderColor: isHovering
            ? "rgba(0, 255, 65, 0.8)"
            : "rgba(0, 255, 65, 0.4)",
        }}
        transition={{
          type: "spring",
          stiffness: 150,
          damping: 20,
          mass: 0.1,
        }}
      />
      {/* Inner Dot */}
      <motion.div
        className="fixed top-0 left-0 w-1 h-1 rounded-full bg-white pointer-events-none z-[9999]"
        animate={{
          x: position.x - 2,
          y: position.y - 2,
          scale: isHovering ? 0 : 1.5,
        }}
        transition={{
          type: "spring",
          stiffness: 500,
          damping: 30,
          mass: 0.1,
        }}
      />
    </div>
  );
}
