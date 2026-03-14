export type Formation = {
  id: string;
  title: string;
  years: string;
  location: string;
  shortDesc: string;
  longDesc: string;
  tags: string[];
  image: string;
};

export const formations: Formation[] = [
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

export function getFormationById(id: string): Formation | undefined {
  return formations.find(f => f.id === id);
}
