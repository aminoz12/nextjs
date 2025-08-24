import { ArrowRight, Users, Eye, Heart, UserPlus, TrendingUp, Shield, CheckCircle, Star } from 'lucide-react'

const Practices = () => {
  const practices = [
    {
      title: 'Échangisme',
      percentage: '60%',
      description: 'de nos couples le pratiquent activement',
      fullDescription: 'Du soft-swap au full-swap, trouvez des partenaires de confiance pour explorer la rencontre libertine de couple en toute sécurité.',
      color: 'from-blue-600 to-cyan-600',
      features: ['Profils vérifiés', 'Couples expérimentés', 'Sécurité garantie'],
      stats: ['2,500+ couples actifs', '95% satisfaction', 'Modération 24/7']
    },
    {
      title: 'Candaulisme',
      percentage: '42%',
      description: 'de membres adeptes ou curieux',
      fullDescription: 'Le plaisir de voir et partager sa/son partenaire. Filtrez les profils par intérêt candauliste pour des rencontres ciblées.',
      color: 'from-purple-600 to-indigo-600',
      features: ['Discrétion absolue', 'Profils ciblés', 'Rencontres privées'],
      stats: ['1,800+ membres', '88% discrétion', 'Filtres avancés']
    },
    {
      title: 'Mélangisme',
      percentage: '72%',
      description: 'pratiquent régulièrement',
      fullDescription: 'Caresses, massages et plaisirs partagés sans pénétration. Idéal pour les couples qui souhaitent débuter en douceur.',
      color: 'from-pink-600 to-rose-600',
      features: ['Débutants bienvenus', 'Progression douce', 'Ambiance détendue'],
      stats: ['3,200+ pratiquants', '92% progression', 'Communauté bienveillante']
    },
    {
      title: 'Triolisme (Plans à 3)',
      percentage: '86%',
      description: 'ont déjà expérimenté via le site',
      fullDescription: 'Plans à 3 HHF, FHF ou HHH. Notre algorithme trouve le troisième partenaire idéal selon vos critères.',
      color: 'from-violet-600 to-purple-600',
      features: ['Matching IA', 'Compatibilité garantie', 'Expériences uniques'],
      stats: ['4,300+ expériences', '97% compatibilité', 'Algorithme IA']
    }
  ]

  return (
    <section className="section-padding bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 relative overflow-hidden">
      {/* Subtle background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-20 w-96 h-96 bg-dark-red/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-[500px] h-[500px] bg-dark-purple/5 rounded-full blur-3xl"></div>
      </div>

      <div className="container-custom relative z-10">
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-6xl font-black text-white mb-8">
            Pratiques Libertines
          </h2>
          
          <div className="bg-gray-800/40 backdrop-blur-sm rounded-2xl p-8 max-w-5xl mx-auto border border-gray-700/50 shadow-xl">
            <h3 className="text-xl font-semibold text-gray-200 mb-6">Statistiques de la communauté</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="bg-gray-800/60 rounded-xl p-4 border border-gray-700/50">
                <div className="text-2xl font-bold text-white mb-1">86%</div>
                <div className="text-xs text-gray-400 uppercase tracking-wide">Triolisme</div>
              </div>
              <div className="bg-gray-800/60 rounded-xl p-4 border border-gray-700/50">
                <div className="text-2xl font-bold text-white mb-1">72%</div>
                <div className="text-xs text-gray-400 uppercase tracking-wide">Mélangisme</div>
              </div>
              <div className="bg-gray-800/60 rounded-xl p-4 border border-gray-700/50">
                <div className="text-2xl font-bold text-white mb-1">60%</div>
                <div className="text-xs text-gray-400 uppercase tracking-wide">Échangisme</div>
              </div>
              <div className="bg-gray-800/60 rounded-xl p-4 border border-gray-700/50">
                <div className="text-2xl font-bold text-white mb-1">42%</div>
                <div className="text-xs text-gray-400 uppercase tracking-wide">Candaulisme</div>
              </div>
            </div>
          </div>
        </div>

        {/* Two main images about libertinage */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          <div className="bg-gray-800/40 backdrop-blur-sm rounded-2xl p-8 border border-gray-700/50">
            <div className="w-full h-64 bg-gradient-to-br from-dark-red/20 to-dark-purple/20 rounded-xl mb-6 flex items-center justify-center overflow-hidden">
              <img 
                src="/rencontre.png"
                alt="Rencontres Authentiques - Ambiance sophistiquée et discrète"
                className="w-full h-full object-cover rounded-xl"
              />
            </div>
            <h3 className="text-2xl font-bold text-white mb-4">Rencontres Authentiques</h3>
            <p className="text-gray-300 leading-relaxed">
              Découvrez une communauté de couples et d'individus partageant les mêmes valeurs de respect, 
              discrétion et authenticité dans leurs rencontres libertines.
            </p>
          </div>

                     <div className="bg-gray-800/40 backdrop-blur-sm rounded-2xl p-8 border border-gray-700/50">
             <div className="w-full h-64 bg-gradient-to-br from-dark-purple/20 to-blue-600/20 rounded-xl mb-6 flex items-center justify-center overflow-hidden">
               <img 
                 src="/soire.jpg"
                 alt="Soirées Exclusives - Événements exclusifs et sécurisés"
                 className="w-full h-full object-cover rounded-xl"
               />
             </div>
            <h3 className="text-2xl font-bold text-white mb-4">Soirées Exclusives</h3>
            <p className="text-gray-300 leading-relaxed">
              Participez à des événements privés dans des lieux sélectionnés, 
              où la discrétion et la sécurité sont garanties pour tous les participants.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {practices.map((practice, index) => (
            <div key={index} className="bg-gray-800/40 backdrop-blur-sm rounded-2xl p-8 border border-gray-700/50 hover:bg-gray-800/60 transition-all duration-500 hover:shadow-xl group">
              {/* Header with title and percentage */}
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h3 className="text-2xl font-bold text-white mb-1">{practice.title}</h3>
                  <p className="text-sm text-gray-400">{practice.description}</p>
                </div>
                <div className="text-right">
                  <div className="text-3xl font-black text-gradient">
                    {practice.percentage}
                  </div>
                </div>
              </div>
              
              {/* Description */}
              <p className="text-gray-300 leading-relaxed mb-6">{practice.fullDescription}</p>
              
              {/* Features list */}
              <div className="mb-6">
                <h4 className="text-sm font-semibold text-gray-400 uppercase tracking-wide mb-3">Caractéristiques</h4>
                <div className="grid grid-cols-1 gap-2">
                  {practice.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full"></div>
                      <span className="text-sm text-gray-300">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Statistics */}
              <div className="mb-6">
                <h4 className="text-sm font-semibold text-gray-400 uppercase tracking-wide mb-3">Chiffres clés</h4>
                <div className="grid grid-cols-1 gap-2">
                  {practice.stats.map((stat, statIndex) => (
                    <div key={statIndex} className="flex items-center space-x-3">
                      <div className="w-1.5 h-1.5 bg-blue-400 rounded-full"></div>
                      <span className="text-xs text-gray-400">{stat}</span>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* CTA Button */}
              <button className="group inline-flex items-center space-x-3 text-blue-400 hover:text-blue-300 font-medium text-sm transition-all duration-300">
                <span>En savoir plus sur {practice.title.toLowerCase()}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
              </button>

              {/* Subtle gradient line */}
              <div className={`mt-6 w-16 h-0.5 bg-gradient-to-r ${practice.color} rounded-full`}></div>
            </div>
          ))}
        </div>

        {/* Professional Bottom CTA */}
        <div className="text-center mt-16">
          <div className="bg-gray-800/40 backdrop-blur-sm rounded-2xl p-10 max-w-3xl mx-auto border border-gray-700/50 shadow-xl">
            <h3 className="text-2xl font-bold text-white mb-6">
              Prêt à rejoindre notre communauté ?
            </h3>
            <p className="text-gray-300 mb-8 leading-relaxed max-w-2xl mx-auto">
              Rejoignez des milliers de membres qui ont déjà trouvé leur bonheur sur notre plateforme sécurisée et discrète.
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

export default Practices
