import { motion } from "framer-motion";
import { FiCode, FiLayout, FiServer, FiDatabase, FiTool, FiCpu } from "react-icons/fi";
import { skills } from "../utils/data";
import { Section, Title, Tilt } from "./ui";

const all = skills.flatMap((s) => s.items);
const style = [
  { Icon: FiCode, color: "#ffb224" }, { Icon: FiLayout, color: "#ff4d8d" }, { Icon: FiServer, color: "#7c5cff" },
  { Icon: FiDatabase, color: "#2dd4bf" }, { Icon: FiTool, color: "#60a5fa" }, { Icon: FiCpu, color: "#fb923c" },
];

const Skills = () => (
  <Section id="skills">
    <Title sub="The tools I reach for to take an idea from database to deployment.">What I work with</Title>

    <div className="-mx-6 mb-14 overflow-hidden py-4 [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
      <div className="marquee flex w-max gap-4">
        {[...all, ...all].map((s, i) => (
          <span key={i} className="whitespace-nowrap rounded-full border border-white/10 bg-white/10 px-5 py-2.5 font-display text-base font-medium md:px-6 md:py-3 md:text-lg">{s}</span>
        ))}
      </div>
    </div>

    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {skills.map((g, gi) => {
        const { Icon, color } = style[gi];
        return (
          <motion.div
            key={g.group} style={{ transformPerspective: 900 }}
            initial={{ opacity: 0, y: 60, rotateX: -35, scale: 0.9 }} whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
            viewport={{ once: true, margin: "-40px" }} transition={{ delay: (gi % 3) * 0.12, type: "spring", stiffness: 80, damping: 14 }}
          >
            <Tilt className="h-full rounded-3xl">
              <div className="spin-border relative h-full rounded-3xl p-[1.5px]" style={{ "--accent": color }}>
                <div className="relative h-full overflow-hidden rounded-[calc(1.5rem-1.5px)] bg-[#120d2a]/90 p-5 md:p-7">
                <span className="pointer-events-none absolute -bottom-3 -right-2 select-none font-display text-5xl font-extrabold opacity-[0.05] md:-right-3 md:-top-5 md:bottom-auto md:text-8xl md:opacity-[0.06]">{g.group.split(" ")[0]}</span>
                <div className="relative mb-5 flex items-center gap-4">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl text-ink shadow-lg" style={{ background: color, boxShadow: `0 0 30px ${color}66` }}><Icon size={22} /></span>
                  <div>
                    <h3 className="text-xl font-bold leading-tight">{g.group}</h3>
                    <p className="text-xs text-white/50">{g.items.length} technologies</p>
                  </div>
                </div>
                <div className="relative flex flex-wrap gap-2">
                  {g.items.map((s, i) => (
                    <motion.span
                      key={s} style={{ "--accent": color }}
                      initial={{ opacity: 0, scale: 0.5 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}
                      transition={{ delay: 0.3 + i * 0.05, type: "spring", stiffness: 200, damping: 12 }}
                      whileHover={{ y: -4, scale: 1.08 }}
                      className="chip cursor-default rounded-xl px-3 py-1.5 text-sm font-medium"
                    >
                      {s}
                    </motion.span>
                  ))}
                </div>
                </div>
              </div>
            </Tilt>
          </motion.div>
        );
      })}
    </div>
  </Section>
);

export default Skills;
