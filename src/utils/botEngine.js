import { me, skills, experience, projects, education, certs, socials, strengths, LINKEDIN, GITHUB } from "./data";

// Voice: the assistant speaks as "I" (an AI assistant) and always talks about Ashish in the third person.
const proj = (p) => `${p.title} (${p.sub}${p.period ? ", " + p.period : ""}): ${p.desc}\nLive: ${p.live}`;
const contact = () => `Email: ${me.email}\nPhone: ${me.phone}\nLinkedIn: ${LINKEDIN}\nGitHub: ${GITHUB}`;

const KB = [
  { id: "greet", k: ["hi", "hello", "hey", "namaste", "hola", "yo"], a: () => "Hi! I'm the AI assistant on Ashish's portfolio. Ask me about his skills, projects, experience, education, certifications or how to contact him." },
  { id: "thanks", k: ["thanks", "thank", "thx", "great", "awesome", "nice"], a: () => "Happy to help! Anything else you'd like to know about Ashish?" },
  { id: "bye", k: ["bye", "goodbye", "later"], a: () => "Goodbye! If you'd like to talk to Ashish directly, his email is " + me.email + "." },
  { id: "identity", k: ["chatbot", "bot", "assistant", "yourself", "human", "real", "gpt", "claude"], a: () => "I'm an AI assistant built into this portfolio, not Ashish himself. I answer from his CV and project details." },
  { id: "about", k: ["who", "about", "introduce", "ashish", "summary", "intro", "profile", "kumar", "singh", "developer", "tell"], a: () => `Ashish Kumar Singh is a ${me.role} based in ${me.location}, currently working as a Full Stack Developer at iTwelveTech. ${me.summary}` },
  { id: "skills", k: ["skill", "tech", "stack", "technology", "language", "frontend", "backend", "database", "tool", "know", "framework", "library"], a: () => "Ashish's skills:\n" + skills.map((s) => `${s.group}: ${s.items.join(", ")}`).join("\n") },
  { id: "exp", k: ["experience", "work", "job", "company", "career", "intern", "internship", "itwelvetech", "techlive", "employer", "role", "position"], a: () => experience.map((e) => `${e.role} at ${e.company} (${e.period})\n- ${e.points.join("\n- ")}`).join("\n\n") },
  { id: "projects", k: ["project", "built", "build", "portfolio", "app", "shipped", "made", "created"], a: () => "Ashish's main projects:\n\n" + projects.map(proj).join("\n\n") },
  ...projects.map((p) => ({ id: p.title, k: p.keys, w: 3, a: () => proj(p) })),
  { id: "edu", k: ["education", "college", "university", "degree", "study", "studied", "btech", "engineering", "graduation", "graduate", "qualification"], a: () => `${education.degree} at ${education.school}, ${education.place} (${education.period}).` },
  { id: "cert", k: ["certification", "certificate", "certified", "oracle", "ibm", "udemy", "course", "credential"], a: () => "Certifications:\n- " + certs.map((c) => c.name).join("\n- ") + `\nYou can view them on his LinkedIn: ${LINKEDIN}/details/certifications/` },
  { id: "contact", k: ["contact", "email", "mail", "reach", "phone", "call", "number", "connect", "available", "freelance", "opportunity", "message", "talk"], a: () => `Here's how to reach Ashish:\n${contact()}` },
  { id: "social", k: ["github", "linkedin", "leetcode", "social", "link", "handle"], a: () => socials.map((s) => `${s.label}: ${s.url}`).join("\n") },
  { id: "resume", k: ["resume", "cv", "download"], a: () => "You can download Ashish's resume with the Resume button in the navigation bar or the Download CV button at the top of the page." },
  { id: "loc", k: ["location", "city", "where", "based", "relocate"], a: () => `Ashish is based in ${me.location}.` },
  { id: "ai", k: ["ai", "gemini", "llm", "genai", "artificial"], a: () => "Ashish builds AI-powered products: Quick.AI bundles four AI tools, SensAI uses the Gemini API for career coaching, and AgriFather is an AI-powered agriculture platform." },
  { id: "dsa", k: ["dsa", "algorithm", "problem", "coding", "competitive"], a: () => `Ashish practises Data Structures and Algorithms in JavaScript. His LeetCode profile: ${socials.find((s) => s.id === "leetcode").url}` },
  { id: "why", k: ["why", "hire", "hiring", "best", "strength", "special", "unique", "stand", "good", "fit", "recruit"], w: 1.5, a: () => "Why Ashish is worth a conversation:\n- " + strengths.map((s) => `${s.title}: ${s.text}`).join("\n- ") + `\nContact him: ${me.email}` },
  { id: "pay", k: ["salary", "ctc", "expect", "expectation", "notice", "package", "rate"], w: 2, a: () => `Salary and notice-period details aren't on Ashish's CV, so please ask him directly at ${me.email}.` },
];

const stem = (t) => (t.length > 3 && t.endsWith("s") && !t.endsWith("ss") ? t.slice(0, -1) : t);
KB.forEach((e) => (e.k = e.k.map(stem)));

const lev1 = (a, b) => {
  if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0, j = 0, d = 0;
  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) { i++; j++; continue; }
    if (++d > 1) return false;
    if (a.length > b.length) i++; else if (a.length < b.length) j++; else { i++; j++; }
  }
  return d + (a.length - i) + (b.length - j) <= 1;
};

const score = (tokens, e) =>
  tokens.reduce((n, t) => {
    const w = e.w || 1;
    if (e.k.includes(t)) return n + w;
    if (t.length > 4 && e.k.some((k) => k.length > 4 && lev1(t, k))) return n + 0.7 * w;
    return n;
  }, 0);

export const SUGGESTIONS = ["What are his skills?", "Tell me about AgriFather", "Why should we hire Ashish?", "How can I contact him?"];

export const answer = (q) => {
  const raw = q.toLowerCase();
  if (/\b(who|what)('?s| is| are| r)\s+(you|u)\b|\byour name\b|\bwho (made|built|created) you\b|\bare (you|u) (a |an |the )?(bot|ai|real|human|robot|chatgpt|gpt|claude|ashish)\b/.test(raw))
    return KB.find((e) => e.id === "identity").a();
  if (/\bwhat can you\b|\bhow can you help\b|\bwhat do you (do|know)\b/.test(raw)) return KB.find((e) => e.id === "greet").a();
  const tokens = q.toLowerCase().split(/[^a-z0-9.]+/).filter(Boolean).map(stem);
  const ranked = KB.map((e) => ({ e, s: score(tokens, e) })).filter((x) => x.s > 0).sort((a, b) => b.s - a.s);
  if (!ranked.length) return "I can only answer questions about Ashish. Try asking about his skills, projects, experience, education, certifications or contact details.";
  const out = [ranked[0]];
  const small = ["greet", "thanks", "bye", "identity"];
  if (ranked[1] && ranked[1].s >= ranked[0].s * 0.7 && !small.includes(ranked[0].e.id) && !small.includes(ranked[1].e.id)) out.push(ranked[1]);
  return out.map((x) => x.e.a()).join("\n\n");
};
