"use client";
import Image from "next/image";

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
          <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition duration-300 shadow-lg">
            Découvrir mes projets
          </button>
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
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-white drop-shadow-lg">
            Mes Compétences
          </h2>
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {/* Compétence 1 */}
              <div className="bg-white/85 p-6 rounded-lg shadow-sm hover:shadow-md transition duration-300 backdrop-blur-sm">
                <h3 className="text-xl font-semibold mb-3 text-gray-800">Développement Web</h3>
                <p className="text-gray-600">
                  [Ajoutez ici vos compétences en développement web - HTML, CSS, JavaScript, React, etc.]
                </p>
              </div>
              
              {/* Compétence 2 */}
              <div className="bg-white/85 p-6 rounded-lg shadow-sm hover:shadow-md transition duration-300 backdrop-blur-sm">
                <h3 className="text-xl font-semibold mb-3 text-gray-800">Programmation</h3>
                <p className="text-gray-600">
                  [Ajoutez ici vos langages de programmation - Java, Python, C++, etc.]
                </p>
              </div>
              
              {/* Compétence 3 */}
              <div className="bg-white/85 p-6 rounded-lg shadow-sm hover:shadow-md transition duration-300 backdrop-blur-sm">
                <h3 className="text-xl font-semibold mb-3 text-gray-800">Bases de Données</h3>
                <p className="text-gray-600">
                  [Ajoutez ici vos compétences en bases de données - SQL, MongoDB, etc.]
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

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
      <section className="py-16">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-8 text-white drop-shadow-lg">
            Me Contacter
          </h2>
          <p className="text-xl mb-8 text-white drop-shadow-md">
            Intéressé par mon profil ? N'hésitez pas à me contacter !
          </p>
          <div className="flex flex-col md:flex-row justify-center gap-4">
            <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition duration-300">
              Envoyer un email
            </button>
            <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition duration-300">
              LinkedIn
            </button>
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
