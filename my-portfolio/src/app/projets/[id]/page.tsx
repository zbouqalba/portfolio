import { notFound } from "next/navigation";
import { projects, getProjectById } from "@/data/projects";
import Link from "next/link";
import { Metadata } from "next";
import { FaGithub } from "react-icons/fa";

type Props = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const project = getProjectById(id);
  if (!project) {
    return { title: "Projet non trouvé" };
  }
  return {
    title: `${project.title} - Ziyad BOUQALBA`,
    description: project.shortDesc,
  };
}

export async function generateStaticParams() {
  return projects.map((project) => ({
    id: project.id,
  }));
}

export default async function ProjectPage({ params }: Props) {
  const { id } = await params;
  const project = getProjectById(id);

  if (!project) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-[#141414] text-white">
      {/* Hero Banner */}
      <div className="relative h-[50vh] md:h-[60vh] bg-black w-full shrink-0">
        <img
          src={project.heroImage || project.image}
          alt={project.title}
          className="absolute inset-0 w-full h-full object-contain object-center"
        />

        {/* Close Button / Return to Home */}
        <Link
          href="/#projects"
          className="absolute top-20 right-4 md:top-24 md:right-8 z-50 w-10 h-10 bg-black/50 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-black/80 transition"
          aria-label="Retour à l'accueil"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </Link>

        {/* Dark Gradients */}
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-zinc-900/40 to-black/30 z-0" />

        {/* Title mapped on the image */}
        <div className="absolute bottom-6 left-6 md:left-10 z-10">
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-2">
            {project.title}
          </h1>
          <div className="flex items-center gap-4">
            <a
              href={project.link}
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

      {/* Body */}
      <div className="p-6 md:p-10 overflow-y-auto">
        <div className="flex flex-col md:flex-row gap-8 max-w-5xl mx-auto w-full">
          <div className="md:w-2/3 space-y-4">
            <p className="text-zinc-300 text-lg leading-relaxed whitespace-pre-wrap">
              {project.longDesc}
            </p>
          </div>

          <div className="md:w-1/3 space-y-4">
            <div>
              <span className="text-zinc-500 block mb-1">Rôle :</span>
              <span className="text-zinc-200">{project.role}</span>
            </div>
            <div>
              <span className="text-zinc-500 block mb-2">Technologies :</span>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag, i) => (
                  <span
                    key={i}
                    className="px-2 py-1 bg-zinc-800 text-zinc-300 text-xs rounded border border-zinc-700"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
