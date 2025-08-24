import { Star, Quote, ArrowRight } from 'lucide-react'

const Testimonials = () => {
  const testimonials = [
    {
      name: 'Marie & Pierre',
      location: 'Paris',
      rating: 5,
      text: 'Grâce à cette plateforme, nous avons rencontré des couples merveilleux. La discrétion et la sécurité sont parfaites.',
      practice: 'Échangisme'
    },
    {
      name: 'Sophie',
      location: 'Lyon',
      rating: 5,
      text: 'Enfin une plateforme sérieuse ! Les profils sont vérifiés et j\'ai fait de vraies rencontres authentiques.',
      practice: 'Candaulisme'
    },
    {
      name: 'Thomas & Julie',
      location: 'Marseille',
      rating: 5,
      text: 'Notre première expérience libertine s\'est parfaitement déroulée. L\'équipe est professionnelle et bienveillante.',
      practice: 'Mélangisme'
    },
    {
      name: 'Alexandre',
      location: 'Toulouse',
      rating: 5,
      text: 'Excellente plateforme pour les rencontres BDSM. La modération est efficace et la communauté est de qualité.',
      practice: 'BDSM'
    }
  ]

  return (
    <section className="section-padding bg-gradient-to-br from-gray-800 via-gray-900 to-gray-800 relative overflow-hidden">
      {/* Subtle background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-20 w-64 h-64 bg-dark-red/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-80 h-80 bg-dark-purple/5 rounded-full blur-3xl"></div>
      </div>

      <div className="container-custom relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6">
            Ce que disent nos membres
          </h2>
          <p className="text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
            Découvrez les témoignages authentiques de notre communauté
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-gray-800/40 backdrop-blur-sm rounded-2xl p-8 border border-gray-700/50 hover:bg-gray-800/60 transition-all duration-500 hover:shadow-xl">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-2">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <div className="text-sm text-gray-400 bg-gray-800/50 px-3 py-1 rounded-full">
                  {testimonial.practice}
                </div>
              </div>
              
              <blockquote className="text-gray-300 leading-relaxed mb-6 text-lg">
                "{testimonial.text}"
              </blockquote>
              
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold text-white">{testimonial.name}</p>
                  <p className="text-sm text-gray-400">{testimonial.location}</p>
                </div>
                <Quote className="w-8 h-8 text-gray-600" />
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center">
          <div className="bg-gray-800/40 backdrop-blur-sm rounded-2xl p-10 max-w-3xl mx-auto border border-gray-700/50 shadow-xl">
            <h3 className="text-2xl font-bold text-white mb-6">
              Rejoignez notre communauté satisfaite
            </h3>
            <p className="text-gray-300 mb-8 leading-relaxed max-w-2xl mx-auto">
              Découvrez pourquoi nos membres nous recommandent et faites partie de notre communauté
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

export default Testimonials
