"use client";

import { useState, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Github, Linkedin, Mail, ExternalLink, ArrowRight, Sparkles, Menu, X } from "lucide-react";
import { personalInfo } from "@/data/personal";
import { techStack } from "@/data/techStack";
import { projects } from "@/data/projects";

const navLinks = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

function FloatingOrb({ className }: { className?: string }) {
  return (
    <div className={`absolute rounded-full blur-3xl opacity-20 ${className}`}>
      <div className="w-64 h-64 md:w-96 md:h-96 bg-gradient-to-r from-green-500 to-emerald-600" />
    </div>
  );
}

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [mobileMenuOpen]);

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled || mobileMenuOpen
            ? "bg-black/80 backdrop-blur-xl border-b border-white/5"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-6xl mx-auto px-4 md:px-6 py-4 flex justify-between items-center">
          <motion.a
            href="#"
            className="text-2xl font-bold bg-gradient-to-r from-green-400 to-emerald-500 bg-clip-text text-transparent"
            whileHover={{ scale: 1.05 }}
          >
            AR
          </motion.a>
          
          <div className="hidden md:flex gap-8">
            {navLinks.map((link, i) => (
              <motion.a
                key={link.href}
                href={link.href}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * i }}
                className="nav-link text-zinc-400 hover:text-white transition-colors text-sm tracking-wide relative group"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-green-500 transition-all duration-300 group-hover:w-full" />
              </motion.a>
            ))}
          </div>
          
          <button
            className="md:hidden p-2 text-zinc-400 hover:text-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </motion.nav>
      
      {mobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, x: "100%" }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: "100%" }}
          className="fixed inset-0 z-40 bg-black/95 backdrop-blur-xl pt-20 px-6 md:hidden"
        >
          <div className="flex flex-col gap-6">
            {navLinks.map((link, i) => (
              <motion.a
                key={link.href}
                href={link.href}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 * i }}
                onClick={() => setMobileMenuOpen(false)}
                className="text-2xl text-zinc-400 hover:text-white transition-colors relative group w-fit"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-green-500 transition-all duration-300 group-hover:w-full" />
              </motion.a>
            ))}
          </div>
        </motion.div>
      )}
    </>
  );
}

