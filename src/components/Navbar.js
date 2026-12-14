import { motion } from "framer-motion";
import { FiDownload } from "react-icons/fi";
import { CV_URL } from "../utils/data";

const links = ["About", "Skills", "Experience", "Projects", "Contact"];

const Navbar = () => (
  <motion.header
    initial={{ y: -90, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
    transition={{ delay: 0.3, type: "spring", stiffness: 90, damping: 14 }}
    className="fixed inset-x-0 top-4 z-50 flex justify-center px-4"
  >
    <nav className="glass flex items-center gap-4 rounded-full py-2 pl-6 pr-2 shadow-2xl shadow-black/30 md:gap-6">
      <a href="#top" className="font-display text-xl font-extrabold"><span className="text-grad">Ashish</span></a>
      <ul className="hidden gap-1 md:flex">
        {links.map((l) => (
          <li key={l}>
            <a href={"#" + l.toLowerCase()} className="rounded-full px-3 py-1.5 text-sm text-white/70 transition hover:bg-white/10 hover:text-white">{l}</a>
          </li>
        ))}
      </ul>
      <a href={CV_URL} download="Ashish_Kumar_Singh_CV.pdf" className="flex items-center gap-2 rounded-full bg-saffron px-4 py-2 text-sm font-bold text-ink transition hover:scale-105">
        <FiDownload /> Resume
      </a>
    </nav>
  </motion.header>
);

export default Navbar;
