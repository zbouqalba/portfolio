export default function Projets() {
  return (
    <div className="min-h-screen">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold text-white mb-8 text-center drop-shadow-lg">
          Mes Projets
        </h1>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <div className="bg-white/95 backdrop-blur-sm rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              Projet 1
            </h2>
            <p className="text-gray-600">
              Description du projet 1
            </p>
          </div>
          <div className="bg-white/95 backdrop-blur-sm rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              Projet 2
            </h2>
            <p className="text-gray-600">
              Description du projet 2
            </p>
          </div>
          <div className="bg-white/95 backdrop-blur-sm rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              Projet 3
            </h2>
            <p className="text-gray-600">
              Description du projet 3
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}