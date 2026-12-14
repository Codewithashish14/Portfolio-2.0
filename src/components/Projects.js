import { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { FiExternalLink, FiGithub } from "react-icons/fi";
import { projects, GITHUB } from "../utils/data";
import { Section, Title, useIsDesktop } from "./ui";

// A browser-window mockup with a living gradient, a light sweep and floating tech chips
const Shot = ({ p }) => (
  <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-ink shadow-2xl shadow-black/50">
    <div className="flex items-center gap-2 border-b border-white/10 bg-white/5 px-3 py-2 md:px-4 md:py-3">
      <i className="h-2.5 w-2.5 rounded-full bg-rose md:h-3 md:w-3" /><i className="h-2.5 w-2.5 rounded-full bg-saffron md:h-3 md:w-3" /><i className="h-2.5 w-2.5 rounded-full bg-iris md:h-3 md:w-3" />
      <span className="ml-2 flex-1 truncate rounded-full bg-white/10 px-3 py-1 text-[11px] text-white/60 md:ml-3 md:px-4 md:text-xs">{p.live.replace("https://", "")}</span>
    </div>
    <div className="relative h-32 overflow-hidden sm:h-48 md:h-72" style={{ background: `linear-gradient(135deg, ${p.grad[0]}, ${p.grad[1]})` }}>
      <motion.div className="absolute -inset-10 opacity-60" animate={{ rotate: 360 }} transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
        style={{ background: `conic-gradient(from 0deg, transparent, ${p.grad[1]}, transparent, ${p.grad[0]}, transparent)`, filter: "blur(30px)" }} />
      <div className="sweep" />
      <span className="absolute inset-0 flex items-center justify-center px-4 text-center font-display text-2xl font-extrabold text-white drop-shadow-xl sm:text-5xl md:text-6xl">{p.title}</span>
      {p.tags.slice(0, 3).map((t, i) => (
        <motion.span key={t} animate={{ y: [0, -8, 0] }} transition={{ duration: 3.5 + i, repeat: Infinity, delay: i * 0.5, ease: "easeInOut" }}
          className={`absolute rounded-full bg-ink/75 px-2 py-0.5 text-[10px] sm:px-3 sm:py-1 sm:text-xs ${i === 2 ? "hidden sm:block" : ""}`} style={{ left: `${8 + i * 30}%`, top: i % 2 ? "72%" : "10%" }}>{t}</motion.span>
      ))}
    </div>
  </div>
);

// Cards stack on top of one another while scrolling; earlier cards shrink back as new ones arrive
const Card = ({ p, i, n, progress, desktop, stack }) => {
  const scale = useTransform(progress, [i / n, 1], [1, 1 - (n - 1 - i) * 0.05]);
  return (
    <div data-card className="sticky mb-6 md:mb-10" style={{ top: desktop ? 96 + i * 22 : 76 + i * 12, position: stack ? undefined : "static" }}>
      <motion.div
        style={stack ? { scale } : undefined} initial={{ opacity: 0, y: 60 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }}
        transition={{ type: "spring", stiffness: 70, damping: 16 }}
        className="origin-top overflow-hidden rounded-3xl border border-white/10 bg-[#130e2b] p-5 md:p-10"
      >
        <div className="grid items-center gap-4 md:grid-cols-2 md:gap-8">
          <div>
            {p.featured && <span className="mb-2 inline-block rounded-full bg-saffron px-3 py-0.5 text-xs font-bold text-ink md:mb-4 md:py-1">Featured</span>}
            <h3 className="text-2xl font-extrabold sm:text-4xl md:text-5xl">{p.title}</h3>
            <p className="mt-1 text-sm text-saffron md:text-base">{p.sub}{p.period && `, ${p.period}`}</p>
            <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-white/70 md:mt-5 md:line-clamp-none md:text-base">{p.desc}</p>
            <div className="mt-3 flex flex-wrap gap-1.5 md:mt-5 md:gap-2">
              {p.tags.map((t, ti) => <span key={t} className={`rounded-full border border-white/15 px-2.5 py-0.5 text-[11px] text-white/70 md:px-3 md:py-1 md:text-xs ${ti > 3 ? "hidden md:inline-block" : ""}`}>{t}</span>)}
            </div>
            <div className="mt-4 flex gap-3 md:mt-7">
              <a href={p.live} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-bold text-ink transition hover:scale-105 hover:bg-saffron md:px-5 md:py-2.5"><FiExternalLink /> Live site</a>
              <a href={p.repo} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-sm font-bold transition hover:bg-white/10 md:px-5 md:py-2.5"><FiGithub /> Code</a>
            </div>
          </div>
          <a href={p.live} target="_blank" rel="noopener noreferrer" aria-label={`Open ${p.title}`} className="block transition duration-500 hover:-rotate-1 hover:scale-[1.03]"><Shot p={p} /></a>
        </div>
      </motion.div>
    </div>
  );
};

const Projects = () => {
  const ref = useRef(null);
  const desktop = useIsDesktop();
  const [stack, setStack] = useState(true);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  // Stacking needs the tallest card to fit on screen; decide once so it never flip-flops while scrolling
  useEffect(() => {
    const measure = () => {
      const h = Math.max(...[...ref.current.querySelectorAll("[data-card]")].map((el) => el.offsetHeight));
      const top = window.matchMedia("(min-width: 1024px)").matches ? 96 + (projects.length - 1) * 22 : 76 + (projects.length - 1) * 12;
      setStack(h + top + 16 <= window.innerHeight);
    };
    (document.fonts?.ready || Promise.resolve()).then(measure);
  }, []);

  return (
    <Section id="projects">
      <Title sub="Live products you can open right now. Scroll to stack them up.">Things I've shipped</Title>
      <div ref={ref}>
        {projects.map((p, i) => <Card key={p.title} p={p} i={i} n={projects.length} progress={scrollYProgress} desktop={desktop} stack={stack} />)}
      </div>
      <p className="mt-6 text-center text-white/60">
        More on <a className="font-bold text-saffron underline-offset-4 hover:underline" href={GITHUB} target="_blank" rel="noopener noreferrer">GitHub</a>.
      </p>
    </Section>
  );
};

export default Projects;
