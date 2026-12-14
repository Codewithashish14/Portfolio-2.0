import React, { lazy, Suspense } from "react";
import ReactDOM from "react-dom/client";
import { MotionConfig } from "framer-motion";
import { Aurora, CursorGlow, ScrollProgress } from "./components/Fx";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";

// Everything below the fold (and the chatbot) loads in separate chunks after the hero paints
const About = lazy(() => import("./components/About"));
const Skills = lazy(() => import("./components/Skills"));
const Experience = lazy(() => import("./components/Experience"));
const Projects = lazy(() => import("./components/Projects"));
const Contact = lazy(() => import("./components/Contact"));
const ChatBot = lazy(() => import("./components/ChatBot"));

const App = () => (
  <MotionConfig reducedMotion="user">
    <Aurora />
    <CursorGlow />
    <ScrollProgress />
    <Navbar />
    <main>
      <Hero />
      <Suspense fallback={<div className="min-h-screen" />}>
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Contact />
      </Suspense>
    </main>
    <Suspense fallback={null}>
      <ChatBot />
    </Suspense>
  </MotionConfig>
);

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
