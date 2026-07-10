import React, { useState, useEffect, useRef } from "react";
import {
  Moon, Sun, Github, Linkedin, Mail, ExternalLink, Menu, X,
  Code2, Braces, Database, Smartphone, ShieldCheck, Cpu, GitBranch,
  GraduationCap, Award, Briefcase, ArrowUpRight, Send, MapPin,
} from "lucide-react";

/**
 * ============================================================================
 * KAVYASRI M — PORTFOLIO
 * ============================================================================
 * HOW TO EDIT:
 *   - All personal content lives in the DATA object below. Change text there;
 *     you shouldn't need to touch markup/JSX for routine updates.
 *   - Sections marked "EDIT ME" are placeholders — swap with your real links,
 *     project write-ups, and contact details when ready.
 *   - Colors/fonts are defined as CSS custom properties in <style> at the
 *     bottom of the file (the "design tokens" block) — change them there to
 *     re-theme the whole site.
 * ============================================================================
 */

// ---------------------------------------------------------------------------
// CONTENT — edit everything in here
// ---------------------------------------------------------------------------
const DATA = {
  name: "Kavyasri M",
  roles: ["Front-End Developer", "CS Student", "IoT & AI Explorer", "Full-Stack Learner"],
  tagline: "Turning coursework into code — one certification, one project at a time.",
  bio:
    "Second-year B.Sc Computer Science student at K.S.R. College of Arts and Science for Women, currently the class topper of I-B.Sc CS 'A'. I've spent this year moving between the front end and the fundamentals — building interfaces during a web development internship, exploring Android during a virtual internship with Google for Developers, and layering in IoT, AI, and cryptography through structured coursework. Right now I'm sharpening React and Node so my internship work turns into full projects I can ship on my own.",
  location: "Namakkal, Tamil Nadu, India",
  email: "kavyasri.m.edit@example.com", // EDIT ME — replace with real email
  github: "https://github.com/kavyamohankavyamohan496-afk",
  linkedin: "https://linkedin.com/in/kavyasri-m-964931335",
  resumeLink: "#contact", // EDIT ME — replace with hosted resume URL, or leave as-is to scroll to contact

  skills: [
    { name: "HTML / CSS / JavaScript", icon: Code2, level: "Comfortable", note: "Core of every internship build so far" },
    { name: "React", icon: Braces, level: "Building with it", note: "Currently deepening this" },
    { name: "Node.js & MongoDB", icon: Database, level: "Comfortable", note: "Incl. aggregation pipelines" },
    { name: "Android (Kotlin basics)", icon: Smartphone, level: "Exploring", note: "Google for Developers internship" },
    { name: "Python", icon: Cpu, level: "Comfortable", note: "Used across coursework & AI modules" },
    { name: "Cryptography & Security", icon: ShieldCheck, level: "Exploring", note: "Microsoft-certified fundamentals" },
    { name: "Git & GitHub", icon: GitBranch, level: "Comfortable", note: "Daily workflow" },
    { name: "IoT Fundamentals", icon: Cpu, level: "Exploring", note: "NPTEL, IIT Kharagpur" },
  ],

  // EDIT ME — swap these with write-ups of real, personal projects once ready.
  // Framed for now around internship work so the section isn't empty.
  projects: [
    {
      title: "Internship Site — Durga Tech",
      description:
        "Front-end build completed during a web development internship: responsive layouts, form handling, and cross-browser polish on a live production site.",
      stack: ["HTML", "CSS", "JavaScript"],
      role: "Front-end contributor",
      impact: "Shipped responsive pages used in production",
      liveLink: "#",
      codeLink: "#",
    },
    {
      title: "Android App — Virtual Internship",
      description:
        "10-week Android Developer virtual internship with Google for Developers, building core app screens and handling basic state and navigation.",
      stack: ["Android", "Kotlin", "Java"],
      role: "Intern developer",
      impact: "Completed all 10 weeks of the program curriculum",
      liveLink: "#",
      codeLink: "#",
    },
    {
      title: "MongoDB Aggregation Pipelines",
      description:
        "Hands-on project applying MongoDB's aggregation framework with Node.js — grouping, filtering, and reshaping collections for reporting-style queries.",
      stack: ["Node.js", "MongoDB", "Express"],
      role: "Solo build",
      impact: "Completed MongoDB-certified coursework project",
      liveLink: "#",
      codeLink: "#",
    },
  ],

  experience: [
    {
      org: "Durga Tech (Research & Development)",
      title: "Web Development Intern",
      period: "25 May 2026 – 10 June 2026",
      points: [
        "Built and polished front-end pages as part of a full internship cycle.",
        "Noted by supervisors as sincere, hardworking, and professional throughout.",
      ],
    },
    {
      org: "Google for Developers (via EduSkills / AICTE)",
      title: "Android Developer Virtual Intern",
      period: "January 2025 – March 2025",
      points: [
        "Completed a structured 10-week virtual internship on Android development.",
        "Delivered under the India EDU Program, supported by AICTE's NEAT Cell.",
      ],
    },
  ],

  education: {
    degree: "B.Sc. Computer Science",
    school: "K.S.R. College of Arts and Science for Women, Namakkal / Tiruchengode",
    period: "2024 – 2027 (currently 2nd year)",
    highlight: "Class Topper, I-B.Sc CS 'A' — 16th Annual Day, AY 2024–2025",
  },

  certifications: [
    { name: "Introduction to Internet of Things", issuer: "NPTEL / IIT Kharagpur", meta: "Elite, 68% · Jan–Apr 2026" },
    { name: "Full Stack – Front End Development", issuer: "Naan Mudhalvan · MongoDB–SmartBridge", meta: "Nov 2025" },
    { name: "Describe Concepts of Cryptography", issuer: "Microsoft", meta: "Sep 2025" },
    { name: "Getting Started with Artificial Intelligence", issuer: "IBM SkillsBuild", meta: "Jul 2025" },
    { name: "Introduction to Artificial Intelligence", issuer: "Great Learning Academy", meta: "Aug 2024" },
    { name: "MongoDB Aggregation with Node.js", issuer: "MongoDB · SmartBridge", meta: "Oct 2026" },
  ],

  achievements: [
    "Class Topper, I-B.Sc CS 'A', K.S.R. College — AY 2024–2025",
    "Participant, MIRROR 2K25 — 16th Intercollegiate IT Fete, Erode Arts and Science College",
  ],
};

