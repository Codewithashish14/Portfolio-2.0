import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiDownload, FiMenu, FiX } from "react-icons/fi";
import { CV_URL } from "../utils/data";

const links = ["About", "Skills", "Experience", "Projects", "Contact"];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  return (
    <motion.header
      initial={{ y: -90, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.3, type: "spring", stiffness: 90, damping: 14 }}
      className="fixed inset-x-0 top-3 z-50 flex justify-center px-3 md:top-4 md:px-4"
    >
      <div className="relative">
        <nav className="glass flex items-center gap-3 rounded-full py-2 pl-5 pr-2 shadow-2xl shadow-black/30 md:gap-6 md:pl-6">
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
          <button onClick={() => setOpen(!open)} aria-label={open ? "Close menu" : "Open menu"} className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 md:hidden">
            {open ? <FiX size={18} /> : <FiMenu size={18} />}
          </button>
        </nav>
        <AnimatePresence>
          {open && (
            <motion.ul
              initial={{ opacity: 0, y: -10, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -10, scale: 0.95 }}
              className="glass absolute right-0 top-full mt-3 w-56 rounded-3xl bg-ink/95 p-2 md:hidden"
            >
              {links.map((l) => (
                <li key={l}>
                  <a href={"#" + l.toLowerCase()} onClick={() => setOpen(false)} className="block rounded-2xl px-4 py-3 text-lg font-medium text-white/80 active:bg-white/10">{l}</a>
                </li>
              ))}
            </motion.ul>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
};

export default Navbar;
