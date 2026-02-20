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

export default function Projets() {
  return (
    <div className="min-h-screen">
      <div className="container mx-auto px-4 py-12 md:py-16">
        <h1 className="text-5xl md:text-6xl font-bold text-white mb-4 text-center drop-shadow-lg">
          Mes Projets
        </h1>
        <p className="text-center text-gray-200 mb-12 text-lg max-w-2xl mx-auto drop-shadow">
          Découvrez les projets académiques et réalisations qui m'ont permis de développer mes compétences
        </p>

        {projectData.map((section, sectionIdx) => (
          <div key={sectionIdx} className="mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-8 text-center drop-shadow-lg relative">
              <span className="inline-block">
                {section.title}
                <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-20 h-1 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full"></div>
              </span>
            </h2>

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
                    <h3 className="text-xl md:text-2xl font-bold text-white mb-2 transition-all duration-300 group-hover:brightness-125">
                      {project.title}
                    </h3>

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
    </div>
  );
}