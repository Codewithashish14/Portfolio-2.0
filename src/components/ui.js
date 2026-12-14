import { useRef, useState, useEffect } from "react";
import { motion, useSpring, useInView, animate } from "framer-motion";

export const Section = ({ id, children }) => (
  <section id={id} className="relative mx-auto max-w-6xl px-6 py-20 md:py-28">{children}</section>
);

export const Title = ({ children, sub }) => (
  <div className="mb-14">
    <motion.h2
      initial={{ clipPath: "inset(0 100% 0 0)", y: 20 }}
      whileInView={{ clipPath: "inset(0 0% 0 0)", y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className="text-4xl font-extrabold tracking-tight md:text-6xl"
    >
      {children}
    </motion.h2>
    <motion.div
      initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }}
      transition={{ duration: 1, delay: 0.3 }}
      className="mt-4 h-1 w-24 origin-left rounded bg-gradient-to-r from-saffron to-rose"
    />
    {sub && <p className="mt-4 max-w-xl text-white/60">{sub}</p>}
  </div>
);

export const Reveal = ({ children, x = 0, y = 30, delay = 0, className = "" }) => (
  <motion.div
    initial={{ opacity: 0, x, y, filter: "blur(6px)" }}
    whileInView={{ opacity: 1, x: 0, y: 0, filter: "blur(0px)" }}
    viewport={{ once: true, margin: "-60px" }}
    transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    className={className}
  >
    {children}
  </motion.div>
);

// 3D tilt card with a cursor-following spotlight
export const Tilt = ({ children, className = "" }) => {
  const ref = useRef(null);
  const rx = useSpring(0, { stiffness: 200, damping: 20 });
  const ry = useSpring(0, { stiffness: 200, damping: 20 });
  const move = (e) => {
    if (e.pointerType !== "mouse") return;
    const r = ref.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    ry.set(x * 10); rx.set(-y * 10);
    ref.current.style.setProperty("--mx", `${(x + 0.5) * 100}%`);
    ref.current.style.setProperty("--my", `${(y + 0.5) * 100}%`);
  };
  return (
    <motion.div
      ref={ref} whileTap={{ scale: 0.985 }} onPointerMove={move} onPointerLeave={() => { rx.set(0); ry.set(0); }}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}
      className={`group relative ${className}`}
    >
      <div
        className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: "radial-gradient(320px circle at var(--mx) var(--my), rgba(255,178,36,.16), transparent 60%)" }}
      />
      {children}
    </motion.div>
  );
};

export const Count = ({ to, suffix = "" }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, to, { duration: 2, ease: "easeOut", onUpdate: (v) => setN(Math.round(v)) });
    return () => c.stop();
  }, [inView]);
  return <span ref={ref} className="tabular-nums">{n.toLocaleString()}{suffix}</span>;
};

export const useIsDesktop = () => {
  const q = "(min-width: 1024px)";
  const [d, setD] = useState(() => typeof window !== "undefined" && window.matchMedia(q).matches);
  useEffect(() => {
    const m = window.matchMedia(q);
    const f = () => setD(m.matches);
    m.addEventListener("change", f);
    return () => m.removeEventListener("change", f);
  }, []);
  return d;
};
