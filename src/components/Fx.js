import { useEffect } from "react";
import { motion, useScroll, useSpring, useMotionValue } from "framer-motion";

export const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  const s = useSpring(scrollYProgress, { stiffness: 120, damping: 25 });
  return <motion.div style={{ scaleX: s }} className="fixed inset-x-0 top-0 z-[100] h-[3px] origin-left bg-gradient-to-r from-saffron via-rose to-iris" />;
};

// Soft glows are radial gradients, not blur filters, so they animate smoothly on phones too
export const Aurora = () => (
  <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
    <div className="grid-bg absolute inset-0" />
    <div className="blob absolute -left-24 top-0 h-[340px] w-[340px] rounded-full md:-left-32 md:h-[560px] md:w-[560px]" style={{ background: "radial-gradient(circle, rgba(124,92,255,.42), transparent 65%)" }} />
    <div className="blob absolute -right-24 top-1/3 h-[300px] w-[300px] rounded-full md:-right-32 md:h-[500px] md:w-[500px]" style={{ background: "radial-gradient(circle, rgba(255,77,141,.30), transparent 65%)", animationDelay: "-5s" }} />
    <div className="blob absolute -bottom-24 left-1/3 h-[300px] w-[300px] rounded-full md:h-[480px] md:w-[480px]" style={{ background: "radial-gradient(circle, rgba(255,178,36,.24), transparent 65%)", animationDelay: "-9s" }} />
  </div>
);

export const CursorGlow = () => {
  const x = useMotionValue(-300), y = useMotionValue(-300);
  const sx = useSpring(x, { stiffness: 120, damping: 20 }), sy = useSpring(y, { stiffness: 120, damping: 20 });
  useEffect(() => {
    const m = (e) => { x.set(e.clientX - 160); y.set(e.clientY - 160); };
    window.addEventListener("mousemove", m);
    return () => window.removeEventListener("mousemove", m);
  }, []);
  return <motion.div style={{ x: sx, y: sy, background: "radial-gradient(circle, rgba(255,178,36,.16), transparent 65%)" }} className="pointer-events-none fixed left-0 top-0 z-[1] hidden h-80 w-80 rounded-full [@media(hover:hover)]:block" />;
};
