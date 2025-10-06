export default function Contact() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="bg-white/95 backdrop-blur-sm rounded-lg shadow-lg p-8 max-w-2xl mx-4">
        <h1 className="text-4xl font-bold text-gray-900 text-center mb-6">Contact</h1>
        <div className="space-y-4 text-center">
          <p className="text-gray-600 text-lg">
            N'hésitez pas à me contacter pour discuter de vos projets !
          </p>
          <div className="space-y-2">
            <p className="text-gray-800">
              <strong>Email:</strong> votre.email@example.com
            </p>
            <p className="text-gray-800">
              <strong>LinkedIn:</strong> linkedin.com/in/votre-profil
            </p>
            <p className="text-gray-800">
              <strong>GitHub:</strong> github.com/zbouqalba
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}