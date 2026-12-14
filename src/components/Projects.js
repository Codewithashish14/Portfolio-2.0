import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { FiExternalLink, FiGithub } from "react-icons/fi";
import { projects, GITHUB } from "../utils/data";
import { Section, Title } from "./ui";

// A browser-window mockup with a living gradient, a light sweep and floating tech chips
const Shot = ({ p }) => (
  <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-ink shadow-2xl shadow-black/50">
    <div className="flex items-center gap-2 border-b border-white/10 bg-white/5 px-4 py-3">
      <i className="h-3 w-3 rounded-full bg-rose" /><i className="h-3 w-3 rounded-full bg-saffron" /><i className="h-3 w-3 rounded-full bg-iris" />
      <span className="ml-3 flex-1 truncate rounded-full bg-white/10 px-4 py-1 text-xs text-white/60">{p.live.replace("https://", "")}</span>
    </div>
    <div className="relative h-64 overflow-hidden md:h-80" style={{ background: `linear-gradient(135deg, ${p.grad[0]}, ${p.grad[1]})` }}>
      <motion.div className="absolute -inset-10 opacity-60" animate={{ rotate: 360 }} transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
        style={{ background: `conic-gradient(from 0deg, transparent, ${p.grad[1]}, transparent, ${p.grad[0]}, transparent)`, filter: "blur(40px)" }} />
      <div className="sweep" />
      <span className="absolute inset-0 flex items-center justify-center px-4 text-center font-display text-5xl font-extrabold text-white drop-shadow-xl md:text-6xl">{p.title}</span>
      {p.tags.slice(0, 3).map((t, i) => (
        <motion.span key={t} animate={{ y: [0, -12, 0] }} transition={{ duration: 3.5 + i, repeat: Infinity, delay: i * 0.5, ease: "easeInOut" }}
          className="absolute rounded-full bg-ink/75 px-3 py-1 text-xs backdrop-blur" style={{ left: `${8 + i * 30}%`, top: i % 2 ? "74%" : "14%" }}>{t}</motion.span>
      ))}
    </div>
  </div>
);

// Cards stack on top of one another while scrolling; earlier cards shrink back as new ones arrive
const Card = ({ p, i, n, progress }) => {
  const scale = useTransform(progress, [i / n, 1], [1, 1 - (n - 1 - i) * 0.05]);
  return (
    <div className="sticky mb-10" style={{ top: `${96 + i * 22}px` }}>
      <motion.div
        style={{ scale }} initial={{ opacity: 0, y: 120, rotateX: 12 }} whileInView={{ opacity: 1, y: 0, rotateX: 0 }} viewport={{ once: true, margin: "-80px" }}
        transition={{ type: "spring", stiffness: 70, damping: 16 }}
        className="glass origin-top overflow-hidden rounded-3xl bg-ink/90 p-6 md:p-10"
      >
        <div className="grid items-center gap-8 md:grid-cols-2">
          <div>
            {p.featured && <span className="mb-4 inline-block rounded-full bg-saffron px-3 py-1 text-xs font-bold text-ink">Featured</span>}
            <h3 className="text-4xl font-extrabold md:text-5xl">{p.title}</h3>
            <p className="mt-1 text-saffron">{p.sub}{p.period && `, ${p.period}`}</p>
            <p className="mt-5 leading-relaxed text-white/70">{p.desc}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {p.tags.map((t) => <span key={t} className="rounded-full border border-white/15 px-3 py-1 text-xs text-white/70">{t}</span>)}
            </div>
            <div className="mt-7 flex gap-3">
              <a href={p.live} target="_blank" rel="noreferrer" className="flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-bold text-ink transition hover:scale-105 hover:bg-saffron"><FiExternalLink /> Live site</a>
              <a href={p.repo} target="_blank" rel="noreferrer" className="flex items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-sm font-bold transition hover:bg-white/10"><FiGithub /> Code</a>
            </div>
          </div>
          <a href={p.live} target="_blank" rel="noreferrer" aria-label={`Open ${p.title}`} className="block transition duration-500 hover:-rotate-1 hover:scale-[1.03]"><Shot p={p} /></a>
        </div>
      </motion.div>
    </div>
  );
};

const Projects = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  return (
    <Section id="projects">
      <Title sub="Live products you can open right now. Scroll to stack them up.">Things I've shipped</Title>
      <div ref={ref}>
        {projects.map((p, i) => <Card key={p.title} p={p} i={i} n={projects.length} progress={scrollYProgress} />)}
      </div>
      <p className="mt-6 text-center text-white/60">
        More on <a className="font-bold text-saffron underline-offset-4 hover:underline" href={GITHUB} target="_blank" rel="noreferrer">GitHub</a>.
      </p>
    </Section>
  );
};

export default Projects;
