import { useState, useEffect } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { SiReact, SiNodedotjs, SiMongodb, SiPostgresql, SiDocker, SiExpress, SiNextdotjs, SiJavascript, SiTypescript, SiTailwindcss, SiGit, SiRedux } from "react-icons/si";

const CODE = `const ashish = {
  role: "MERN Developer",
  builds: "AI-powered apps",
  liveApps: 4,
  openToChat: true,
};`;

// Three counter-rotating rings, each carrying part of the stack
const RINGS = [
  { size: 62, dur: 24, rev: false, items: [[SiReact, "#61dafb"], [SiNodedotjs, "#84cc16"], [SiMongodb, "#22c55e"]] },
  { size: 76, dur: 36, rev: true, items: [[SiPostgresql, "#60a5fa"], [SiDocker, "#38bdf8"], [SiExpress, "#e5e7eb"], [SiNextdotjs, "#ffffff"]] },
  { size: 90, dur: 52, rev: false, items: [[SiJavascript, "#facc15"], [SiTypescript, "#3b82f6"], [SiTailwindcss, "#22d3ee"], [SiGit, "#fb923c"], [SiRedux, "#a78bfa"]] },
];

const highlight = (s) =>
  s.split(/("[^"]*"?|\b(?:const|true)\b|\b\w+(?=:))/g).map((t, i) => {
    if (i % 2 === 0) return t;
    const c = t[0] === '"' ? "text-saffron" : /^(const|true)$/.test(t) ? "text-rose" : "text-sky-300";
    return <span key={i} className={c}>{t}</span>;
  });

// Each layer drifts a different amount with the cursor, which creates depth
const Layer = ({ mx, my, depth, children }) => {
  const x = useTransform(mx, (v) => (v / 60) * depth), y = useTransform(my, (v) => (v / 60) * depth);
  return <motion.div style={{ x, y }} className="absolute inset-0">{children}</motion.div>;
};

