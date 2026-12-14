import { motion } from "framer-motion";
import { FiBookOpen, FiAward, FiExternalLink, FiZap, FiCpu, FiLayers, FiTarget } from "react-icons/fi";
import { me, education, certs, strengths, LINKEDIN } from "../utils/data";
import { Section, Title, Reveal, Tilt } from "./ui";

const icons = [FiZap, FiCpu, FiLayers, FiTarget];

const About = () => (
  <Section id="about">
    <Title>A bit about me</Title>
    <div className="grid gap-10 md:grid-cols-5">
      <Reveal x={-40} className="md:col-span-3">
        <p className="text-xl leading-relaxed text-white/85 md:text-2xl">{me.summary}</p>
        <p className="mt-6 leading-relaxed text-white/60">
          My journey began with a MERN internship at Techlive Solutions, where I built a solid foundation in full-stack development, debugging and Git-based workflows. Today, as a Full Stack Developer at iTwelveTech, I contribute to production features across frontend components, backend services, database operations and deployment. Alongside my role, I design and launch independent AI products such as AgriFather, Quick.AI and SensAI, taking each one from idea to a live, deployed application.
        </p>
      </Reveal>
      <div className="space-y-5 md:col-span-2">
        <Reveal x={40}>
          <div className="glass rounded-2xl p-6">
            <FiBookOpen className="mb-3 text-saffron" size={22} />
            <h3 className="text-lg font-bold">{education.degree}</h3>
            <p className="mt-1 text-white/60">{education.school}, {education.place}</p>
            <p className="mt-2 text-sm text-saffron">{education.period}</p>
          </div>
        </Reveal>
        <Reveal x={40} delay={0.15}>
          <div className="glass rounded-2xl p-6">
            <FiAward className="mb-3 text-rose" size={22} />
            <h3 className="mb-3 text-lg font-bold">Certifications</h3>
            <ul className="space-y-1 text-sm">
              {certs.map((c) => (
                <li key={c.name}>
                  <a href={c.url} target="_blank" rel="noreferrer" className="group flex items-start justify-between gap-3 rounded-lg px-2 py-2 text-white/70 transition hover:bg-white/10 hover:text-white">
                    <span>{c.name}</span>
                    <FiExternalLink className="mt-0.5 shrink-0 text-white/40 transition group-hover:text-saffron" />
                  </a>
                </li>
              ))}
            </ul>
            <a href={`${LINKEDIN}/details/certifications/`} target="_blank" rel="noreferrer" className="mt-3 inline-block text-xs text-saffron hover:underline">View credentials on LinkedIn</a>
          </div>
        </Reveal>
      </div>
    </div>

    <h3 className="mb-6 mt-24 text-2xl font-bold md:text-3xl">Why teams work with me</h3>
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {strengths.map((s, i) => {
        const Icon = icons[i];
        return (
          <motion.div key={s.title} initial={{ opacity: 0, y: 50, rotateX: -30 }} whileInView={{ opacity: 1, y: 0, rotateX: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1, type: "spring", stiffness: 90, damping: 14 }} style={{ transformPerspective: 800 }}>
            <Tilt className="h-full rounded-2xl">
              <div className="glass relative h-full rounded-2xl p-6">
                <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-saffron to-rose text-ink"><Icon size={20} /></span>
                <h4 className="text-lg font-bold">{s.title}</h4>
                <p className="mt-2 text-sm leading-relaxed text-white/65">{s.text}</p>
              </div>
            </Tilt>
          </motion.div>
        );
      })}
    </div>
  </Section>
);

export default About;
