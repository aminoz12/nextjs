import { Shield, Users, Calendar, CheckCircle, ArrowRight, Star, Lock, Sparkles, Zap, Heart, Crown } from 'lucide-react'

const Features = () => {
  // Custom CSS for floating animation
  const floatingAnimation = `
    @keyframes float {
      0%, 100% { transform: translateY(0px) rotate(0deg); }
      25% { transform: translateY(-8px) rotate(1deg); }
      50% { transform: translateY(-4px) rotate(-1deg); }
      75% { transform: translateY(-12px) rotate(0.5deg); }
    }
    .animate-float {
      animation: float 6s ease-in-out infinite;
    }
  `;

  const features = [
    {
      icon: Shield,
      title: 'Profils 100% Vérifiés',
      subtitle: 'Protection totale de vos données',
      description: 'Chiffrement SSL de niveau bancaire, profils 100% vérifiés et modération continue pour garantir votre sécurité absolue.',
      benefits: ['Profils vérifiés', 'Modération 24/7', 'Détection de faux profils par IA'],
      color: 'from-emerald-500 to-teal-600',
      bgColor: 'from-emerald-500/10 to-teal-600/10',
      accent: 'emerald'
    },
    {
      icon: Zap,
      title: 'Matching Intelligent',
      subtitle: 'IA avancée pour des rencontres parfaites',
      description: 'Notre algorithme d\'intelligence artificielle analyse vos préférences et vous propose les meilleures compatibilités.',
      benefits: ['Algorithme IA', 'Compatibilité 95%', 'Suggestions personnalisées'],
      color: 'from-blue-500 to-cyan-600',
      bgColor: 'from-blue-500/10 to-cyan-600/10',
      accent: 'blue'
    },
    {
      icon: Crown,
      title: 'Événements Exclusifs',
      subtitle: 'Soirées privées et clubs sélects',
      description: 'Accédez à des événements ultra-sélects dans des lieux privés, organisés avec la plus grande discrétion.',
      benefits: ['Lieux sélectionnés', 'Ambiance privée', 'Organisation pro'],
      color: 'from-purple-500 to-pink-600',
      bgColor: 'from-purple-500/10 to-pink-600/10',
      accent: 'purple'
    }
  ]

  const stats = [
    { number: '50K+', label: 'Membres Actifs', icon: Users },
    { number: '97%', label: 'Satisfaction Client', icon: Heart },
    { number: '24/7', label: 'Modération', icon: Shield },
    { number: '10K+', label: 'Rencontres Réussies', icon: CheckCircle }
  ]

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: floatingAnimation }} />
      <section className="section-padding bg-gradient-to-br from-slate-900 via-gray-900 to-slate-900 relative overflow-hidden">
        {/* Enhanced background elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 right-20 w-96 h-96 bg-gradient-to-br from-emerald-500/5 to-teal-500/5 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 left-20 w-80 h-80 bg-gradient-to-tr from-purple-500/5 to-pink-500/5 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-blue-500/3 to-cyan-500/3 rounded-full blur-3xl"></div>
        </div>

      <div className="container-custom relative z-10">
        {/* Enhanced Header Section */}
        <div className="text-center mb-24">
          <div className="inline-flex items-center space-x-3 bg-gradient-to-r from-emerald-500/20 to-blue-500/20 backdrop-blur-md rounded-full px-6 py-3 border border-emerald-500/30 mb-8">
            <Star className="w-5 h-5 text-emerald-400" />
            <span className="text-emerald-400 font-semibold text-sm">Plateforme Certifiée</span>
          </div>
          
          <h2 className="text-5xl md:text-6xl font-black text-white mb-8 leading-tight">
            La Référence du{' '}
            <span className="bg-gradient-to-r from-emerald-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
              Libertinage Fiable
            </span>
          </h2>
          
          <p className="text-xl md:text-2xl text-gray-300 max-w-5xl mx-auto leading-relaxed">
            Découvrez la technologie de pointe et la modération experte qui garantissent des rencontres libertines de qualité, 
            en toute sérénité et discrétion absolue.
          </p>
        </div>

        {/* Statistics Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-24">
          {stats.map((stat, index) => (
            <div key={index} className="text-center group">
              <div className="bg-gradient-to-br from-gray-800/50 to-gray-700/50 backdrop-blur-md rounded-2xl p-6 border border-gray-600/30 hover:border-gray-500/50 transition-all duration-300 hover:scale-105">
                <div className="w-12 h-12 bg-gradient-to-r from-emerald-500 to-blue-500 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  <stat.icon className="w-6 h-6 text-white" />
                </div>
                <div className="text-3xl font-black text-white mb-2">{stat.number}</div>
                <div className="text-sm text-gray-400 font-medium">{stat.label}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Enhanced Features Grid */}
        <div className="space-y-24">
          {features.map((feature, index) => (
            <div key={index} className={`grid grid-cols-1 lg:grid-cols-2 gap-16 items-center ${
              index % 2 === 0 ? '' : 'lg:flex-row-reverse'
            }`}>
              {/* Content Side */}
              <div className={`${index % 2 === 0 ? 'lg:order-1' : 'lg:order-2'}`}>
                <div className="relative">
                  {/* Feature Badge */}
                  <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-gray-800/80 to-gray-700/80 backdrop-blur-md rounded-full px-4 py-2 border border-gray-600/40 mb-6">
                    <div className={`w-2 h-2 bg-gradient-to-r ${feature.color} rounded-full`}></div>
                    <span className="text-sm font-medium text-gray-300">{feature.subtitle}</span>
                  </div>

                  {/* Feature Title */}
                  <h3 className="text-4xl md:text-5xl font-black text-white mb-6 leading-tight">
                    {feature.title}
                  </h3>

                  {/* Feature Description */}
                  <p className="text-lg text-gray-300 mb-8 leading-relaxed max-w-lg">
                    {feature.description}
                  </p>

                  {/* Enhanced Benefits List */}
                  <div className="space-y-4 mb-8">
                    {feature.benefits.map((benefit, benefitIndex) => (
                      <div key={benefitIndex} className="flex items-center space-x-4 group">
                        <div className={`w-8 h-8 bg-gradient-to-r ${feature.color} rounded-lg flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300`}>
                          <CheckCircle className="w-5 h-5 text-white" />
                        </div>
                        <span className="text-gray-200 font-medium group-hover:text-white transition-colors duration-300">{benefit}</span>
                      </div>
                    ))}
                  </div>

                  
                </div>
              </div>

              {/* Enhanced Images with Design */}
              <div className={`${index % 2 === 0 ? 'lg:order-2' : 'lg:order-1'}`}>
                <div className="relative w-full h-96 flex items-center justify-center">
                  {/* Light Background */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${feature.bgColor} rounded-3xl blur-sm opacity-30`}></div>
                  
                  {/* Image Container with Movement */}
                  <div className="relative z-10 w-[500px] h-[400px] overflow-hidden group animate-float">
                    <img 
                      src={`/section${index + 1}.png`}
                      alt={`${feature.title} - ${feature.subtitle}`}
                      className="w-full h-full object-contain group-hover:scale-110 transition-all duration-700 ease-out"
                    />
                    
                    {/* Subtle Glow Effect */}
                    <div className="absolute inset-0 bg-gradient-to-t from-transparent via-transparent"></div>
                  </div>
                  
                  {/* Floating Light Elements */}
                  <div className="absolute top-8 right-8 w-6 h-6 bg-gradient-to-r from-white/20 to-transparent rounded-full blur-md animate-pulse"></div>
                  <div className="absolute bottom-8 left-8 w-4 h-4 bg-gradient-to-r from-white/30 to-transparent rounded-full blur-md animate-pulse"></div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Enhanced Bottom CTA */}
        <div className="text-center mt-32">
          <div className="relative bg-gradient-to-br from-gray-800/60 to-gray-700/60 backdrop-blur-xl rounded-3xl p-16 max-w-4xl mx-auto border border-gray-600/40 shadow-2xl overflow-hidden">
            {/* Background decoration */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-emerald-500/10 to-blue-500/10 rounded-full blur-2xl"></div>
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-purple-500/10 to-pink-500/10 rounded-full blur-2xl"></div>
            
            <div className="relative z-10">
              <div className="inline-flex items-center space-x-3 bg-gradient-to-r from-emerald-500/20 to-blue-500/20 backdrop-blur-md rounded-full px-6 py-3 border border-emerald-500/30 mb-8">
                <Sparkles className="w-5 h-5 text-emerald-400" />
                <span className="text-emerald-400 font-semibold text-sm">Prêt à commencer ?</span>
              </div>
              
              <h3 className="text-3xl md:text-4xl font-black text-white mb-6">
                Découvrez nos fonctionnalités premium
              </h3>
              
              <p className="text-lg text-gray-300 mb-10 leading-relaxed max-w-2xl mx-auto">
                Rejoignez notre plateforme et profitez de toutes ces fonctionnalités avancées pour des rencontres réussies et sécurisées
              </p>
              
              <button className="group bg-gradient-to-r from-emerald-500 to-blue-500 text-white text-lg px-10 py-4 rounded-2xl font-bold shadow-xl hover:shadow-2xl hover:shadow-emerald-500/25 transition-all duration-300 transform hover:scale-105">
                <span className="flex items-center space-x-3">
                  <Heart className="w-6 h-6 group-hover:animate-pulse" />
                  <span>Commencer maintenant</span>
                  <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform duration-300" />
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
    </>
  )
}

export default Features