const Orbit = () => {
  const [n, setN] = useState(0);
  const mx = useSpring(useMotionValue(0), { stiffness: 80, damping: 18 });
  const my = useSpring(useMotionValue(0), { stiffness: 80, damping: 18 });
  const rotY = useTransform(mx, (v) => v * 0.35), rotX = useTransform(my, (v) => v * -0.35);

  useEffect(() => {
    const done = n >= CODE.length;
    const id = setTimeout(() => setN(done ? 0 : n + 1), done ? 2800 : CODE[n] === "\n" ? 280 : 38);
    return () => clearTimeout(id);
  }, [n]);

  // Touch screens have no cursor, so let the depth effect drift on its own
  useEffect(() => {
    if (!window.matchMedia("(hover: none)").matches) return;
    let t = 0;
    const id = setInterval(() => { t += 0.03; mx.set(Math.sin(t) * 24); my.set(Math.cos(t * 0.8) * 18); }, 50);
    return () => clearInterval(id);
  }, []);

  const move = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set(((e.clientX - r.left) / r.width - 0.5) * 60);
    my.set(((e.clientY - r.top) / r.height - 0.5) * 60);
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.5, rotate: -25 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ delay: 1.1, type: "spring", stiffness: 50, damping: 12 }}
      onMouseMove={move} onMouseLeave={() => { mx.set(0); my.set(0); }}
      className="relative mx-auto mt-2 aspect-square w-full max-w-[22rem] sm:max-w-md lg:mt-0" style={{ containerType: "inline-size" }}
    >
      <motion.div style={{ rotateX: rotX, rotateY: rotY, transformPerspective: 1100 }} className="absolute inset-0">
        {/* glowing core + radar pings */}
        <Layer mx={mx} my={my} depth={8}>
          <div className="absolute inset-[6%] rounded-full" style={{ background: "radial-gradient(circle, rgba(124,92,255,.5), rgba(255,77,141,.26) 45%, transparent 70%)" }} />
          {[0, 1].map((d) => (
            <span key={d} className="absolute left-1/4 top-1/4 h-1/2 w-1/2 rounded-full border border-saffron/50" style={{ animation: "ping-soft 4s ease-out infinite", animationDelay: `${-d * 2}s` }} />
          ))}
        </Layer>

        {/* slowly turning tick ring */}
        <Layer mx={mx} my={my} depth={-6}>
          <svg viewBox="0 0 100 100" className="orbit absolute inset-0" style={{ "--d": "120s", animationDirection: "reverse" }}>
            <circle cx="50" cy="50" r="49" fill="none" stroke="rgba(255,255,255,.22)" strokeWidth=".5" strokeDasharray=".3 1.4" />
            <circle cx="50" cy="50" r="49" fill="none" stroke="url(#g)" strokeWidth=".6" strokeDasharray="14 294" />
            <defs><linearGradient id="g"><stop stopColor="#ffb224" /><stop offset="1" stopColor="#ff4d8d" /></linearGradient></defs>
          </svg>
        </Layer>

        {/* orbit rings with upright, counter-rotating planets */}
        {RINGS.map((r, ri) => (
          <Layer key={ri} mx={mx} my={my} depth={-12 - ri * 8}>
            <div className="absolute rounded-full border border-dashed border-white/15" style={{ width: `${r.size}%`, height: `${r.size}%`, left: `${(100 - r.size) / 2}%`, top: `${(100 - r.size) / 2}%` }}>
              <div className="orbit absolute inset-0" style={{ "--d": `${r.dur}s`, animationDirection: r.rev ? "reverse" : "normal" }}>
                {r.items.map(([Icon, color], i) => {
                  const a = (360 / r.items.length) * i;
                  return (
                    <div key={i} className="absolute inset-0" style={{ transform: `rotate(${a}deg)` }}>
                      <div className="absolute left-1/2 top-0" style={{ transform: "translate(-50%,-50%)" }}>
                        <div style={{ transform: `rotate(${-a}deg)` }}>
                          <div className="orbit" style={{ "--d": `${r.dur}s`, animationDirection: r.rev ? "normal" : "reverse" }}>
                            <span className="flex items-center justify-center rounded-full border border-white/15 bg-white/10" style={{ width: "10cqw", height: "10cqw", fontSize: "5cqw", color, boxShadow: `0 0 3cqw ${color}55` }}>
                              <Icon />
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </Layer>
        ))}

        {/* the code terminal at the center */}
        <Layer mx={mx} my={my} depth={26}>
          <div className="glass absolute left-[21%] top-1/2 w-[58%] -translate-y-1/2 overflow-hidden rounded-[2.5cqw] bg-ink/80 shadow-2xl shadow-iris/30 lg:left-1/4 lg:w-1/2">
            <div className="flex items-center gap-[1.2cqw] border-b border-white/10 bg-white/5 px-[3cqw] py-[2cqw]">
              <i className="h-[2cqw] w-[2cqw] rounded-full bg-rose" /><i className="h-[2cqw] w-[2cqw] rounded-full bg-saffron" /><i className="h-[2cqw] w-[2cqw] rounded-full bg-iris" />
              <span className="ml-[1.5cqw] text-white/45" style={{ fontSize: "2.2cqw" }}>ashish.js</span>
            </div>
            <pre className="whitespace-pre px-[3cqw] py-[2.5cqw] font-mono text-[2.9cqw] text-white/85 lg:text-[2.6cqw]" style={{ lineHeight: 1.8, height: "calc(6 * 1.8em + 5cqw)" }}>
              {highlight(CODE.slice(0, n))}<span className="ml-px inline-block h-[1em] w-[0.5em] translate-y-[0.15em] animate-pulse bg-saffron" />
            </pre>
          </div>
        </Layer>
      </motion.div>
    </motion.div>
  );
};

export default Orbit;