function Hero() {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const y2 = useTransform(scrollY, [0, 500], [0, -150]);

  return (
    <section className="min-h-screen flex items-center justify-center px-4 md:px-6 pt-24 md:pt-20 relative overflow-hidden">
      <FloatingOrb className="top-10 -left-32 md:top-20 md:-left-48" />
      <FloatingOrb className="bottom-10 -right-32 md:bottom-20 md:-right-48" />
      
      <motion.div
        style={{ y: y1 }}
        className="absolute top-20 -right-4 md:right-10 w-32 md:w-72 h-32 md:h-72 border border-green-500/20 rounded-full hidden sm:block"
      />
      <motion.div
        style={{ y: y2 }}
        className="absolute bottom-32 left-4 md:left-10 w-24 md:w-48 h-24 md:h-48 border border-emerald-500/20 rounded-full hidden sm:block"
      />
      
      <div className="max-w-4xl text-center relative z-10 px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {personalInfo.available && (
            <span className="inline-flex items-center gap-2 px-3 py-1.5 md:px-4 md:py-2 rounded-full bg-white/5 border border-white/10 text-green-400 text-xs md:text-sm mb-4 md:mb-6">
              <Sparkles className="w-3 h-3 md:w-4 md:h-4" />
              Available to work
            </span>
          )}
        </motion.div>
        
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-4 md:mb-6"
        >
          <span className="block bg-gradient-to-r from-white via-white to-zinc-500 bg-clip-text text-transparent">
            {personalInfo.name.split(' ')[0]}
          </span>
          <span className="block bg-gradient-to-r from-green-400 to-emerald-600 bg-clip-text text-transparent">
            {personalInfo.name.split(' ')[1]}
          </span>
        </motion.h1>
        
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="text-lg md:text-2xl text-zinc-400 mb-6 md:mb-8 font-light"
        >
          {personalInfo.title}
        </motion.p>
        
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="text-sm md:text-lg text-zinc-500 max-w-lg mx-auto mb-8 md:mb-12 px-2"
        >
          {personalInfo.tagline}
        </motion.p>
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="flex gap-3 md:gap-4 justify-center flex-wrap"
        >
          <motion.a
            href="#projects"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="group px-6 py-3 md:px-8 md:py-4 bg-white text-black font-semibold rounded-full flex items-center gap-2 hover:bg-zinc-200 transition-colors text-sm md:text-base"
          >
            View Projects
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </motion.a>
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-6 py-3 md:px-8 md:py-4 border border-zinc-700 text-white font-semibold rounded-full hover:border-zinc-500 hover:bg-white/5 transition-colors text-sm md:text-base"
          >
            Contact Me
          </motion.a>
        </motion.div>
      </div>
      
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 1 }}
        className="absolute bottom-8 md:bottom-10 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="w-5 h-8 md:w-6 md:h-10 border-2 border-zinc-700 rounded-full flex justify-center pt-1.5 md:pt-2"
        >
          <motion.div className="w-1 h-2 md:h-2.5 bg-zinc-500 rounded-full" />
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1, duration: 0.8 }}
        className="hidden lg:block absolute right-10 top-1/2 -translate-y-1/2 w-80"
      >
        <div className="bg-zinc-900/80 backdrop-blur-sm border border-white/10 rounded-xl p-4 font-mono text-sm">
          <div className="flex gap-2 mb-3">
            <div className="w-3 h-3 rounded-full bg-red-500/80" />
            <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
            <div className="w-3 h-3 rounded-full bg-green-500/80" />
          </div>
          <div className="text-zinc-400 space-y-1">
            <p><span className="text-purple-400">const</span> <span className="text-blue-400">developer</span> = {"{"}</p>
            <p className="pl-4"><span className="text-green-400">name</span>: <span className="text-yellow-300">"{personalInfo.name}"</span>,</p>
            <p className="pl-4"><span className="text-green-400">role</span>: <span className="text-yellow-300">"{personalInfo.title}"</span>,</p>
            <p className="pl-4"><span className="text-green-400">available</span>: <span className="text-orange-400">{personalInfo.available ? "true" : "false"}</span>,</p>
            <p>{"}"}</p>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="py-20 md:py-32 px-4 md:px-6 relative">
      <div className="max-w-4xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-2xl md:text-4xl font-bold mb-8 md:mb-12 flex items-center gap-3 md:gap-4"
        >
          <span className="text-green-500 font-mono">01.</span>
          <span className="bg-gradient-to-r from-white to-zinc-500 bg-clip-text text-transparent">
            About Me
          </span>
        </motion.h2>
        
        <div className="grid md:grid-cols-3 gap-8 md:gap-12">
          <div className="md:col-span-2 space-y-4 md:space-y-6 text-zinc-400 leading-relaxed text-sm md:text-base">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              I am a <span className="text-white">backend developer</span> with experience in building 
              RESTful APIs, microservices, and scalable architectures. 
              I specialize in modern technologies and best development practices.
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              I enjoy solving complex problems and optimizing application performance. 
              I am always learning new technologies and improving my skills.
            </motion.p>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="pt-2 md:pt-4"
            >
              <h3 className="text-white font-mono mb-3 md:mb-4 text-sm md:text-base">Experience</h3>
              <ul className="space-y-2 md:space-y-3">
                {personalInfo.experience.map((exp, i) => (
                  <li key={i} className="flex items-start gap-2 md:gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-500 mt-1.5 md:mt-2 flex-shrink-0" />
                    <span className="text-xs md:text-sm">{exp}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="pt-2 md:pt-4"
            >
              <h3 className="text-white font-mono mb-3 md:mb-4 text-sm md:text-base">Education</h3>
              <ul className="space-y-2 md:space-y-3">
                {personalInfo.education.map((edu, i) => (
                  <li key={i} className="flex items-start gap-2 md:gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 md:mt-2 flex-shrink-0" />
                    <span className="text-xs md:text-sm">{edu}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="flex justify-center md:block"
          >
            <div className="relative">
              <div className="w-40 h-40 md:w-56 md:h-56 rounded-2xl bg-gradient-to-br from-green-500/20 to-emerald-600/20 border border-green-500/30 p-1">
                <div className="w-full h-full bg-zinc-900/80 rounded-xl flex items-center justify-center">
                  <span className="text-5xl md:text-7xl">👨‍💻</span>
                </div>
              </div>
              <div className="absolute -inset-4 bg-gradient-to-r from-green-500/20 to-emerald-500/20 rounded-2xl blur-xl -z-10" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function TechStack() {
  return (
    <section id="skills" className="py-20 md:py-32 px-4 md:px-6 relative">
      <div className="max-w-5xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-2xl md:text-4xl font-bold mb-8 md:mb-12 flex items-center gap-3 md:gap-4"
        >
          <span className="text-green-500 font-mono">02.</span>
          <span className="bg-gradient-to-r from-white to-zinc-500 bg-clip-text text-transparent">
            Tech Stack
          </span>
        </motion.h2>
        
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-4 lg:grid-cols-6 gap-2 md:gap-4">
          {techStack.map((tech, i) => (
            <motion.div
              key={tech.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="group relative p-3 md:p-5 bg-zinc-900/50 backdrop-blur-sm rounded-xl border border-white/5 hover:border-green-500/30 transition-all cursor-default"
            >
              <div className="flex flex-col items-center gap-1 md:gap-3">
                <tech.icon 
                  className="w-5 h-5 md:w-8 md:h-8 transition-all group-hover:scale-110" 
                  style={{ color: tech.color }}
                />
                <span className="text-xs md:text-sm text-zinc-400 group-hover:text-white font-medium text-center">
                  {tech.name}
                </span>
              </div>
              <div className="absolute inset-0 bg-gradient-to-b from-green-500/5 to-transparent rounded-xl opacity-0 group-hover:opacity-100 transition-opacity" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section id="projects" className="py-20 md:py-32 px-4 md:px-6 relative">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-2xl md:text-4xl font-bold mb-8 md:mb-12 flex items-center gap-3 md:gap-4"
        >
          <span className="text-green-500 font-mono">03.</span>
          <span className="bg-gradient-to-r from-white to-zinc-500 bg-clip-text text-transparent">
            Projects
          </span>
        </motion.h2>
        
        <div className="grid md:grid-cols-2 gap-4 md:gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -8 }}
              className="group relative bg-zinc-900/50 backdrop-blur-sm border border-white/5 rounded-2xl p-5 md:p-7 hover:border-green-500/30 transition-all overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-20 h-20 md:w-32 md:h-32 bg-gradient-to-bl from-green-500/10 to-transparent rounded-bl-full" />
              
              <div className="flex justify-between items-start mb-3 md:mb-4 relative z-10">
                <h3 className="text-lg md:text-xl font-semibold text-white group-hover:text-green-400 transition-colors">
                  {project.title}
                </h3>
                <div className="flex gap-2 md:gap-3">
                  <motion.a
                    href={project.github}
                    whileHover={{ scale: 1.2 }}
                    className="text-zinc-500 hover:text-white transition-colors"
                  >
                    <Github className="w-4 h-4 md:w-5 md:h-5" />
                  </motion.a>
                  <motion.a
                    href={project.demo}
                    whileHover={{ scale: 1.2 }}
                    className="text-zinc-500 hover:text-green-400 transition-colors"
                  >
                    <ExternalLink className="w-4 h-4 md:w-5 md:h-5" />
                  </motion.a>
                </div>
              </div>
              
              <p className="text-zinc-400 mb-4 md:mb-5 text-xs md:text-sm leading-relaxed">
                {project.description}
              </p>
              
              <div className="flex flex-wrap gap-1.5 md:gap-2">
                {project.tech.map((t, j) => (
                  <span
                    key={j}
                    className="text-[10px] md:text-xs font-mono text-green-400 bg-green-500/10 px-2 md:px-3 py-1 md:py-1.5 rounded-full border border-green-500/20"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="py-20 md:py-32 px-4 md:px-6 relative">
      <div className="max-w-3xl mx-auto text-center relative z-10">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-2xl md:text-4xl font-bold mb-4 md:mb-6 flex items-center justify-center gap-3 md:gap-4"
        >
          <span className="text-green-500 font-mono">04.</span>
          <span className="bg-gradient-to-r from-white to-zinc-500 bg-clip-text text-transparent">
            Contact
          </span>
        </motion.h2>
        
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-base md:text-xl text-zinc-400 mb-8 md:mb-10"
        >
          Have a project in mind? Want to work together?
          <br />
          <span className="text-white">Get in touch.</span>
        </motion.p>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="flex justify-center gap-4 md:gap-6 mb-8 md:mb-12"
        >
          {[
            { icon: Github, href: personalInfo.github, label: "GitHub" },
            { icon: Linkedin, href: personalInfo.linkedin, label: "LinkedIn" },
            { icon: Mail, href: `mailto:${personalInfo.email}`, label: "Email" },
          ].map((social) => (
            <motion.a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.1, y: -5 }}
              whileTap={{ scale: 0.95 }}
              className="p-3 md:p-4 bg-zinc-900/80 border border-white/5 rounded-full hover:border-green-500/50 hover:bg-zinc-800 transition-all"
              aria-label={social.label}
            >
              <social.icon className="w-5 h-5 md:w-6 md:h-6 text-zinc-400 hover:text-white transition-colors" />
            </motion.a>
          ))}
        </motion.div>
        
        <motion.a
          href={`mailto:${personalInfo.email}`}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="inline-block px-8 md:px-10 py-3 md:py-4 bg-white text-black font-semibold rounded-full hover:bg-zinc-200 transition-colors text-sm md:text-base"
        >
          Send Email
        </motion.a>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="py-6 md:py-8 px-4 md:px-6 border-t border-white/5">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-3 md:gap-4">
        <p className="text-zinc-500 text-xs md:text-sm">
          © {new Date().getFullYear()} {personalInfo.name}
        </p>
        <p className="text-zinc-600 text-xs md:text-sm font-mono">
          Built with <span className="text-green-500">Next.js</span>
        </p>
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-green-900/20 via-[#0a0a0a] to-[#0a0a0a]" />
      <div className="fixed inset-0 bg-[url('/grid.svg')] opacity-[0.03]" />
      
      <div className="relative z-10">
        <Navbar />
        <Hero />
        <About />
        <TechStack />
        <Projects />
        <Contact />
        <Footer />
      </div>
    </div>
  );
}
