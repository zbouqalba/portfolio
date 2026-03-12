"use client";
import { useState } from "react";
import { motion, Variants, AnimatePresence } from "framer-motion";
import { FaReact, FaJava, FaPython, FaDocker, FaGithub, FaLinux } from "react-icons/fa";
import { SiNextdotjs, SiTailwindcss, SiTypescript, SiCplusplus, SiC, SiMysql, SiPostgresql, SiMongodb } from "react-icons/si";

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
const formations = [
  {
    id: "but-info",
    title: "BUT Informatique",
    years: "2022 - 2025",
    location: "IUT Robert Schuman",
    shortDesc: "Développement logiciel, bases de données, réseaux et gestion de projet.",
    longDesc: "Le Bachelor Universitaire de Technologie (BUT) en Informatique est une formation axée sur la pratique qui permet d'acquérir de solides compétences en développement logiciel (front-end et back-end), conception et administration de bases de données, gestion de systèmes et réseaux, ainsi que la gestion de projets informatiques selon les méthodes agiles. J'y ai développé de nombreux projets en équipe de A à Z.",
    tags: ["Développement", "Base de Données", "Réseaux", "Agile", "Gestion de Projet"],
    image: "/Iut.png"
  },
  {
    id: "bac-general",
    title: "Baccalauréat Général",
    years: "2022",
    location: "Lycée",
    shortDesc: "Spécialités Mathématiques, Physique & Chimie. Mention Assez Bien.",
    longDesc: "Obtention du Baccalauréat Général avec la mention Assez Bien. J'ai suivi les spécialités Mathématiques, Physique et Chimie. Ces enseignements scientifiques rigoureux m'ont permis de développer un esprit d'analyse et de logique structuré, me préparant ainsi aux exigences de mes études supérieures en informatique.",
    tags: ["Mathématiques", "Physique", "Chimie", "Sciences", "Logique"],
    image: "/LyceePasteur.png"
  }
];

type Project = {
  id: string;
  title: string;
  role: string;
  shortDesc: string;
  longDesc: string;
  tags: string[];
  image: string;
  heroImage?: string;
  link: string;
};

const projects: Project[] = [
  {
    id: "odystrass",
    title: "OdyStrasMobile",
    role: "Développeur Mobile (Équipe de 5)",
    shortDesc: "Application de saisie et de simulation de parcours pour les agents de terrain.",
    longDesc: "Développée en équipe de 5 avec React Expo, OdyStrasMobile est une application permettant aux agents de terrain de saisir des points d'intérêts lors d'événements. Elle intègre l'affichage GPS en temps réel, l'enregistrement de points (coordonnées, photos, commentaires) et simule un déplacement ordonné avec détection automatique d'arrivée et guidage.",
    tags: ["React Native", "Expo", "TypeScript", "GPS", "Équipe"],
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=800&auto=format&fit=crop",
    link: "https://github.com/zbouqalba/OdyStrasMobile"
  },
  {
    id: "t4meline",
    title: "T4MELINE",
    role: "Développeur",
    shortDesc: "Jeu web éducatif de construction d'une frise historique des services publics.",
    longDesc: "T4MELINE est une application web proposant un jeu de construction d'une frise historique des services publics à l'aide de cartes. Ce jeu éducatif et ludique permet aux joueurs de placer des événements dans leur ordre chronologique.\n\n1. Description du jeu\n• Matériel : Un jeu de cartes (titre, type, service public, description, date)\n• Zones principales : Pioche centrale et frise chronologique.\n• Paramètres : Nombre de joueurs, nombre maximal de cartes, points pour gagner.\n• Déroulement : À tour de rôle, chaque joueur pioche une carte et la place dans la frise. Si l'ordre est respecté, un point est marqué. Sinon, la carte est replacée automatiquement.\n\n2. Fonctionnalités principales\n• Menu principal : Gestion de l'ajout/suppression des joueurs, configuration des points et lancement.\n• En jeu : Pioche interactive, frise avec vérification automatique de la chronologie.\n• Leaderboard : Suivi des scores des joueurs en temps réel et classement décroissant.\n• Fin de partie : Écran de fin au score atteint (ou si la pioche est vide) avec possibilité de rejouer.",
    tags: ["Jeu Web", "Éducatif", "Chronologie"],
    image: "/t4melineMainMenu.png",
    heroImage: "/t4melineGame.png",
    link: "https://github.com/zbouqalba/t4hub"
  },
  {
    id: "mayathebee",
    title: "MayaTheBee",
    role: "Développeur (Nuit de l'Info)",
    shortDesc: "Jeu éducatif Godot Engine promouvant les logiciels libres et le numérique responsable.",
    longDesc: "Un jeu éducatif développé avec Godot Engine 3.x pour promouvoir les logiciels libres, l'open source et le numérique responsable.\nJeu en équipe réalisé durant la Nuit de l'Info.\n\n📖 Synopsis\nVous incarnez un membre du NIRD (Numérique Inclusif, Responsable et Durable), un collectif d'étudiants engagés dans la promotion des logiciels libres. Votre mission : convaincre le Directeur du lycée d'adopter les solutions open source !\n\n🎯 Objectif Principal\nConvaincre le Directeur d'adopter les logiciels libres et open source dans l'établissement scolaire.\n\nPour y parvenir, vous devez :\n📚 Apprendre en parlant aux PNJ (professeurs, élèves, personnel)\n🧠 Accumuler des connaissances sur différents sujets\n💬 Débloquer des arguments pour le débat final avec le Directeur\n🎯 Atteindre le seuil de conviction requis (75% de connaissances)",
    tags: ["Godot Engine", "Jeu Éducatif", "Open Source", "Nuit de l'Info"],
    image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=800&auto=format&fit=crop",
    link: "https://github.com/zbouqalba/mayathebee"
  },
  {
    id: "esra",
    title: "ESRA",
    role: "Alternant Développeur Power Apps (Qwerio)",
    shortDesc: "Application métier Power Apps intégrant un composant PCF pour la gestion de toitures.",
    longDesc: "Réalisée lors de mon alternance chez Qwerio, à destination de notre client Électricité de Strasbourg. \nCette application Power Apps intègre un composant de code spécialisé (PCF) permettant de visualiser et configurer l'installation de panneaux solaires sur une toiture.\n\nFonctionnalités clés :\n• Import d'images : Chargement d'une image de toiture et d'un modèle de panneau.\n• Zones de panneaux : Création et positionnement de zones rectangulaires.\n• Configuration : Définition des lignes et colonnes par zone.\n• Masques interactifs : Création de polygones d'exclusion (obstables, cheminées).\n• Annotations : Ajout de flèches et textes documentaires.\n• Export : Génération d'une image PNG finale.",
    tags: ["Power Apps", "PCF", "Qwerio", "Client ES"],
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=800&auto=format&fit=crop",
    link: "https://github.com/zbouqalba/ESRA"
  }
];