const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

// ---------------------------------------------------------------------------
// HOOK: reveal-on-scroll (fade/slide in, respects reduced motion)
// ---------------------------------------------------------------------------
function useReveal() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return [ref, visible];
}

function Reveal({ children, delay = 0, className = "" }) {
  const [ref, visible] = useReveal();
  return (
    <div
      ref={ref}
      className={className}
      style={{
        transition: `opacity 0.7s ease ${delay}ms, transform 0.7s cubic-bezier(0.16,1,0.3,1) ${delay}ms`,
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(24px)",
      }}
    >
      {children}
    </div>
  );
}

// ---------------------------------------------------------------------------
// TYPING EFFECT for rotating role titles
// ---------------------------------------------------------------------------
function useTypingEffect(words, typingSpeed = 65, pause = 1500) {
  const [text, setText] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIndex % words.length];
    let timeout;

    if (!deleting && text === current) {
      timeout = setTimeout(() => setDeleting(true), pause);
    } else if (deleting && text === "") {
      setDeleting(false);
      setWordIndex((i) => i + 1);
    } else {
      timeout = setTimeout(() => {
        setText((t) =>
          deleting ? current.slice(0, t.length - 1) : current.slice(0, t.length + 1)
        );
      }, deleting ? typingSpeed / 2 : typingSpeed);
    }
    return () => clearTimeout(timeout);
  }, [text, deleting, wordIndex, words, typingSpeed, pause]);

  return text;
}

// ---------------------------------------------------------------------------
// SIGNATURE ELEMENT: "Seal" badge — echoes the certificate seals/stamps that
// run through this portfolio's real source material. Used for skills,
// certifications, and achievements so it reads as one consistent motif.
// ---------------------------------------------------------------------------
function Seal({ children, className = "" }) {
  return (
    <div
      className={`seal ${className}`}
      style={{
        border: "1.5px dashed var(--seal-border)",
        borderRadius: "999px",
      }}
    >
      {children}
    </div>
  );
}

