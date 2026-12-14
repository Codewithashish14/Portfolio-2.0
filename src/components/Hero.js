import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FiArrowDown, FiDownload, FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import { SiLeetcode } from "react-icons/si";
import { me, CV_URL, socials } from "../utils/data";
import { Count } from "./ui";
import Orbit from "./Orbit";

const roles = ["MERN Stack Developer", "React & Next.js Engineer", "Builder of AI-powered apps", "DSA problem solver"];

const Typing = () => {
  const [i, setI] = useState(0), [t, setT] = useState(""), [del, setDel] = useState(false);
  useEffect(() => {
    const w = roles[i];
    const id = setTimeout(() => {
      if (!del) { setT(w.slice(0, t.length + 1)); if (t.length + 1 === w.length) setTimeout(() => setDel(true), 1400); }
      else { setT(w.slice(0, t.length - 1)); if (t.length - 1 === 0) { setDel(false); setI((i + 1) % roles.length); } }
    }, del ? 35 : 70);
    return () => clearTimeout(id);
  }, [t, del, i]);
  return <span className="text-saffron">{t}<span className="animate-pulse">|</span></span>;
};

// The memorable moment: each letter springs up from below, with a shimmering gradient fill
const Letters = ({ text, start }) => (
  <span className="block overflow-hidden whitespace-nowrap pb-2">
    {[...text].map((c, i) => (
      <motion.span
        key={i} className="text-grad inline-block"
        initial={{ y: "115%", rotate: 10 }} animate={{ y: 0, rotate: 0 }}
        transition={{ delay: start + i * 0.05, type: "spring", stiffness: 110, damping: 13 }}
      >
        {c === " " ? "\u00A0" : c}
      </motion.span>
    ))}
  </span>
);

const stats = [
  { to: 1000, suffix: "+", label: "AgriFather users" },
  { to: 20, suffix: "+", label: "REST endpoints shipped" },
  { to: 4, suffix: "", label: "AI tools in Quick.AI" },
];

const Hero = () => (
  <section id="top" className="relative mx-auto flex min-h-svh max-w-6xl flex-col justify-center px-6 pb-16 pt-28 md:pt-32">
    <div className="grid items-center gap-12 lg:grid-cols-[1.4fr_1fr]">
      <div style={{ containerType: "inline-size" }}>
        <motion.div
          initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
          className="glass mb-8 inline-flex items-center gap-3 rounded-full px-4 py-2 text-sm text-white/80"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full rounded-full bg-saffron" style={{ animation: "ping-soft 1.6s infinite" }} />
            <span className="relative h-2.5 w-2.5 rounded-full bg-saffron" />
          </span>
          Full Stack Developer at iTwelveTech
        </motion.div>

        <motion.p initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.6 }} className="mb-2 text-xl text-white/60 md:text-2xl">Hi, I'm</motion.p>
        <h1 style={{ fontSize: "clamp(2.2rem, 14cqw, 7rem)" }} className="font-extrabold leading-[0.95] tracking-tight">
          <Letters text="Ashish" start={0.2} />
          <Letters text="Kumar Singh" start={0.5} />
        </h1>

        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.4 }} className="mt-6 min-h-9 text-xl font-medium md:text-2xl">
          <Typing />
        </motion.p>
        <motion.p initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.6 }} className="mt-4 max-w-xl text-lg leading-relaxed text-white/70">
          I design, build and ship complete products: secure Node.js APIs on MongoDB and PostgreSQL, React and Next.js interfaces that feel alive, and AI features that do real work. My apps are live, used by 1,000+ people, and take real payments. Based in {me.location}, building full time at iTwelveTech.
        </motion.p>

        <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.8 }} className="mt-8 flex flex-wrap gap-4">
          <a href="#projects" className="rounded-full bg-gradient-to-r from-saffron to-rose px-7 py-3.5 font-bold text-ink transition hover:scale-105 hover:shadow-[0_0_40px_rgba(255,77,141,.45)]">See my projects</a>
          <a href={CV_URL} download="Ashish_Kumar_Singh_CV.pdf" className="glass flex items-center gap-2 rounded-full px-7 py-3.5 font-bold transition hover:bg-white/10"><FiDownload /> Download CV</a>
        </motion.div>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2 }} className="mt-6 flex gap-3">
          {socials.map((s) => {
            const Icon = { github: FiGithub, linkedin: FiLinkedin, leetcode: SiLeetcode, email: FiMail }[s.id];
            return (
              <motion.a key={s.id} href={s.open || s.url} target="_blank" rel="noopener noreferrer" aria-label={s.label} whileHover={{ scale: 1.2 }} whileTap={{ scale: 0.92 }} className="glass flex h-11 w-11 items-center justify-center rounded-full text-white/80 transition hover:bg-saffron hover:text-ink">
                <Icon size={18} />
              </motion.a>
            );
          })}
        </motion.div>
      </div>

      <Orbit />
    </div>

    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.1 }} className="mt-12 flex flex-wrap gap-x-8 gap-y-6 md:mt-16 md:gap-x-14">
      {stats.map((s) => (
        <div key={s.label}>
          <div className="font-display text-4xl font-extrabold md:text-5xl"><Count to={s.to} suffix={s.suffix} /></div>
          <div className="mt-1 text-sm text-white/55">{s.label}</div>
        </div>
      ))}
    </motion.div>

    <motion.a href="#about" animate={{ y: [0, 10, 0] }} transition={{ duration: 2, repeat: Infinity }} className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 text-white/40 md:block" aria-label="Scroll down">
      <FiArrowDown size={22} />
    </motion.a>
  </section>
);

export default Hero;
