export type Project = {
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

export const projects: Project[] = [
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

export function getProjectById(id: string): Project | undefined {
  return projects.find(p => p.id === id);
}
