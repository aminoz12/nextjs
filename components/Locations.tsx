import { MapPin, Users, ArrowRight } from 'lucide-react'

const Locations = () => {
  const locations = [
    {
      city: 'Paris & Île-de-France',
      members: '+4 000 membres',
      description: 'La capitale du libertinage avec ses clubs mythiques comme Les Chandelles ou L\'Overside.',
      link: 'Le libertinage à Paris'
    },
    {
      city: 'Marseille & Lyon',
      members: '+3 000 libertins',
      description: 'Deux scènes très actives avec des clubs réputés et une communauté accueillante.',
      link: 'Marseille libertin'
    },
    {
      city: 'Cap d\'Agde',
      members: 'La capitale mondiale du libertinage',
      description: 'Plus de 40 clubs, plages et le célèbre village naturiste.',
      link: 'Tout sur le Cap d\'Agde'
    },
    {
      city: 'Toulouse & Bordeaux',
      members: 'Deux métropoles du sud-ouest très dynamiques',
      description: 'Avec une scène libertine en pleine expansion.',
      link: 'Libertinage à Toulouse'
    },
    {
      city: 'Nice & Côte d\'Azur',
      members: '+2 000 membres',
      description: 'Profitez de clubs select, de plages privées et de soirées sur des yachts.',
      link: 'La Côte d\'Azur libertine'
    },
    {
      city: 'Et partout ailleurs',
      members: 'Nantes, Suisse, Belgique, Canada…',
      description: 'Et des milliers de libertins près de chez vous.',
      link: 'Voir tous les lieux'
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
            Où nous trouver ?
          </h2>
          <p className="text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
            Découvrez notre présence dans toute la France et à l'étranger
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {locations.map((location, index) => (
            <div key={index} className="bg-gray-800/40 backdrop-blur-sm rounded-2xl p-8 border border-gray-700/50 hover:bg-gray-800/60 transition-all duration-500 hover:shadow-xl group">
              <div className="mb-6">
                <h3 className="text-2xl font-bold text-white mb-2">{location.city}</h3>
                <p className="text-blue-400 font-semibold text-lg">{location.members}</p>
              </div>
              
              <p className="text-gray-300 leading-relaxed mb-6">{location.description}</p>
              
              <button className="group inline-flex items-center space-x-3 text-blue-400 hover:text-blue-300 font-medium text-sm transition-all duration-300">
                <span>{location.link}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
              </button>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="bg-gray-800/40 backdrop-blur-sm rounded-2xl p-10 max-w-3xl mx-auto border border-gray-700/50 shadow-xl">
            <h3 className="text-2xl font-bold text-white mb-6">
              Pas encore de présence dans votre région ?
            </h3>
            <p className="text-gray-300 mb-8 leading-relaxed max-w-2xl mx-auto">
              Rejoignez-nous et aidez-nous à développer notre communauté dans votre ville
            </p>
            <button className="btn-primary text-lg px-8 py-4 group">
              <span className="flex items-center space-x-3">
                <span>Rejoindre la communauté</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Locations
