"use client";
import { motion, Variants } from "framer-motion";
import { FaReact, FaJava, FaPython, FaDocker, FaGithub, FaLinux } from "react-icons/fa";
import { SiNextdotjs, SiTailwindcss, SiTypescript, SiCplusplus, SiC, SiMysql, SiPostgresql, SiMongodb } from "react-icons/si";
import Link from "next/link";
import { formations } from "../data/formations";
import { projects } from "../data/projects";
import { useState, useEffect } from "react";

const skills = [
  { icon: FaReact, name: "React", color: "text-[#61DAFB]" },
  { icon: SiNextdotjs, name: "Next.js", color: "text-white" },
  { icon: SiTailwindcss, name: "Tailwind CSS", color: "text-[#06B6D4]" },
  { icon: SiTypescript, name: "TypeScript", color: "text-[#3178C6]" },
  { icon: FaJava, name: "Java", color: "text-[#ea2d2e]" },
  { icon: FaPython, name: "Python", color: "text-[#3776AB]" },
  { icon: SiCplusplus, name: "C++", color: "text-[#00599C]" },
  { icon: SiC, name: "C", color: "text-[#A8B9CC]" },
  { icon: SiMysql, name: "MySQL", color: "text-[#4479A1]" },
  { icon: SiPostgresql, name: "PostgreSQL", color: "text-[#4169E1]" },
  { icon: SiMongodb, name: "MongoDB", color: "text-[#47A248]" },
  { icon: FaGithub, name: "GitHub", color: "text-white" },
  { icon: FaDocker, name: "Docker", color: "text-[#2496ED]" },
  { icon: FaLinux, name: "Linux", color: "text-[#FCC624]" },
];

// Typing effect hook
function useTypingEffect(text: string, speed: number = 80) {
  const [displayedText, setDisplayedText] = useState("");
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    let i = 0;
    setDisplayedText("");
    setIsComplete(false);
    const interval = setInterval(() => {
      if (i < text.length) {
        setDisplayedText(text.slice(0, i + 1));
        i++;
      } else {
        setIsComplete(true);
        clearInterval(interval);
      }
    }, speed);
    return () => clearInterval(interval);
  }, [text, speed]);

  return { displayedText, isComplete };
}

