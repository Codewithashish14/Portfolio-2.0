import { motion } from "framer-motion";
import { FiGithub, FiLinkedin, FiMail, FiPhone, FiArrowUpRight } from "react-icons/fi";
import { SiLeetcode } from "react-icons/si";
import { me, socials, GMAIL } from "../utils/data";
import { Section, Title, Reveal } from "./ui";

const icons = { github: FiGithub, linkedin: FiLinkedin, leetcode: SiLeetcode, email: FiMail };

const Contact = () => (
  <Section id="contact">
    <Title>Let's build something</Title>
    <Reveal>
      <a href={GMAIL} target="_blank" rel="noopener noreferrer" className="group block">
        <p className="font-display text-[clamp(1.1rem,5.2vw,4.5rem)] font-extrabold leading-tight break-all transition group-hover:text-saffron">
          {me.email}
        </p>
      </a>
      <p className="mt-4 flex items-center gap-2 text-white/60"><FiPhone /> {me.phone} &middot; {me.location}</p>
    </Reveal>

    <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {socials.map((s, i) => {
        const Icon = icons[s.id];
        return (
          <motion.a
            key={s.id} href={s.open || s.url} target="_blank" rel="noopener noreferrer"
            initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
            whileHover={{ scale: 1.06 }} whileTap={{ scale: 0.97 }}
            className="glass group flex items-center justify-between rounded-2xl p-6 transition-shadow hover:border-saffron/50 hover:shadow-[0_0_40px_rgba(255,178,36,.25)]"
          >
            <span className="flex items-center gap-3 font-bold"><Icon size={22} className="text-saffron" /> {s.label}</span>
            <FiArrowUpRight size={20} className="transition duration-300 group-hover:-translate-y-2 group-hover:translate-x-2 group-hover:scale-125 group-hover:text-saffron" />
          </motion.a>
        );
      })}
    </div>

    <p className="mt-24 text-center text-sm text-white/40">Designed and built by Ashish Kumar Singh &middot; {new Date().getFullYear()}</p>
  </Section>
);

export default Contact;
