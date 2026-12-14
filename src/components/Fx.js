import { useEffect } from "react";
import { motion, useScroll, useSpring, useMotionValue } from "framer-motion";

export const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  const s = useSpring(scrollYProgress, { stiffness: 120, damping: 25 });
  return <motion.div style={{ scaleX: s }} className="fixed inset-x-0 top-0 z-[100] h-[3px] origin-left bg-gradient-to-r from-saffron via-rose to-iris" />;
};

export const Aurora = () => (
  <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
    <div className="grid-bg absolute inset-0" />
    <div className="blob absolute -left-32 top-0 h-[480px] w-[480px] rounded-full bg-iris/35 blur-[120px]" />
    <div className="blob absolute right-[-120px] top-1/3 h-[420px] w-[420px] rounded-full bg-rose/25 blur-[120px]" style={{ animationDelay: "-5s" }} />
    <div className="blob absolute bottom-[-100px] left-1/3 h-[400px] w-[400px] rounded-full bg-saffron/20 blur-[120px]" style={{ animationDelay: "-9s" }} />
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
  return <motion.div style={{ x: sx, y: sy }} className="pointer-events-none fixed left-0 top-0 z-[1] hidden h-80 w-80 rounded-full bg-saffron/10 blur-[80px] md:block" />;
};
