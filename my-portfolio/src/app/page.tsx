"use client";
import Image from "next/image";

interface Project {
  title: string;
  language: string;
  description?: string;
  color: string;
  badge: string;
}

interface ProjectSection {
  title: string;
  projects: Project[];
}

const skillsData = [
  {
    category: "Web",
    skills: ["HTML", "CSS", "PHP", "React", "Node.js"],
    color: "from-blue-400 to-blue-600",
    icon: "🌐"
  },
  {
    category: "Programmation Orientée Objet",
    skills: ["Java", "C#"],
    color: "from-purple-400 to-purple-600",
    icon: "⚙️"
  },
  {
    category: "Système",
    skills: ["Linux", "Assembleur", "Processus", "Shell"],
    color: "from-red-400 to-red-600",
    icon: "🖥️"
  },
  {
    category: "Base de Données",
    skills: ["SQL"],
    color: "from-green-400 to-green-600",
    icon: "💾"
  },
  {
    category: "Conteneurisation",
    skills: ["Docker"],
    color: "from-cyan-400 to-cyan-600",
    icon: "📦"
  },
  {
    category: "Pipelines & DevOps",
    skills: ["CI/CD"],
    color: "from-orange-400 to-orange-600",
    icon: "🔄"
  }
];

const projectData: ProjectSection[] = [
  {
    title: "Projets Académiques",
    projects: [
      {
        title: "Labyrinthe",
        language: "Java",
        color: "from-orange-400 to-orange-600",
        badge: "bg-orange-100 text-orange-800",
      },
      {
        title: "Snake",
        language: "Assembleur",
        color: "from-red-400 to-red-600",
        badge: "bg-red-100 text-red-800",
      },
      {
        title: "Application",
        language: "C#",
        description: ".NET",
        color: "from-purple-400 to-purple-600",
        badge: "bg-purple-100 text-purple-800",
      },
      {
        title: "Simulation Réseau",
        language: "C",
        color: "from-blue-400 to-blue-600",
        badge: "bg-blue-100 text-blue-800",
      },
      {
        title: "Base de Données",
        language: "SQL",
        description: "Exploitation d'une base de données",
        color: "from-green-400 to-green-600",
        badge: "bg-green-100 text-green-800",
      },
    ],
  },
  {
    title: "Projets Académiques Majeurs",
    projects: [
      {
        title: "T3 : Développement d'un Jeu Vidéo",
        language: "Godot C#",
        color: "from-cyan-400 to-cyan-600",
        badge: "bg-cyan-100 text-cyan-800",
      },
      {
        title: "Ody'Stras",
        language: "Multiplateforme",
        description:
          "Application lourde et mobile développée pour l'Eurométropole de Strasbourg",
        color: "from-indigo-400 to-indigo-600",
        badge: "bg-indigo-100 text-indigo-800",
      },
    ],
  },
];

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Section Hero */}
      <section className="relative min-h-screen flex items-center justify-center text-white">
        {/* Contenu principal */}
        <div className="relative z-10 container mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-4 drop-shadow-lg">
            Bonjour, je suis Ziyad BOUQALBA
          </h1>
          <p className="text-xl md:text-2xl mb-8 drop-shadow-lg">
            Étudiant en informatique passionné par le développement
          </p>
        </div>
      </section>

      {/* Section À propos de moi */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-white drop-shadow-lg">
            À propos de moi
          </h2>
          <div className="max-w-4xl mx-auto">
            <div className="bg-white/85 rounded-lg p-8 shadow-sm backdrop-blur-sm">
              <div className="flex flex-col md:flex-row items-center gap-8">
                <div className="w-32 h-32 bg-gray-300 rounded-full flex items-center justify-center">
                  {/* Placeholder pour photo de profil */}
                  <span className="text-gray-600 text-sm">Photo</span>
                </div>
                <div className="flex-1 text-center md:text-left">
                  <h3 className="text-2xl font-semibold mb-4 text-gray-800">
                    Étudiant en BUT3 Informatique
                  </h3>
                  <p className="text-gray-600 text-lg mb-4">
                    Je suis actuellement étudiant en troisième année de BUT Informatique à l'IUT Robert Schuman.
                    Passionné par le développement logiciel et les nouvelles technologies, je me forme
                    continuellement pour maîtriser les dernières innovations du secteur.
                  </p>
                  <p className="text-gray-600 text-lg">
                    Mon parcours à l'IUT Robert Schuman m'a permis d'acquérir des compétences solides
                    en programmation, développement web, bases de données et gestion de projet.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section Compétences */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-white drop-shadow-lg">
            Mes Compétences
          </h2>
          <p className="text-center text-gray-200 mb-12 text-lg max-w-2xl mx-auto drop-shadow">
            Les technologies et compétences que j'ai développées au cours de ma formation
          </p>
          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skillsData.map((skillGroup, idx) => (
              <div
                key={idx}
                className="group relative bg-gradient-to-br from-gray-900 to-black border border-gray-700 rounded-xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 h-full"
              >
                {/* Gradient line */}
                <div
                  className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${skillGroup.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
                ></div>

                <div className="relative p-6 h-full flex flex-col">
                  {/* Icon and Title */}
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-4xl">{skillGroup.icon}</span>
                    <h3 className="text-xl font-bold text-white group-hover:brightness-125 transition-all duration-300">
                      {skillGroup.category}
                    </h3>
                  </div>

                  {/* Skills tags */}
                  <div className="flex flex-wrap gap-2 mt-auto">
                    {skillGroup.skills.map((skill, skillIdx) => (
                      <span
                        key={skillIdx}
                        className={`px-3 py-1 rounded-full text-xs font-semibold text-white bg-gradient-to-r ${skillGroup.color} opacity-80 hover:opacity-100 transition-opacity duration-300 backdrop-blur-sm`}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>

                  {/* Bottom accent */}
                  <div className="flex items-center gap-2 mt-4 pt-4 border-t border-gray-700/50">
                    <div
                      className={`w-2 h-2 rounded-full bg-gradient-to-r ${skillGroup.color}`}
                    ></div>
                    <span className="text-xs text-gray-500">Maîtrisé</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section Projets */}
      <section id="projects" className="py-16">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-white drop-shadow-lg">
            Mes Projets
          </h2>
          <p className="text-center text-gray-200 mb-12 text-lg max-w-2xl mx-auto drop-shadow">
            Découvrez les projets académiques et réalisations qui m'ont permis de développer mes compétences
          </p>

          {projectData.map((section, sectionIdx) => (
            <div key={sectionIdx} className="mb-16">
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-8 text-center drop-shadow-lg relative">
                <span className="inline-block">
                  {section.title}
                  <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-20 h-1 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full"></div>
                </span>
              </h3>

              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 auto-rows-max">
                {section.projects.map((project, idx) => (
                  <div
                    key={idx}
                    className="group relative bg-gradient-to-br from-gray-900 to-black border border-gray-700 rounded-xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 h-full"
                  >
                    {/* Gradient overlay background */}
                    <div
                      className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${project.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
                    ></div>

                    <div className="relative p-6 h-full flex flex-col">
                      {/* Language Badge */}
                      <div className="flex items-start justify-between mb-4">
                        <span
                          className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${project.badge} backdrop-blur-sm border border-opacity-20`}
                        >
                          {project.language}
                        </span>
                        <div
                          className={`w-8 h-8 rounded-lg bg-gradient-to-br ${project.color} opacity-20 group-hover:opacity-40 transition-opacity duration-300`}
                        ></div>
                      </div>

                      {/* Title */}
                      <h4 className="text-xl md:text-2xl font-bold text-white mb-2 transition-all duration-300 group-hover:brightness-125">
                        {project.title}
                      </h4>

                      {/* Description */}
                      {project.description && (
                        <p className="text-gray-400 text-sm mb-4 flex-grow">
                          {project.description}
                        </p>
                      )}

                      {/* Icon accent */}
                      <div className="flex items-center gap-2 mt-auto pt-4 border-t border-gray-700/50">
                        <div
                          className={`w-2 h-2 rounded-full bg-gradient-to-r ${project.color}`}
                        ></div>
                        <span className="text-xs text-gray-500">Projet</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Section Formation */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-white drop-shadow-lg">
            Formation
          </h2>
          <div className="max-w-4xl mx-auto">
            <div className="bg-white/85 rounded-lg p-8 shadow-sm backdrop-blur-sm">
              <div className="border-l-4 border-blue-600 pl-6">
                <h3 className="text-2xl font-semibold mb-2 text-gray-800">
                  BUT Informatique - IUT Robert Schuman
                </h3>
                <p className="text-blue-600 font-medium mb-3">2022 - 2025 (en cours)</p>
                <p className="text-gray-600">
                  Formation en Bachelor Universitaire de Technologie spécialisé en informatique.
                  Acquisition de compétences en développement logiciel, bases de données,
                  réseaux, et gestion de projet.
                </p>
                <div className="mt-4">
                  <p className="text-gray-600">
                    [Ajoutez ici d'autres détails sur votre formation, matières principales, projets académiques, etc.]
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section Contact */}
      <section id="contact" className="py-16">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-8 text-white drop-shadow-lg">
            Me Contacter
          </h2>
          <p className="text-xl mb-8 text-white drop-shadow-md">
            Intéressé par mon profil ? N'hésitez pas à me contacter !
          </p>
          <div className="flex flex-col md:flex-row justify-center gap-4">
            <a
              href="mailto:ziyadbouqalba@gmail.com"
              className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition duration-300 inline-block"
            >
              Envoyer un email
            </a>
            <a
              href="https://www.linkedin.com/in/ziyad-bouqalba-2815b4347/"
              target="_blank"
              rel="noopener noreferrer"
              className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition duration-300 inline-block"
            >
              LinkedIn
            </a>
          </div>
          <div className="mt-8">
            <p className="text-white/80 drop-shadow-md">
              [Ajoutez ici vos informations de contact - email, téléphone, réseaux sociaux]
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
