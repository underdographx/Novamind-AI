import React from "react";
import {
  ArrowRight,
  Brain,
  Code,
  Code2,
  Database,
  Github,
  GraduationCap,
  Instagram,
  Lightbulb,
  Linkedin,
  Mail,
  MessageCircle,
  Monitor,
  Network,
  Quote,
  Rocket,
  Search,
  ShieldCheck,
  Sparkles,
  Target,
  User,
  Zap,
} from "lucide-react";
import { capabilityCategories } from "./knowledgeBase.js";
import robotImage from "./assets/novamind-robot.png";
import developerProfile from "./assets/developer-profile.jpg";

const socialLinks = {
  github: "https://github.com/underdographx",
  linkedin: "https://www.linkedin.com/in/anuja-yadav-5392a6376/",
  instagram: "https://www.instagram.com/anujay_13/",
  email: "mailto:anujaay013@gmail.com",
};

const features = [
  ["Smart Intent Detection", Brain, "Understands meaning through organized keyword patterns."],
  ["Keyword Matching", Search, "Scores user input and finds the closest supported topic."],
  ["Rule-Based Responses", Network, "Uses transparent logic instead of hidden model training."],
  ["Conversation History", Database, "Stores chats locally so they return after refresh."],
  ["Fast Response Engine", Zap, "Replies instantly with lightweight JavaScript logic."],
  ["Modern Chat Interface", Monitor, "Presents the assistant inside a polished dashboard."],
  ["Responsive Design", ShieldCheck, "Adapts neatly across phones, tablets, and desktops."],
  ["Clean Code", Code2, "Simple files that are easy to explain in a review."],
];

const workflow = [
  ["User Input", MessageCircle],
  ["Input Cleaning", Sparkles],
  ["Intent Detection", Brain],
  ["Keyword Matching", Search],
  ["Response Selection", Database],
  ["Bot Response", Rocket],
];

function Logo() {
  return (
    <div className="flex items-center gap-3">
      <div className="grid h-9 w-9 place-items-center rounded-xl border border-pink-300/15 bg-pink-500/10 text-pink-300">
        <Brain size={21} />
      </div>
      <div className="text-lg font-extrabold tracking-tight">
        NovaMind <span className="text-pink-300">AI</span>
      </div>
    </div>
  );
}

function HeroRobot() {
  return (
    <div className="relative mx-auto grid min-h-[430px] w-full place-items-center lg:min-h-[520px]">
      <div className="glow-ring opacity-70" />
      <div className="glow-ring scale-75 opacity-30" />
      <div className="absolute bottom-12 h-9 w-72 rounded-full border border-pink-400/15 bg-pink-500/[0.055]" />
      <div className="absolute right-8 top-16 rounded-2xl border border-white/8 bg-[#141124] px-5 py-3 text-lg font-bold text-pink-200">...</div>
      <div className="absolute right-2 top-40 grid h-14 w-14 place-items-center rounded-2xl border border-white/8 bg-[#141124] text-xl text-pink-300">&lt;3</div>
      <img
        src={robotImage}
        alt="Friendly futuristic NovaMind AI robot"
        className="relative z-10 w-full max-w-[470px] animate-float object-contain drop-shadow-[0_22px_42px_rgba(0,0,0,0.28)] md:max-w-[560px]"
      />
    </div>
  );
}