export default function Home() {
  const { displayedText, isComplete } = useTypingEffect("Étudiant en BUT Informatique", 80);

  const fadeInUp: Variants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" as const } }
  };

  const staggerContainer: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white overflow-hidden">

      {/* ==================== HERO SECTION ==================== */}
      <section className="relative h-screen w-full flex items-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img
            src="/yuji.png"
            alt="Hero background"
            className="w-full h-full object-cover object-center"
          />
          {/* Gradient overlays for readability */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-black/30" />
          {/* Red tinted overlay for atmosphere */}
          <div className="absolute inset-0 bg-red-950/10 mix-blend-multiply" />
        </div>

        {/* Hero Content */}
        <div className="container mx-auto px-6 md:px-16 relative z-20 pt-20">
          <div className="max-w-2xl">
            {/* Greeting line */}
            <p className="text-zinc-400 text-sm md:text-base mb-3 tracking-widest uppercase animate-fade-in-up flex items-center gap-2">
              Hey, je suis Ziyad Bouqalba
            </p>

            {/* Main heading with typing effect */}
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold mb-6 leading-tight animate-fade-in-up-delay-1">
              <span className={`${!isComplete ? 'typing-cursor' : ''}`}>
                {displayedText}
              </span>
            </h1>

            {/* Description */}
            <p className="text-base md:text-lg text-zinc-300 mb-10 max-w-xl leading-relaxed animate-fade-in-up-delay-2">
              Étudiant en BUT3 Informatique, je suis passionné par le développement
              logiciel et les nouvelles technologies. J&apos;aime concevoir des applications
              et améliorer mes compétences en explorant constamment de nouveaux outils
              et frameworks.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 animate-fade-in-up-delay-3">
              <Link
                href="#projects"
                className="inline-flex items-center gap-2 bg-[#dc2626] text-white px-8 py-3.5 rounded-md font-semibold text-base md:text-lg btn-red-glow hover:bg-[#b91c1c] transition-all duration-300"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
                Voir Projets
              </Link>
              <a
                href="#"
                className="inline-flex items-center gap-2 border-2 border-zinc-500 text-white px-8 py-3.5 rounded-md font-semibold text-base md:text-lg hover:border-white hover:bg-white/5 transition-all duration-300"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                Télécharger CV
              </a>
            </div>
          </div>
        </div>

        {/* Scroll Down Indicator */}
        <div className="absolute bottom-10 right-10 z-20 animate-fade-in-up-delay-4">
          <a href="#skills" className="flex flex-col items-center gap-2 text-zinc-400 hover:text-white transition-colors group">
            <div className="w-10 h-10 rounded-full border-2 border-zinc-500 flex items-center justify-center group-hover:border-[#dc2626] transition-colors animate-bounce-scroll">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </a>
        </div>
      </section>

      {/* ==================== CONTENT SECTIONS ==================== */}
      <div className="px-6 md:px-16 pb-20 relative z-30 space-y-20">

        {/* Row 1: Compétences */}
        <motion.section
          id="skills"
          className="space-y-6 pt-10"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
        >
          <motion.h2 variants={fadeInUp} className="text-xl md:text-2xl font-bold text-white flex items-center gap-3">
            <span className="w-8 h-0.5 bg-[#dc2626]"></span>
            Mes Compétences
          </motion.h2>

          <div className="relative flex overflow-x-hidden w-full group py-8">
            <div className="absolute inset-y-0 left-0 w-12 md:w-24 bg-gradient-to-r from-[#0a0a0a] to-transparent z-10 pointer-events-none" />
            <div className="absolute inset-y-0 right-0 w-12 md:w-24 bg-gradient-to-l from-[#0a0a0a] to-transparent z-10 pointer-events-none" />

            <div className="flex whitespace-nowrap w-fit animate-marquee">
              {[...skills, ...skills, ...skills, ...skills].map((skill, index) => (
                <div key={index} className="flex flex-col items-center justify-center min-w-[120px] md:min-w-[160px] gap-4 group/skill">
                  <skill.icon className={`w-12 h-12 md:w-16 md:h-16 ${skill.color} transition-transform duration-300 group-hover/skill:scale-110`} />
                  <span className="text-zinc-400 font-medium text-sm md:text-base">{skill.name}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.section>

        {/* About Me / Passions */}
        <motion.section
          id="about"
          className="space-y-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
        >
          <motion.h2 variants={fadeInUp} className="text-2xl md:text-3xl font-extrabold italic text-[#dc2626]">
            Mes Passions
          </motion.h2>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mx-4 sm:mx-12 md:mx-20 lg:mx-28">
            {[
              { label: "Gastronomie", desc: "Explorer de nouvelles saveurs et cuisines du monde." },
              { label: "Voyages", desc: "Découvrir de nouvelles cultures et horizons." },
              { label: "Cinéma", desc: "Films, séries et univers cinématographiques." },
              { label: "Sport", desc: "Se dépasser et repousser ses limites." },
              { label: "Jeux Vidéos", desc: "Gaming, e-sport et mondes virtuels." },
              { label: "Technologie", desc: "Toujours à l'affût des dernières innovations." },
            ].map((passion, i) => (
              <motion.div
                key={i}
                variants={fadeInUp}
                className="flip-card aspect-[16/10]"
              >
                <div className="flip-card-inner">
                  {/* Front */}
                  <div className="flip-card-front">
                    <img
                      src="/yuji.png"
                      alt={passion.label}
                      className="w-full h-full object-cover transition-all duration-500"
                    />
                    <div className="absolute inset-0 bg-black/40" />
                    <div className="absolute inset-0 flex items-center justify-center p-4">
                      <h3 className="text-2xl md:text-4xl font-black text-white drop-shadow-lg italic text-center">
                        {passion.label}
                      </h3>
                    </div>
                  </div>
                  {/* Back */}
                  <div className="flip-card-back bg-[#0a0a0a] border border-[#dc2626]/30">
                    <div className="relative w-full h-full">
                      <img
                        src="/yuji.png"
                        alt={passion.label}
                        className="w-full h-full object-cover blur-sm opacity-30"
                      />
                      <div className="absolute inset-0 flex flex-col items-center justify-center p-5 text-center">
                        <h3 className="text-lg md:text-xl font-extrabold text-[#dc2626] italic mb-2">
                          {passion.label}
                        </h3>
                        <p className="text-zinc-300 text-sm leading-relaxed">
                          {passion.desc}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Row 2: Formation */}
        <motion.section
          id="formation"
          className="space-y-6"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
        >
          <motion.h2 variants={fadeInUp} className="text-xl md:text-2xl font-bold text-white flex items-center gap-3">
            <span className="w-8 h-0.5 bg-[#dc2626]"></span>
            Ma Formation
          </motion.h2>
          <div className="flex gap-5 overflow-x-auto pb-4 scrollbar-hide snap-x">
            {formations.map((formation) => (
              <motion.div
                key={formation.id}
                variants={fadeInUp}
                className="w-[280px] md:w-[320px] shrink-0 snap-start group cursor-pointer"
              >
                <Link href={`/formations/${formation.id}`} className="block">
                  {/* Thumbnail Section */}
                  <div className="relative aspect-video w-full rounded-lg overflow-hidden bg-zinc-900 mb-3 ring-1 ring-white/5 group-hover:ring-[#dc2626]/30 transition-all duration-300">
                    <img src={formation.image} alt={formation.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />

                    {/* Hover overlay */}
                    <div className="absolute inset-0 bg-transparent group-hover:bg-black/30 transition-colors duration-300 flex items-center justify-center">
                      <div className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-[#dc2626]/80 flex items-center justify-center backdrop-blur-sm opacity-0 group-hover:opacity-100 scale-75 group-hover:scale-100 transition-all duration-300">
                        <svg className="w-6 h-6 md:w-7 md:h-7 text-white ml-0.5" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M8 5v14l11-7z" />
                        </svg>
                      </div>
                    </div>

                    {/* Duration badge */}
                    <div className="absolute bottom-2 right-2 bg-[#dc2626] px-2.5 py-0.5 rounded text-xs font-bold text-white z-10">
                      {formation.years}
                    </div>
                  </div>

                  {/* Text Section */}
                  <div className="px-1">
                    <p className="text-[#dc2626] text-xs font-semibold mb-1 uppercase tracking-wider">{formation.location}</p>
                    <h3 className="text-base md:text-lg font-bold text-white mb-1 line-clamp-2 group-hover:text-zinc-200 transition-colors">{formation.title}</h3>
                    <p className="text-zinc-500 text-sm line-clamp-1">
                      {formation.tags.slice(0, 3).join(" • ")}
                    </p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Row 3: Projets */}
        <motion.section
          id="projects"
          className="space-y-6"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
        >
          <motion.h2 variants={fadeInUp} className="text-xl md:text-2xl font-bold text-white flex items-center justify-between">
            <span className="flex items-center gap-3">
              <span className="w-8 h-0.5 bg-[#dc2626]"></span>
              Mes Projets
            </span>
            <a href="https://github.com/zbouqalba" target="_blank" rel="noopener noreferrer" className="text-sm text-zinc-400 hover:text-[#dc2626] flex items-center gap-2 transition-colors">
              Voir tout sur GitHub <FaGithub className="w-4 h-4" />
            </a>
          </motion.h2>
          <div className="flex gap-5 overflow-x-auto pb-4 scrollbar-hide snap-x">
            {projects.map((project) => (
              <motion.div
                key={project.id}
                variants={fadeInUp}
                className="w-[280px] md:w-[320px] shrink-0 snap-start group cursor-pointer"
              >
                <Link href={`/projets/${project.id}`} className="block">
                  {/* Thumbnail Section */}
                  <div className="relative aspect-video w-full rounded-lg overflow-hidden bg-zinc-900 mb-3 ring-1 ring-white/5 group-hover:ring-[#dc2626]/30 transition-all duration-300">
                    <img src={project.image} alt={project.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />

                    {/* Hover overlay */}
                    <div className="absolute inset-0 bg-transparent group-hover:bg-black/30 transition-colors duration-300 flex items-center justify-center">
                      <div className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-[#dc2626]/80 flex items-center justify-center backdrop-blur-sm opacity-0 group-hover:opacity-100 scale-75 group-hover:scale-100 transition-all duration-300">
                        <svg className="w-6 h-6 md:w-7 md:h-7 text-white ml-0.5" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M8 5v14l11-7z" />
                        </svg>
                      </div>
                    </div>
                  </div>
                  <div className="px-1">
                    <p className="text-[#dc2626] text-xs font-semibold mb-1 uppercase tracking-wider">{project.role}</p>
                    <h3 className="text-base md:text-lg font-bold text-white mb-1 line-clamp-2 group-hover:text-zinc-200 transition-colors">{project.title}</h3>
                    <p className="text-zinc-500 text-sm line-clamp-1">
                      {project.tags.slice(0, 3).join(" • ")}
                    </p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </motion.section>

      </div>

    </div>
  );
}