export default function Home() {
  const [selectedFormation, setSelectedFormation] = useState<typeof formations[0] | null>(null);
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null);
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
    <div className="min-h-screen bg-[#141414] text-white overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-[85vh] w-full flex items-center">
        {/* Background Image Overlay */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/50 to-transparent z-10" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-transparent to-transparent z-10" />
          <div className="w-full h-full bg-zinc-800 object-cover" />
        </div>

        {/* Hero Content */}
        <div className="container mx-auto px-4 md:px-12 relative z-20 pt-20">
          <motion.div
            className="max-w-2xl"
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
          >
            <motion.h1 variants={fadeInUp} className="text-5xl md:text-7xl font-bold mb-4 drop-shadow-2xl">
              Ziyad
              <br className="hidden md:block" /> BOUQALBA
            </motion.h1>
            <motion.p variants={fadeInUp} className="text-lg md:text-xl mb-6 text-zinc-300 drop-shadow-lg font-medium">
              Étudiant en BUT3 Informatique &bull; 2025 &bull; Disponible pour opportunités
            </motion.p>
            <motion.p variants={fadeInUp} className="text-base md:text-lg mb-8 text-zinc-200 drop-shadow-lg max-w-xl">
              Passionné par le développement logiciel et les nouvelles technologies, je me forme continuellement pour maîtriser les dernières innovations du secteur.
            </motion.p>

            <motion.div variants={fadeInUp} className="flex flex-wrap gap-4">
              <button className="flex items-center gap-2 bg-white text-black px-6 md:px-10 py-2.5 md:py-3 rounded hover:bg-white/80 transition font-semibold text-lg md:text-xl">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
                Découvrir
              </button>
              <button className="flex items-center gap-2 bg-zinc-500/50 text-white px-6 md:px-10 py-2.5 md:py-3 rounded hover:bg-zinc-500/70 transition font-semibold text-lg md:text-xl backdrop-blur-sm">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Plus d'infos
              </button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Content Rows */}
      <div className="px-4 md:px-12 pb-20 -mt-20 relative z-30 space-y-16">

        {/* Row 1: Compétences */}
        <motion.section
          id="skills"
          className="space-y-4"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
        >
          <motion.h2 variants={fadeInUp} className="text-xl md:text-2xl font-semibold text-zinc-100">Mes Compétences</motion.h2>

          <div className="relative flex overflow-x-hidden w-full group py-8">
            <div className="absolute inset-y-0 left-0 w-12 md:w-24 bg-gradient-to-r from-[#141414] to-transparent z-10 pointer-events-none" />
            <div className="absolute inset-y-0 right-0 w-12 md:w-24 bg-gradient-to-l from-[#141414] to-transparent z-10 pointer-events-none" />

            <div className="flex whitespace-nowrap w-fit animate-marquee">
              {[...skills, ...skills, ...skills, ...skills].map((skill, index) => (
                <div key={index} className="flex flex-col items-center justify-center min-w-[120px] md:min-w-[160px] gap-4">
                  <skill.icon className={`w-12 h-12 md:w-16 md:h-16 ${skill.color}`} />
                  <span className="text-zinc-300 font-medium text-sm md:text-base">{skill.name}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.section>

        {/* Row 2: Formation */}
        <motion.section
          id="formation"
          className="space-y-4"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
        >
          <motion.h2 variants={fadeInUp} className="text-xl md:text-2xl font-semibold text-zinc-100">Ma Formation</motion.h2>
          <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide snap-x">
            {formations.map((formation) => (
              <motion.div
                key={formation.id}
                variants={fadeInUp}
                className="w-[280px] md:w-[320px] shrink-0 snap-start group cursor-pointer"
                onClick={() => setSelectedFormation(formation)}
              >
                {/* Thumbnail Section */}
                <div className="relative aspect-video w-full rounded-md overflow-hidden bg-zinc-800 mb-3">
                  <img src={formation.image} alt={formation.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />

                  {/* Play overlay */}
                  <div className="absolute inset-0 bg-transparent group-hover:bg-black/20 transition-colors flex items-center justify-center">
                    <div className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-black/60 flex items-center justify-center backdrop-blur-sm group-hover:scale-110 transition-transform duration-300">
                      <svg className="w-6 h-6 md:w-8 md:h-8 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </div>
                  </div>

                  {/* Duration badge */}
                  <div className="absolute bottom-2 right-2 bg-black/80 px-2 py-0.5 rounded text-xs font-bold text-white z-10">
                    {formation.years}
                  </div>
                </div>

                {/* Text Section */}
                <div className="px-1">
                  <p className="text-zinc-400 text-xs font-semibold mb-1 uppercase tracking-wider">{formation.location}</p>
                  <h3 className="text-base md:text-lg font-bold text-white mb-1 line-clamp-2">{formation.title}</h3>
                  <p className="text-zinc-500 text-sm line-clamp-1">
                    {formation.tags.slice(0, 3).join(" | ")}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Row 3: Projets */}
        <motion.section
          id="projects"
          className="space-y-4"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
        >
          <motion.h2 variants={fadeInUp} className="text-xl md:text-2xl font-semibold text-zinc-100 flex items-center justify-between">
            <span>Mes Projets</span>
            <a href="https://github.com/zbouqalba" target="_blank" rel="noopener noreferrer" className="text-sm text-zinc-400 hover:text-white flex items-center gap-2 transition-colors">
              Voir tout sur GitHub <FaGithub className="w-4 h-4" />
            </a>
          </motion.h2>
          <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide snap-x">
            {projects.map((project) => (
              <motion.div
                key={project.id}
                variants={fadeInUp}
                className="w-[280px] md:w-[320px] shrink-0 snap-start group cursor-pointer"
                onClick={() => setSelectedProject(project)}
              >
                {/* Thumbnail Section */}
                <div className="relative aspect-video w-full rounded-md overflow-hidden bg-zinc-800 mb-3">
                  <img src={project.image} alt={project.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />

                  {/* Play overlay */}
                  <div className="absolute inset-0 bg-transparent group-hover:bg-black/20 transition-colors flex items-center justify-center">
                    <div className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-black/60 flex items-center justify-center backdrop-blur-sm group-hover:scale-110 transition-transform duration-300">
                      <svg className="w-6 h-6 md:w-8 md:h-8 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </div>
                  </div>

                  {/* Text Section */}
                </div>
                <div className="px-1">
                  <p className="text-zinc-400 text-xs font-semibold mb-1 uppercase tracking-wider">{project.role}</p>
                  <h3 className="text-base md:text-lg font-bold text-white mb-1 line-clamp-2">{project.title}</h3>
                  <p className="text-zinc-500 text-sm line-clamp-1">
                    {project.tags.slice(0, 3).join(" | ")}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

      </div>

      {/* Netflix Detail Modal */}
      <AnimatePresence>
        {selectedFormation && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedFormation(null)}
              className="fixed inset-0 bg-black/80 z-[100] backdrop-blur-sm cursor-pointer"
            />

            {/* Modal Content */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 50 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 50 }}
              transition={{ type: "spring", bounce: 0, duration: 0.4 }}
              className="fixed inset-0 w-full h-full bg-[#141414] z-[101] overflow-y-auto flex flex-col"
            >
              {/* Fake Netflix Hero Banner Header */}
              <div className="relative h-[50vh] md:h-[60vh] bg-zinc-800 w-full shrink-0">
                <img src={selectedFormation.image} alt={selectedFormation.title} className="absolute inset-0 w-full h-full object-cover" />

                {/* Close Button */}
                <button
                  onClick={() => setSelectedFormation(null)}
                  className="absolute top-4 right-4 z-10 w-10 h-10 bg-black/50 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-black/80 transition"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>

                {/* Dark Gradients */}
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-zinc-900/40 to-black/30 z-0" />

                {/* Title mapped on the image */}
                <div className="absolute bottom-6 left-6 md:left-10 z-10">
                  <h2 className="text-3xl md:text-5xl font-bold text-white mb-2">{selectedFormation.title}</h2>
                  <p className="text-green-500 font-bold text-lg">{selectedFormation.years}</p>
                </div>
              </div>

              {/* Modal Body */}
              <div className="p-6 md:p-10 overflow-y-auto">
                <div className="flex flex-col md:flex-row gap-8">
                  <div className="md:w-2/3 space-y-4">
                    <p className="text-zinc-300 text-lg leading-relaxed">
                      {selectedFormation.longDesc}
                    </p>
                  </div>

                  <div className="md:w-1/3 space-y-4">
                    <div>
                      <span className="text-zinc-500 block mb-1">Établissement :</span>
                      <span className="text-zinc-200">{selectedFormation.location}</span>
                    </div>
                    <div>
                      <span className="text-zinc-500 block mb-2">Thèmes abordés :</span>
                      <div className="flex flex-wrap gap-2">
                        {selectedFormation.tags.map((tag, i) => (
                          <span key={i} className="px-2 py-1 bg-zinc-800 text-zinc-300 text-xs rounded border border-zinc-700">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Netflix Detail Modal for Projects */}
      <AnimatePresence>
        {selectedProject && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="fixed inset-0 bg-black/80 z-[100] backdrop-blur-sm cursor-pointer"
            />

            {/* Modal Content */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 50 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 50 }}
              transition={{ type: "spring", bounce: 0, duration: 0.4 }}
              className="fixed inset-0 w-full h-full bg-[#141414] z-[101] overflow-y-auto flex flex-col"
            >
              {/* Fake Netflix Hero Banner Header */}
              <div className="relative h-[50vh] md:h-[60vh] bg-black w-full shrink-0">
                <img src={selectedProject.heroImage || selectedProject.image} alt={selectedProject.title} className="absolute inset-0 w-full h-full object-contain object-center" />

                {/* Close Button */}
                <button
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-4 right-4 z-10 w-10 h-10 bg-black/50 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-black/80 transition"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>

                {/* Dark Gradients */}
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-zinc-900/40 to-black/30 z-0" />

                {/* Title mapped on the image */}
                <div className="absolute bottom-6 left-6 md:left-10 z-10">
                  <h2 className="text-3xl md:text-5xl font-bold text-white mb-2">{selectedProject.title}</h2>
                  <div className="flex items-center gap-4">
                    <a
                      href={selectedProject.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 bg-white text-black px-4 py-1.5 rounded hover:bg-white/80 transition font-semibold text-sm"
                    >
                      <FaGithub className="w-4 h-4" />
                      Code Source
                    </a>
                  </div>
                </div>
              </div>

              {/* Modal Body */}
              <div className="p-6 md:p-10 overflow-y-auto">
                <div className="flex flex-col md:flex-row gap-8 max-w-5xl mx-auto w-full">
                  <div className="md:w-2/3 space-y-4">
                    <p className="text-zinc-300 text-lg leading-relaxed whitespace-pre-wrap">
                      {selectedProject.longDesc}
                    </p>
                  </div>

                  <div className="md:w-1/3 space-y-4">
                    <div>
                      <span className="text-zinc-500 block mb-1">Rôle :</span>
                      <span className="text-zinc-200">{selectedProject.role}</span>
                    </div>
                    <div>
                      <span className="text-zinc-500 block mb-2">Technologies :</span>
                      <div className="flex flex-wrap gap-2">
                        {selectedProject.tags.map((tag, i) => (
                          <span key={i} className="px-2 py-1 bg-zinc-800 text-zinc-300 text-xs rounded border border-zinc-700">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
