export const GITHUB = "https://github.com/Codewithashish14";
export const CV_URL = new URL("../../Ashish_CV.pdf", import.meta.url).href;

export const LINKEDIN = "https://linkedin.com/in/ashish-kumar-singh-796861378";
export const LEETCODE = "https://leetcode.com/u/ashishsingh5579";
export const GMAIL = "https://mail.google.com/mail/?view=cm&fs=1&to=ashishsingh5579@gmail.com";
export const PORTFOLIO = "https://ashish-portfolio-v2-flax.vercel.app";

export const me = {
  name: "Ashish Kumar Singh",
  role: "MERN Stack Developer",
  location: "Mohali, Punjab, India",
  phone: "+91-9508944911",
  email: "ashishsingh5579@gmail.com",
  summary:
    "Full Stack Developer specialising in the MERN stack (MongoDB, Express.js, React.js and Node.js), with hands-on experience delivering web applications end to end. I build responsive interfaces and secure REST APIs with JWT authentication and role-based access control, and I integrate payment gateways and third-party services. My focus is AI-powered products that apply LLM APIs such as Gemini to real user problems, backed by strong fundamentals in Data Structures and Algorithms.",
};

export const socials = [
  { id: "github", label: "GitHub", url: GITHUB },
  { id: "linkedin", label: "LinkedIn", url: LINKEDIN },
  { id: "leetcode", label: "LeetCode", url: LEETCODE },
  { id: "email", label: "Email", url: `mailto:${me.email}`, open: GMAIL },
];

export const skills = [
  { group: "Languages", items: ["JavaScript", "TypeScript", "Python"] },
  { group: "Frontend", items: ["React.js", "Next.js", "HTML5", "CSS3", "Tailwind CSS", "Bootstrap", "Redux", "Context API", "Three.js"] },
  { group: "Backend", items: ["Node.js", "Express.js", "REST APIs", "JWT Auth", "Role-Based Access Control", "Socket.io"] },
  { group: "Databases", items: ["MongoDB", "Mongoose", "MySQL", "PostgreSQL"] },
  { group: "Tools", items: ["Git", "GitHub", "Docker", "Postman", "VS Code"] },
  { group: "Core concepts", items: ["Data Structures & Algorithms", "OOP", "DBMS", "Operating Systems", "Computer Networks"] },
];

export const experience = [
  {
    company: "iTwelveTech", role: "Full Stack Developer", period: "Jul 2026 - Present",
    points: [
      "Develop and maintain full-stack features with React.js, Node.js, Express.js and MongoDB.",
      "Build responsive frontend components and integrate backend services through REST APIs.",
      "Work on authentication, database operations and third-party service integration.",
      "Take part in debugging, testing, version control and deployment.",
    ],
  },
  {
    company: "Techlive Solutions", role: "Full Stack Developer Intern (MERN)", period: "Jan 2026 - Jun 2026", place: "Mohali, Punjab",
    points: [
      "Practised full-stack fundamentals across MongoDB, Express.js, React.js and Node.js.",
      "Gained hands-on exposure to frontend work, backend basics, databases and REST API integration.",
      "Strengthened JavaScript, component-based development, debugging and Git workflows.",
    ],
  },
];

export const projects = [
  {
    title: "AgriFather", sub: "AI-powered agriculture platform", period: "Aug 2026", featured: true,
    live: "https://www.agrifather.com", repo: `${GITHUB}?tab=repositories`,
    tags: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT", "Docker"],
    grad: ["#16a34a", "#ffb224"],
    desc: "Serves 1,000+ users with 20+ REST endpoints, JWT auth with role-based access control, and Razorpay payments verified with HMAC-SHA256 signatures, deployed with Docker.",
    keys: ["agrifather", "agri", "agriculture", "farm", "razorpay", "payment"],
  },
  {
    title: "Quick.AI", sub: "AI SaaS platform", period: "Oct 2025",
    live: "https://quick-ai-one-iota.vercel.app", repo: "https://github.com/Codewithashish14/QuickAI",
    tags: ["React.js", "Node.js", "Express.js", "PostgreSQL"],
    grad: ["#7c5cff", "#22d3ee"],
    desc: "Full-stack AI SaaS with authentication, billing and a central dashboard, featuring four AI tools: text generation, image generation, background removal and resume analysis.",
    keys: ["quick", "saas", "billing"],
  },
  {
    title: "SensAI Career Coach", sub: "AI career platform", period: "Aug 2025",
    live: "https://sensai-ai-career-coach.netlify.app", repo: "https://github.com/Codewithashish14/SENSAI-AI-CAREER-COACH",
    tags: ["Next.js", "PostgreSQL", "Gemini API", "Tailwind CSS", "Shadcn/UI"],
    grad: ["#ff4d8d", "#7c5cff"],
    desc: "Resume generation, interview preparation and career guidance powered by the Gemini API, with a responsive Tailwind CSS and Shadcn/UI interface.",
    keys: ["sensai", "career", "coach", "gemini", "interview"],
  },
  {
    title: "iGamesTech", sub: "Live website", period: "",
    live: "https://www.igamestech.com", repo: `${GITHUB}?tab=repositories`,
    tags: ["Live project"],
    grad: ["#f97316", "#ff4d8d"],
    desc: "A live project you can explore in the browser. (Add your role, stack and highlights here.)",
    keys: ["igamestech", "igames", "games", "gaming"],
  },
];

export const education = {
  school: "Panjab University, Swami Sarvanand Giri Regional Centre", place: "Hoshiarpur, Punjab",
  degree: "Bachelor of Engineering (B.E.) in Information Technology", period: "2022 - 2026",
};

const CERT_URL = `${LINKEDIN}/details/certifications/`;
export const certs = [
  { name: "Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate", url: CERT_URL },
  { name: "SQL and Relational Databases - IBM SkillsBuild", url: CERT_URL },
  { name: "Python Complete Course - Udemy", url: CERT_URL },
];

export const strengths = [
  { title: "Ships real products", text: "Four live projects on the web, including AgriFather with 1,000+ users." },
  { title: "AI-first builder", text: "A Gemini-powered career coach, four AI tools in one SaaS, and an AI agriculture platform." },
  { title: "End-to-end ownership", text: "MongoDB and PostgreSQL, secure REST APIs, JWT and role-based access, Razorpay payments, Docker, React UIs." },
  { title: "Strong fundamentals", text: "DSA in JavaScript, OOP, DBMS, OS and networks, plus Oracle AI Foundations certified." },
];
