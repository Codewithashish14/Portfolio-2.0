import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiMessageCircle, FiX, FiSend } from "react-icons/fi";
import { answer, SUGGESTIONS } from "../utils/botEngine";

const linkify = (t) =>
  t.split(/(https?:\/\/[^\s]+|mailto:[^\s]+)/g).map((s, i) =>
    /^(https?:|mailto:)/.test(s)
      ? <a key={i} href={s} target="_blank" rel="noreferrer" className="underline decoration-saffron underline-offset-2 hover:text-saffron">{s.replace("mailto:", "")}</a>
      : s
  );

const ChatBot = () => {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState([{ r: "bot", t: answer("hello") }]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [thinking, setThinking] = useState(false);
  const end = useRef(null);

  useEffect(() => { end.current?.scrollIntoView({ behavior: "smooth" }); }, [msgs, thinking]);

  const send = (q) => {
    q = q.trim();
    if (!q || busy) return;
    setInput(""); setBusy(true); setThinking(true);
    setMsgs((m) => [...m, { r: "user", t: q }]);
    const full = answer(q);
    setTimeout(() => {
      setThinking(false);
      const id = "b" + Date.now();
      setMsgs((m) => [...m, { r: "bot", t: "", id }]);
      let i = 0;
      const timer = setInterval(() => {
        i += 3;
        setMsgs((m) => m.map((x) => (x.id === id ? { ...x, t: full.slice(0, i) } : x)));
        if (i >= full.length) { clearInterval(timer); setBusy(false); }
      }, 16);
    }, 650);
  };

  return (
    <>
      <motion.button
        onClick={() => setOpen(!open)} whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.92 }}
        initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 2.5, type: "spring" }}
        className="fixed bottom-6 right-6 z-[90] flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-saffron to-rose text-ink shadow-xl shadow-rose/40"
        aria-label={open ? "Close chat" : "Ask about Ashish"}
      >
        {!open && <span className="absolute inset-0 rounded-full bg-rose/60" style={{ animation: "ping-soft 2s infinite" }} />}
        <span className="relative">{open ? <FiX size={24} /> : <FiMessageCircle size={24} />}</span>
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 40, scale: 0.9 }}
            transition={{ type: "spring", stiffness: 200, damping: 20 }} style={{ transformOrigin: "bottom right" }}
            className="glass fixed bottom-24 right-4 z-[90] flex h-[34rem] max-h-[75dvh] w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-3xl bg-ink/90 shadow-2xl sm:right-6 sm:w-96"
          >
            <div className="border-b border-white/10 bg-gradient-to-r from-saffron/20 to-rose/20 px-5 py-4">
              <p className="font-display text-lg font-bold">Ashish's AI assistant</p>
              <p className="text-xs text-white/60">Answers come from his CV and projects</p>
            </div>
            <div className="flex-1 space-y-3 overflow-y-auto p-4">
              {msgs.map((m, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className={`flex ${m.r === "user" ? "justify-end" : ""}`}>
                  <p className={`max-w-[85%] whitespace-pre-line break-words rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${m.r === "user" ? "rounded-br-sm bg-saffron text-ink" : "rounded-bl-sm bg-white/10"}`}>{linkify(m.t)}</p>
                </motion.div>
              ))}
              {thinking && (
                <div className="flex w-fit gap-1 rounded-2xl bg-white/10 px-4 py-3">
                  {[0, 1, 2].map((d) => <motion.i key={d} className="h-2 w-2 rounded-full bg-white/60" animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.7, delay: d * 0.15 }} />)}
                </div>
              )}
              <div ref={end} />
            </div>
            <div className="flex flex-wrap gap-2 px-4 pb-2">
              {SUGGESTIONS.map((s) => <button key={s} onClick={() => send(s)} className="rounded-full border border-white/15 px-3 py-1 text-xs text-white/70 transition hover:bg-white/10">{s}</button>)}
            </div>
            <div className="flex gap-2 border-t border-white/10 p-3">
              <input
                value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => e.key === "Enter" && send(input)}
                placeholder="Ask about Ashish..."
                className="min-w-0 flex-1 rounded-full bg-white/10 px-4 py-2.5 text-base outline-none sm:text-sm placeholder:text-white/40 focus:ring-2 focus:ring-saffron"
              />
              <button onClick={() => send(input)} className="flex h-10 w-10 items-center justify-center rounded-full bg-saffron text-ink" aria-label="Send"><FiSend /></button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default ChatBot;
