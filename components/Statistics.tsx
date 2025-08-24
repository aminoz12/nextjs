import { TrendingUp, Users, Shield, Star, ArrowRight } from 'lucide-react'

const Statistics = () => {
  const stats = [
    {
      number: '15,000+',
      label: 'Membres Actifs',
      description: 'Une communauté grandissante de libertins authentiques',
      color: 'from-blue-600 to-cyan-600'
    },
    {
      number: '98%',
      label: 'Satisfaction Client',
      description: 'Notre engagement pour votre expérience',
      color: 'from-green-600 to-emerald-600'
    },
    {
      number: '24/7',
      label: 'Modération',
      description: 'Sécurité et discrétion garanties',
      color: 'from-purple-600 to-indigo-600'
    },
    {
      number: '5,000+',
      label: 'Rencontres Réussies',
      description: 'Des histoires qui se concrétisent',
      color: 'from-pink-600 to-rose-600'
    }
  ]

  return (
    <section className="section-padding bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 relative overflow-hidden">
      {/* Subtle background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-20 w-64 h-64 bg-dark-red/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-80 h-80 bg-dark-purple/5 rounded-full blur-3xl"></div>
      </div>

      <div className="container-custom relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6">
            Pourquoi nous choisir ?
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Des chiffres qui parlent d'eux-mêmes et une communauté qui grandit chaque jour
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="group text-center bg-gray-800/40 backdrop-blur-sm rounded-2xl p-8 hover:bg-gray-800/60 transition-all duration-500 hover:shadow-xl border border-gray-700/50"
            >
              <div className="mb-6 flex justify-center">
                <div className={`w-16 h-16 bg-gradient-to-r ${stat.color} rounded-xl flex items-center justify-center shadow-lg`}>
                  <div className="w-8 h-8 bg-white/20 rounded-lg"></div>
                </div>
              </div>
              <div className="mb-4">
                <span className="text-5xl md:text-6xl font-black text-gradient group-hover:scale-110 transition-transform duration-500 block">
                  {stat.number}
                </span>
              </div>
              <h3 className="text-xl font-bold text-white mb-4 leading-tight">
                {stat.label}
              </h3>
              <p className="text-gray-300 leading-relaxed text-sm">
                {stat.description}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center">
          <div className="bg-gray-800/40 backdrop-blur-sm rounded-2xl p-10 max-w-3xl mx-auto border border-gray-700/50 shadow-xl">
            <h3 className="text-2xl font-bold text-white mb-6">
              Rejoignez notre communauté
            </h3>
            <p className="text-gray-300 mb-8 leading-relaxed max-w-2xl mx-auto">
              Découvrez pourquoi des milliers de libertins nous font confiance pour leurs rencontres
            </p>
            <button className="btn-primary text-lg px-8 py-4 group">
              <span className="flex items-center space-x-3">
                <span>Commencer maintenant</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Statistics