export default function Portfolio() {
  const [dark, setDark] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [formStatus, setFormStatus] = useState("idle"); // idle | sent
  const typed = useTypingEffect(DATA.roles);

  useEffect(() => {
    document.documentElement.classList.toggle("dark-theme", dark);
  }, [dark]);

  useEffect(() => {
    const id = "portfolio-fonts";
    if (!document.getElementById(id)) {
      const link = document.createElement("link");
      link.id = id;
      link.rel = "stylesheet";
      link.href =
        "https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap";
      document.head.appendChild(link);
    }
  }, []);

  useEffect(() => {
    const sections = NAV_ITEMS.map((n) => document.getElementById(n.id)).filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  const scrollTo = (id) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // EDIT ME — wire this up to a form backend (Formspree, EmailJS, etc.)
    // or leave as a mailto fallback below.
    setFormStatus("sent");
    setTimeout(() => setFormStatus("idle"), 4000);
  };

  return (
    <div className="site">
      <style>{`
        /* ================= DESIGN TOKENS ================= */
        :root {
          --bg: #F7F8FB;
          --bg-panel: #FFFFFF;
          --bg-panel-2: #EEF1F7;
          --text: #10131C;
          --text-muted: #565E73;
          --accent: #0F8A82;        /* teal — primary accent */
          --accent-soft: #E3F3F1;
          --accent-2: #C4741A;      /* amber/clay — secondary accent */
          --accent-2-soft: #FBEDDD;
          --border: #DDE2EC;
          --seal-border: #0F8A82;
          --shadow: 0 1px 2px rgba(16,19,28,0.04), 0 8px 24px rgba(16,19,28,0.06);
        }
        .dark-theme {
          --bg: #0C0F17;
          --bg-panel: #131824;
          --bg-panel-2: #1A2130;
          --text: #EAEDF5;
          --text-muted: #909AB4;
          --accent: #5EEAD4;
          --accent-soft: rgba(94,234,212,0.10);
          --accent-2: #F5A623;
          --accent-2-soft: rgba(245,166,35,0.10);
          --border: #232B3D;
          --seal-border: #5EEAD4;
          --shadow: 0 1px 2px rgba(0,0,0,0.3), 0 12px 32px rgba(0,0,0,0.35);
        }

        .site {
          background: var(--bg);
          color: var(--text);
          font-family: 'Inter', system-ui, -apple-system, sans-serif;
          min-height: 100vh;
          transition: background 0.3s ease, color 0.3s ease;
        }
        .display {
          font-family: 'Space Grotesk', 'Inter', sans-serif;
        }
        .mono {
          font-family: 'JetBrains Mono', 'Fira Code', monospace;
        }
        ::selection { background: var(--accent); color: #0C0F17; }

        a, button { color: inherit; }
        .focus-ring:focus-visible {
          outline: 2px solid var(--accent);
          outline-offset: 3px;
          border-radius: 6px;
        }

        .seal {
          padding: 0.35rem 0.9rem;
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.72rem;
          letter-spacing: 0.02em;
          color: var(--accent);
          background: var(--accent-soft);
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          white-space: nowrap;
        }

        .card {
          background: var(--bg-panel);
          border: 1px solid var(--border);
          border-radius: 16px;
          box-shadow: var(--shadow);
        }

        .nav-link {
          position: relative;
          padding-bottom: 2px;
        }
        .nav-link.active { color: var(--accent); }
        .nav-link.active::after {
          content: "";
          position: absolute;
          left: 0; right: 0; bottom: -4px;
          height: 2px;
          background: var(--accent);
          border-radius: 2px;
        }

        .project-card {
          transition: transform 0.35s cubic-bezier(0.16,1,0.3,1), border-color 0.35s ease, box-shadow 0.35s ease;
        }
        .project-card:hover {
          transform: translateY(-6px);
          border-color: var(--accent);
        }

        .badge-card {
          transition: transform 0.3s ease, border-color 0.3s ease;
        }
        .badge-card:hover {
          transform: translateY(-3px);
          border-color: var(--accent);
        }

        .cta-btn {
          background: var(--accent);
          color: #0A0E14;
          font-weight: 600;
          transition: filter 0.2s ease, transform 0.2s ease;
        }
        .cta-btn:hover { filter: brightness(1.08); transform: translateY(-2px); }

        .ghost-btn {
          border: 1.5px solid var(--border);
          transition: border-color 0.2s ease, background 0.2s ease;
        }
        .ghost-btn:hover { border-color: var(--accent); background: var(--accent-soft); }

        .cursor-blink {
          display: inline-block;
          width: 2px;
          background: var(--accent);
          animation: blink 1s step-start infinite;
          margin-left: 2px;
        }
        @keyframes blink { 50% { opacity: 0; } }

        @media (prefers-reduced-motion: reduce) {
          .project-card, .badge-card, .cta-btn, .cursor-blink { animation: none !important; transition: none !important; }
        }
      `}</style>

      {/* ============================= NAV ============================= */}
      <header
        className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md"
        style={{ background: "color-mix(in srgb, var(--bg) 82%, transparent)", borderBottom: "1px solid var(--border)" }}
      >
        <div className="max-w-6xl mx-auto px-5 md:px-8 h-16 flex items-center justify-between">
          <button
            onClick={() => scrollTo("home")}
            className="display font-bold text-lg tracking-tight focus-ring"
          >
            KM<span style={{ color: "var(--accent)" }}>.</span>
          </button>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium" style={{ color: "var(--text-muted)" }}>
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className={`nav-link focus-ring ${activeSection === item.id ? "active" : ""}`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setDark((d) => !d)}
              aria-label="Toggle dark mode"
              className="w-9 h-9 rounded-full flex items-center justify-center ghost-btn focus-ring"
            >
              {dark ? <Sun size={16} /> : <Moon size={16} />}
            </button>
            <button
              onClick={() => setMenuOpen((m) => !m)}
              aria-label="Toggle menu"
              className="md:hidden w-9 h-9 rounded-full flex items-center justify-center ghost-btn focus-ring"
            >
              {menuOpen ? <X size={16} /> : <Menu size={16} />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav className="md:hidden flex flex-col px-5 pb-4 gap-3 text-sm font-medium" style={{ color: "var(--text-muted)" }}>
            {NAV_ITEMS.map((item) => (
              <button key={item.id} onClick={() => scrollTo(item.id)} className="text-left focus-ring py-1">
                {item.label}
              </button>
            ))}
          </nav>
        )}
      </header>

      <main className="max-w-6xl mx-auto px-5 md:px-8">
        {/* ============================= HERO ============================= */}
        <section id="home" className="min-h-screen flex items-center pt-24 pb-16">
          <div className="grid md:grid-cols-[1.1fr_0.9fr] gap-12 items-center w-full">
            <div>
              <Reveal>
                <Seal><MapPin size={12} /> {DATA.location}</Seal>
              </Reveal>

              <Reveal delay={80}>
                <h1 className="display font-bold leading-[1.05] mt-6" style={{ fontSize: "clamp(2.4rem, 6vw, 4.2rem)" }}>
                  {DATA.name}
                </h1>
              </Reveal>

              <Reveal delay={160}>
                <div className="mono mt-4 text-lg md:text-xl" style={{ color: "var(--accent)", minHeight: "1.6em" }}>
                  {typed}
                  <span className="cursor-blink" style={{ height: "1em" }}>&nbsp;</span>
                </div>
              </Reveal>

              <Reveal delay={240}>
                <p className="mt-5 text-lg max-w-xl" style={{ color: "var(--text-muted)" }}>
                  {DATA.tagline}
                </p>
              </Reveal>

              <Reveal delay={320}>
                <div className="mt-9 flex flex-wrap gap-3">
                  <button onClick={() => scrollTo("contact")} className="cta-btn focus-ring px-6 py-3 rounded-full text-sm inline-flex items-center gap-2">
                    Get in touch <ArrowUpRight size={16} />
                  </button>
                  <a
                    href={DATA.resumeLink}
                    className="ghost-btn focus-ring px-6 py-3 rounded-full text-sm inline-flex items-center gap-2 font-medium"
                  >
                    View resume
                  </a>
                </div>
              </Reveal>
            </div>

            {/* Signature hero visual: a stacked "certificate seal" motif — 
                built entirely with CSS, no external images */}
            <Reveal delay={200}>
              <div className="relative h-80 md:h-96 flex items-center justify-center">
                <div
                  className="absolute w-56 h-72 rounded-3xl card"
                  style={{ transform: "rotate(-8deg) translateX(-30px)", background: "var(--bg-panel-2)" }}
                />
                <div
                  className="absolute w-56 h-72 rounded-3xl card"
                  style={{ transform: "rotate(6deg) translateX(30px)", background: "var(--bg-panel-2)" }}
                />
                <div className="relative w-60 h-80 rounded-3xl card flex flex-col items-center justify-center gap-4 px-6 text-center">
                  <div
                    className="w-16 h-16 rounded-full flex items-center justify-center"
                    style={{ border: "2px dashed var(--seal-border)", color: "var(--accent)" }}
                  >
                    <Code2 size={26} />
                  </div>
                  <p className="display font-semibold text-sm">B.Sc Computer Science</p>
                  <p className="text-xs" style={{ color: "var(--text-muted)" }}>K.S.R. College · Class Topper</p>
                  <div className="w-10 h-px" style={{ background: "var(--border)" }} />
                  <p className="mono text-xs" style={{ color: "var(--accent-2)" }}>6 certifications · 2 internships</p>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ============================= ABOUT ============================= */}
        <section id="about" className="py-20 md:py-28">
          <Reveal>
            <p className="mono text-xs tracking-widest uppercase" style={{ color: "var(--accent-2)" }}>About</p>
            <h2 className="display font-bold text-3xl md:text-4xl mt-3 mb-8">A little more context</h2>
          </Reveal>
          <div className="grid md:grid-cols-[1.3fr_0.7fr] gap-10">
            <Reveal delay={100}>
              <p className="text-lg leading-relaxed" style={{ color: "var(--text-muted)" }}>
                {DATA.bio}
              </p>
            </Reveal>
            <Reveal delay={180}>
              <div className="card p-6 space-y-4">
                {DATA.achievements.map((a, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <Award size={16} className="mt-1 shrink-0" style={{ color: "var(--accent)" }} />
                    <p className="text-sm" style={{ color: "var(--text-muted)" }}>{a}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* ============================= SKILLS ============================= */}
        <section id="skills" className="py-20 md:py-28">
          <Reveal>
            <p className="mono text-xs tracking-widest uppercase" style={{ color: "var(--accent-2)" }}>Skills</p>
            <h2 className="display font-bold text-3xl md:text-4xl mt-3 mb-10">What I build with</h2>
          </Reveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {DATA.skills.map((s, i) => {
              const Icon = s.icon;
              return (
                <Reveal key={s.name} delay={i * 60}>
                  <div className="badge-card card p-5 h-full">
                    <Icon size={22} style={{ color: "var(--accent)" }} />
                    <p className="font-semibold mt-3 text-sm">{s.name}</p>
                    <p className="mono text-xs mt-2" style={{ color: "var(--accent-2)" }}>{s.level}</p>
                    <p className="text-xs mt-1" style={{ color: "var(--text-muted)" }}>{s.note}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </section>

        {/* ============================= PROJECTS ============================= */}
        <section id="projects" className="py-20 md:py-28">
          <Reveal>
            <p className="mono text-xs tracking-widest uppercase" style={{ color: "var(--accent-2)" }}>Projects</p>
            <h2 className="display font-bold text-3xl md:text-4xl mt-3 mb-3">Recent work</h2>
            <p className="text-sm mb-10" style={{ color: "var(--text-muted)" }}>
              {/* EDIT ME — once you have independent projects, replace this line and the cards below */}
              Currently framed around internship work — swap these in for personal projects as you build them.
            </p>
          </Reveal>
          <div className="grid md:grid-cols-3 gap-6">
            {DATA.projects.map((p, i) => (
              <Reveal key={p.title} delay={i * 90}>
                <div className="project-card card p-6 h-full flex flex-col">
                  <div className="flex-1">
                    <h3 className="display font-semibold text-lg">{p.title}</h3>
                    <p className="text-sm mt-3 leading-relaxed" style={{ color: "var(--text-muted)" }}>{p.description}</p>
                    <div className="flex flex-wrap gap-2 mt-4">
                      {p.stack.map((t) => (
                        <span key={t} className="mono text-[11px] px-2.5 py-1 rounded-full" style={{ background: "var(--bg-panel-2)", color: "var(--text-muted)" }}>
                          {t}
                        </span>
                      ))}
                    </div>
                    <p className="text-xs mt-4" style={{ color: "var(--accent)" }}>{p.role}</p>
                    <p className="text-xs mt-1" style={{ color: "var(--text-muted)" }}>{p.impact}</p>
                  </div>
                  <div className="flex gap-4 mt-6 pt-4" style={{ borderTop: "1px solid var(--border)" }}>
                    <a href={p.liveLink} className="text-xs font-medium inline-flex items-center gap-1 focus-ring">
                      Live <ExternalLink size={12} />
                    </a>
                    <a href={p.codeLink} className="text-xs font-medium inline-flex items-center gap-1 focus-ring">
                      Code <Github size={12} />
                    </a>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ============================= EXPERIENCE ============================= */}
        <section id="experience" className="py-20 md:py-28">
          <Reveal>
            <p className="mono text-xs tracking-widest uppercase" style={{ color: "var(--accent-2)" }}>Experience</p>
            <h2 className="display font-bold text-3xl md:text-4xl mt-3 mb-10">Where I've worked</h2>
          </Reveal>
          <div className="space-y-6">
            {DATA.experience.map((e, i) => (
              <Reveal key={e.org} delay={i * 100}>
                <div className="card p-6 flex flex-col md:flex-row md:items-start gap-4">
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
                    style={{ background: "var(--accent-soft)", color: "var(--accent)" }}
                  >
                    <Briefcase size={18} />
                  </div>
                  <div className="flex-1">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-1">
                      <h3 className="font-semibold">{e.title} · {e.org}</h3>
                      <span className="mono text-xs" style={{ color: "var(--text-muted)" }}>{e.period}</span>
                    </div>
                    <ul className="mt-3 space-y-1.5">
                      {e.points.map((pt, j) => (
                        <li key={j} className="text-sm flex gap-2" style={{ color: "var(--text-muted)" }}>
                          <span style={{ color: "var(--accent)" }}>—</span> {pt}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ============================= EDUCATION ============================= */}
        <section id="education" className="py-20 md:py-28">
          <Reveal>
            <p className="mono text-xs tracking-widest uppercase" style={{ color: "var(--accent-2)" }}>Education</p>
            <h2 className="display font-bold text-3xl md:text-4xl mt-3 mb-10">Academics</h2>
          </Reveal>

          <Reveal>
            <div className="card p-6 flex flex-col md:flex-row md:items-start gap-4 mb-10">
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
                style={{ background: "var(--accent-2-soft)", color: "var(--accent-2)" }}
              >
                <GraduationCap size={18} />
              </div>
              <div>
                <h3 className="font-semibold">{DATA.education.degree}</h3>
                <p className="text-sm mt-1" style={{ color: "var(--text-muted)" }}>{DATA.education.school}</p>
                <p className="mono text-xs mt-2" style={{ color: "var(--text-muted)" }}>{DATA.education.period}</p>
                <p className="text-sm mt-3" style={{ color: "var(--accent)" }}>{DATA.education.highlight}</p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={80}>
            <h3 className="font-semibold mb-5">Certifications</h3>
          </Reveal>
          <div className="grid sm:grid-cols-2 gap-4">
            {DATA.certifications.map((c, i) => (
              <Reveal key={c.name} delay={i * 60}>
                <div className="badge-card card p-5">
                  <div className="flex items-start justify-between gap-3">
                    <p className="font-medium text-sm">{c.name}</p>
                    <Seal><Award size={11} /></Seal>
                  </div>
                  <p className="text-xs mt-2" style={{ color: "var(--text-muted)" }}>{c.issuer}</p>
                  <p className="mono text-[11px] mt-1" style={{ color: "var(--accent-2)" }}>{c.meta}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ============================= CONTACT ============================= */}
        <section id="contact" className="py-20 md:py-28">
          <Reveal>
            <p className="mono text-xs tracking-widest uppercase" style={{ color: "var(--accent-2)" }}>Contact</p>
            <h2 className="display font-bold text-3xl md:text-4xl mt-3 mb-3">Let's talk</h2>
            <p className="text-sm mb-10 max-w-lg" style={{ color: "var(--text-muted)" }}>
              Open to internships, collaborations, or just a conversation about front-end and IoT. Reach out directly or use the form.
            </p>
          </Reveal>

          <div className="grid md:grid-cols-[0.9fr_1.1fr] gap-10">
            <Reveal delay={100}>
              <div className="space-y-4">
                <a href={`mailto:${DATA.email}`} className="card p-4 flex items-center gap-3 focus-ring">
                  <Mail size={18} style={{ color: "var(--accent)" }} />
                  <span className="text-sm">{DATA.email}</span>
                </a>
                <a href={DATA.github} target="_blank" rel="noreferrer" className="card p-4 flex items-center gap-3 focus-ring">
                  <Github size={18} style={{ color: "var(--accent)" }} />
                  <span className="text-sm">github.com/kavyamohankavyamohan496-afk</span>
                </a>
                <a href={DATA.linkedin} target="_blank" rel="noreferrer" className="card p-4 flex items-center gap-3 focus-ring">
                  <Linkedin size={18} style={{ color: "var(--accent)" }} />
                  <span className="text-sm">linkedin.com/in/kavyasri-m-964931335</span>
                </a>
              </div>
            </Reveal>

            <Reveal delay={180}>
              <form onSubmit={handleSubmit} className="card p-6 space-y-4">
                <div>
                  <label className="text-xs font-medium" htmlFor="name">Name</label>
                  <input id="name" required className="w-full mt-1.5 px-3 py-2.5 rounded-lg text-sm focus-ring" style={{ background: "var(--bg-panel-2)", border: "1px solid var(--border)" }} />
                </div>
                <div>
                  <label className="text-xs font-medium" htmlFor="email">Email</label>
                  <input id="email" type="email" required className="w-full mt-1.5 px-3 py-2.5 rounded-lg text-sm focus-ring" style={{ background: "var(--bg-panel-2)", border: "1px solid var(--border)" }} />
                </div>
                <div>
                  <label className="text-xs font-medium" htmlFor="message">Message</label>
                  <textarea id="message" required rows={4} className="w-full mt-1.5 px-3 py-2.5 rounded-lg text-sm resize-none focus-ring" style={{ background: "var(--bg-panel-2)", border: "1px solid var(--border)" }} />
                </div>
                <button type="submit" className="cta-btn focus-ring w-full py-3 rounded-lg text-sm inline-flex items-center justify-center gap-2">
                  {formStatus === "sent" ? "Message noted — thank you" : <>Send message <Send size={14} /></>}
                </button>
                <p className="text-xs" style={{ color: "var(--text-muted)" }}>
                  {/* EDIT ME — connect to Formspree/EmailJS for real delivery */}
                  This form is a placeholder. Connect it to Formspree or EmailJS, or use the email link above.
                </p>
              </form>
            </Reveal>
          </div>
        </section>
      </main>

      {/* ============================= FOOTER ============================= */}
      <footer className="border-t" style={{ borderColor: "var(--border)" }}>
        <div className="max-w-6xl mx-auto px-5 md:px-8 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs" style={{ color: "var(--text-muted)" }}>
            © {new Date().getFullYear()} {DATA.name}. Built with React & Tailwind.
          </p>
          <div className="flex gap-6 text-xs" style={{ color: "var(--text-muted)" }}>
            {NAV_ITEMS.slice(1).map((item) => (
              <button key={item.id} onClick={() => scrollTo(item.id)} className="focus-ring hover:opacity-80">
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
