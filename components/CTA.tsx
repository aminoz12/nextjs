import { ArrowRight, Shield, Users, Calendar } from 'lucide-react'

const CTA = () => {
  return (
    <section className="section-padding bg-gradient-to-br from-dark-red via-red-800 to-dark-purple relative overflow-hidden">
      {/* Subtle background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-20 w-64 h-64 bg-white/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-80 h-80 bg-white/5 rounded-full blur-3xl"></div>
      </div>

      <div className="container-custom text-center relative z-10">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-black text-white mb-8">
            Prêt à rejoindre notre communauté ?
          </h2>
          
          <p className="text-xl text-gray-200 mb-12 leading-relaxed">
            Rejoignez des milliers de membres qui ont déjà trouvé leur bonheur sur notre plateforme sécurisée et discrète.
          </p>

          {/* Trust indicators */}
          <div className="flex flex-wrap justify-center items-center gap-8 mb-12">
            <div className="flex items-center space-x-3 text-white">
              <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">
                <Shield className="w-5 h-5 text-white" />
              </div>
              <span className="font-semibold">Profils Vérifiés</span>
            </div>
            <div className="flex items-center space-x-3 text-white">
              <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">
                <Users className="w-5 h-5 text-white" />
              </div>
              <span className="font-semibold">15,000+ Membres</span>
            </div>
            <div className="flex items-center space-x-3 text-white">
              <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">
                <Calendar className="w-5 h-5 text-white" />
              </div>
              <span className="font-semibold">Événements Exclusifs</span>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-12">
            <button className="bg-white text-dark-red font-bold text-xl px-12 py-6 rounded-2xl hover:bg-gray-100 transition-all duration-300 shadow-2xl hover:shadow-3xl group">
              <span className="flex items-center space-x-4">
                <span>Commencer maintenant</span>
                <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform duration-300" />
              </span>
            </button>
            
            <div className="text-white text-lg">
              <span className="font-semibold">Gratuit</span> • Aucun engagement
            </div>
          </div>

          {/* Additional info */}
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 max-w-3xl mx-auto border border-white/20">
            <h3 className="text-2xl font-bold text-white mb-4">
              Pourquoi nous rejoindre ?
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
              <div>
                <div className="text-3xl font-black text-yellow-400 mb-2">98%</div>
                <div className="text-white text-sm">Satisfaction client</div>
              </div>
              <div>
                <div className="text-3xl font-black text-yellow-400 mb-2">24/7</div>
                <div className="text-white text-sm">Support disponible</div>
              </div>
              <div>
                <div className="text-3xl font-black text-yellow-400 mb-2">100%</div>
                <div className="text-white text-sm">Anonymat garanti</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default CTA