export default function Landing({ openChat }) {
  return (
    <main className="min-h-screen overflow-hidden">
      <nav className="sticky top-0 z-30 mx-auto flex max-w-7xl items-center justify-between px-5 py-5 backdrop-blur-md">
        <Logo />
        <div className="hidden items-center gap-9 text-sm font-medium text-white/72 md:flex">
          <a className="text-pink-300" href="#home">Home</a>
          <a href="#features">Features</a>
          <a href="#architecture">Architecture</a>
          <a href="#about">About</a>
          <a href="#developer">Developer</a>
          <a href="#contact">Contact</a>
        </div>
        <button onClick={openChat} className="pink-gradient rounded-xl px-5 py-3 text-sm font-bold shadow-[0_10px_22px_rgba(0,0,0,0.18)] transition hover:-translate-y-0.5">
          Try NovaMind
        </button>
      </nav>

      <section id="home" className="relative mx-auto grid max-w-7xl gap-8 px-5 pb-16 pt-12 lg:grid-cols-2 lg:items-center">
        <div>
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/6 px-4 py-2 text-sm text-white/82">
            <Sparkles size={16} className="text-pink-300" />
            Your Intelligent Assistant
          </div>
          <h1 className="max-w-3xl text-5xl font-black leading-[1.04] tracking-tight md:text-7xl lg:text-[76px]">
            Intelligent Conversations,<br />
            <span className="text-gradient">Powered by Logic.</span>
          </h1>
          <p className="mt-7 max-w-xl text-[17px] leading-8 text-white/68">
            NovaMind AI is a rule-based chatbot that cleans your input, detects intent, searches a rich knowledge base, and responds instantly with clarity.
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <button onClick={openChat} className="pink-gradient flex items-center gap-2 rounded-xl px-7 py-4 font-bold shadow-[0_12px_28px_rgba(0,0,0,0.2)] transition hover:-translate-y-1">
              Try NovaMind <ArrowRight size={18} />
            </button>
            <a href={socialLinks.github} target="_blank" rel="noreferrer" className="surface flex items-center gap-2 rounded-xl px-7 py-4 font-bold text-white/90 transition hover:-translate-y-1 hover:border-pink-300/25">
              <Github size={18} /> View on GitHub
            </a>
          </div>
        </div>
        <HeroRobot />
      </section>

      <section id="features" className="mx-auto max-w-7xl px-5 py-14">
        <h2 className="text-center text-3xl font-extrabold md:text-4xl">Why NovaMind?</h2>
        <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {features.map(([title, Icon, body]) => (
            <article key={title} className="soft-card rounded-2xl p-6 transition hover:-translate-y-1 hover:border-pink-300/20 hover:bg-[#151226]">
              <div className="mb-6 grid h-14 w-14 place-items-center rounded-2xl bg-pink-500/12 text-pink-300">
                <Icon size={25} />
              </div>
              <h3 className="text-[15px] font-bold">{title}</h3>
              <p className="mt-3 text-sm leading-6 text-white/58">{body}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="architecture" className="mx-auto max-w-7xl px-5 py-10">
        <div className="soft-card rounded-2xl p-8">
          <h2 className="text-center text-3xl font-extrabold">How NovaMind Works</h2>
          <div className="mt-9 grid gap-5 md:grid-cols-6">
            {workflow.map(([title, Icon], index) => (
              <div key={title} className="relative text-center">
                <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-pink-500/12 text-pink-300">
                  <Icon size={28} />
                </div>
                <h3 className="mt-4 text-sm font-bold">{title}</h3>
                {index < workflow.length - 1 && <ArrowRight className="absolute -right-4 top-6 hidden text-pink-300/70 md:block" size={18} />}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-10">
        <h2 className="text-center text-3xl font-extrabold">AI Capabilities</h2>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          {capabilityCategories.map((item) => (
            <span key={item} className="rounded-full border border-white/10 bg-[#17102f] px-4 py-2 text-sm text-white/72">
              {item}
            </span>
          ))}
        </div>
      </section>

      <section id="about" className="mx-auto max-w-7xl px-5 py-10">
        <div className="grid gap-5 lg:grid-cols-[1fr_1.2fr]">
          <div className="soft-card rounded-2xl p-8">
            <h2 className="text-2xl font-extrabold">About NovaMind AI</h2>
            <p className="mt-4 leading-8 text-white/70">
              NovaMind AI demonstrates conversational intelligence through logical decision-making. It normalizes text, detects intent through keywords, and selects strong responses from a structured knowledge base.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {["HTML5", "CSS3", "JavaScript", "Vite", "Local Storage", "React"].map((tech) => (
              <div key={tech} className="soft-card rounded-2xl p-6 font-bold">{tech}</div>
            ))}
          </div>
        </div>
      </section>

      <section id="developer" className="mx-auto max-w-7xl px-5 py-16 lg:py-24">
        <div className="soft-card grid gap-12 rounded-[2rem] p-8 lg:grid-cols-[1fr_1.4fr] lg:gap-16 lg:p-14">
          
          {/* Left Column */}
          <div className="flex flex-col items-center text-center">
            <div className="relative mb-6">
              <div className="h-40 w-40 overflow-hidden rounded-full border border-white/10 shadow-xl md:h-48 md:w-48">
                <img
                  src={developerProfile}
                  alt="Anuja Yadav"
                  className="h-full w-full rounded-full object-cover"
                />
              </div>
            </div>
            
            <div className="mb-2 flex items-center justify-center gap-2 rounded-full border border-pink-500/20 bg-pink-500/5 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-pink-300">
              <User size={14} /> ABOUT THE DEVELOPER
            </div>
            
            <h2 className="mt-4 text-4xl font-extrabold text-white md:text-5xl">Anuja Yadav</h2>
            
            <p className="mt-3 text-[16px] font-medium text-white/70">
              Computer Engineering Student<br className="hidden sm:block" /> AI & Full Stack Developer
            </p>
            
            <div className="mt-8 max-w-sm rounded-2xl border border-white/5 bg-white/[0.02] p-5 text-center">
              <p className="text-sm leading-relaxed text-white/70">
                Passionate about building intelligent applications that combine clean design with practical functionality.
              </p>
            </div>

            <div className="mt-8 grid w-full max-w-sm grid-cols-4 gap-3">
              <a className="flex flex-col items-center justify-center gap-2.5 rounded-2xl border border-white/10 bg-transparent py-4 text-xs font-medium text-white/80 transition-all hover:-translate-y-1 hover:border-pink-500/30 hover:bg-white/[0.02]" href={socialLinks.github} target="_blank" rel="noreferrer">
                <svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor">
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
                </svg>
                GitHub
              </a>
              <a className="flex flex-col items-center justify-center gap-2.5 rounded-2xl border border-white/10 bg-transparent py-4 text-xs font-medium text-white/80 transition-all hover:-translate-y-1 hover:border-pink-500/30 hover:bg-white/[0.02]" href={socialLinks.linkedin} target="_blank" rel="noreferrer">
                <svg viewBox="0 0 24 24" width="26" height="26" fill="#0077B5">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.924 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
                LinkedIn
              </a>
              <a className="flex flex-col items-center justify-center gap-2.5 rounded-2xl border border-white/10 bg-transparent py-4 text-xs font-medium text-white/80 transition-all hover:-translate-y-1 hover:border-pink-500/30 hover:bg-white/[0.02]" href={socialLinks.instagram} target="_blank" rel="noreferrer">
                <svg viewBox="0 0 24 24" width="26" height="26">
                  <defs>
                    <linearGradient id="ig" x1="0%" y1="100%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#f09433" />
                      <stop offset="25%" stopColor="#e6683c" />
                      <stop offset="50%" stopColor="#dc2743" />
                      <stop offset="75%" stopColor="#cc2366" />
                      <stop offset="100%" stopColor="#bc1888" />
                    </linearGradient>
                  </defs>
                  <path fill="url(#ig)" d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm3.98-10.887a1.44 1.44 0 100 2.88 1.44 1.44 0 000-2.88z" />
                </svg>
                Instagram
              </a>
              <a className="flex flex-col items-center justify-center gap-2.5 rounded-2xl border border-white/10 bg-transparent py-4 text-xs font-medium text-white/80 transition-all hover:-translate-y-1 hover:border-pink-500/30 hover:bg-white/[0.02]" href={socialLinks.email}>
                <Mail className="text-pink-400" size={26} strokeWidth={1.5} />
                Email
              </a>
            </div>
          </div>

          {/* Right Column */}
          <div className="flex flex-col justify-center">
            <div className="mb-8 flex items-center gap-3">
              <User className="text-pink-300" size={24} />
              <h3 className="text-xl font-bold text-white uppercase tracking-wider">About Me</h3>
            </div>
            
            <p className="max-w-3xl text-[16px] leading-relaxed text-white/75">
              I'm a Computer Engineering student passionate about Artificial Intelligence, Web Development, and creating modern, user-friendly digital experiences. I love turning ideas into reality through code.
            </p>
            
            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-white/10 bg-[#151226] p-5 transition-all hover:-translate-y-1 hover:border-pink-500/20">
                <div className="mb-4 text-pink-300">
                  <GraduationCap size={28} />
                </div>
                <h4 className="font-bold text-white">Education</h4>
                <p className="mt-2 text-sm text-white/60">Diploma in<br />Computer Engineering</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-[#151226] p-5 transition-all hover:-translate-y-1 hover:border-pink-500/20">
                <div className="mb-4 text-pink-300">
                  <Code size={28} />
                </div>
                <h4 className="font-bold text-white">Focus</h4>
                <p className="mt-2 text-sm text-white/60">AI • Web Dev<br />UI/UX • Problem Solving</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-[#151226] p-5 transition-all hover:-translate-y-1 hover:border-pink-500/20">
                <div className="mb-4 text-pink-300">
                  <Target size={28} />
                </div>
                <h4 className="font-bold text-white">Goal</h4>
                <p className="mt-2 text-sm text-white/60">Building intelligent<br />& impactful solutions</p>
              </div>
            </div>
            
            <div className="mt-10">
              <div className="mb-6 flex items-center gap-3">
                <Code2 className="text-pink-300" size={20} />
                <h3 className="text-sm font-bold text-white uppercase tracking-wider">Technical Skills</h3>
              </div>
              <div className="flex flex-wrap gap-3">
                {[
                  { name: "React.js", img: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg" },
                  { name: "JavaScript", img: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg" },
                  { name: "Python", img: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg" },
                  { name: "HTML5", img: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg" },
                  { name: "CSS3", img: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg" },
                  { name: "Tailwind CSS", img: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg" },
                  { name: "Git", img: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg" },
                  { name: "GitHub", Icon: Github },
                  { name: "Artificial Intelligence", Icon: Brain, color: "text-purple-400" },
                  { name: "Machine Learning", Icon: Network, color: "text-blue-400" },
                  { name: "Data Structures", Icon: Database, color: "text-green-400" },
                  { name: "Problem Solving", Icon: Lightbulb, color: "text-yellow-400" },
                  { name: "Vite", img: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vitejs/vitejs-original.svg" },
                ].map((skill, i) => (
                  <div key={i} className="flex items-center gap-2.5 rounded-full border border-white/10 bg-[#161226] px-4 py-2 transition hover:border-pink-500/30">
                    {skill.img ? (
                      <img src={skill.img} alt={skill.name} className="h-4 w-4 object-contain" />
                    ) : (
                      <skill.Icon size={16} className={skill.color || "text-white"} />
                    )}
                    <span className="text-sm font-medium text-white/80">{skill.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer id="contact" className="mx-auto mt-8 grid max-w-7xl gap-8 border-t border-white/10 px-5 py-10 text-white/70 md:grid-cols-4">
        <div>
          <Logo />
          <p className="mt-4">Intelligent conversations, powered by logic.</p>
        </div>
        <div>
          <h3 className="font-bold text-white">Quick Links</h3>
          <div className="mt-4 flex flex-col gap-3">
            <a href="#home" className="transition hover:text-pink-300">Home</a>
            <a href="#features" className="transition hover:text-pink-300">Features</a>
            <a href="#architecture" className="transition hover:text-pink-300">Architecture</a>
            <a href="#about" className="transition hover:text-pink-300">About</a>
            <a href="#developer" className="transition hover:text-pink-300">Developer</a>
          </div>
        </div>
        <div>
          <h3 className="font-bold text-white">Connect</h3>
          <div className="mt-4 flex gap-3">
            <a href={socialLinks.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="rounded-xl border border-white/10 p-3 transition hover:border-pink-300/25 hover:text-pink-300"><Github size={18} /></a>
            <a href={socialLinks.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="rounded-xl border border-white/10 p-3 transition hover:border-pink-300/25 hover:text-pink-300"><Linkedin size={18} /></a>
            <a href={socialLinks.instagram} target="_blank" rel="noreferrer" aria-label="Instagram" className="rounded-xl border border-white/10 p-3 transition hover:border-pink-300/25 hover:text-pink-300"><Instagram size={18} /></a>
            <a href={socialLinks.email} aria-label="Email" className="rounded-xl border border-white/10 p-3 transition hover:border-pink-300/25 hover:text-pink-300"><Mail size={18} /></a>
          </div>
        </div>
        <div className="flex flex-col justify-end md:text-right">
          <p>Made with passion by<br /><span className="text-pink-300 font-bold">Anuja Yadav</span></p>
        </div>
      </footer>
    </main>
  );
}
