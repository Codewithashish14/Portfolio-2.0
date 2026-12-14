import { motion } from "framer-motion";
import { experience } from "../utils/data";
import { Section, Title, Reveal } from "./ui";

const Experience = () => (
  <Section id="experience">
    <Title>Where I've worked</Title>
    <div className="relative pl-8 md:pl-12">
      <motion.div
        initial={{ scaleY: 0 }} whileInView={{ scaleY: 1 }} viewport={{ once: true }} transition={{ duration: 1.4, ease: "easeOut" }}
        className="absolute bottom-0 left-0 top-2 w-0.5 origin-top bg-gradient-to-b from-saffron via-rose to-iris"
      />
      {experience.map((e, i) => (
        <Reveal key={e.company} x={50} delay={i * 0.1} className="relative mb-12 last:mb-0">
          <motion.span
            initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ type: "spring", delay: 0.3 }}
            className="absolute -left-[41px] top-2 h-4 w-4 rounded-full border-4 border-ink bg-saffron md:-left-[57px]"
          />
          <div className="glass rounded-2xl p-7 transition hover:border-saffron/40">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-2xl font-bold">{e.role}</h3>
              <span className="text-sm text-saffron">{e.period}</span>
            </div>
            <p className="mt-1 text-white/60">{e.company}{e.place ? `, ${e.place}` : ""}</p>
            <ul className="mt-4 space-y-2 text-white/70">
              {e.points.map((p) => <li key={p} className="flex gap-3"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-rose" />{p}</li>)}
            </ul>
          </div>
        </Reveal>
      ))}
    </div>
  </Section>
);

export default Experience;
