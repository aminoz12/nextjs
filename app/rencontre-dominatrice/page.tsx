import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { Heart, Shield, Users, Star, Lock, Zap, Crown, ArrowRight, CheckCircle, MapPin, Calendar, Users2, Eye, Sparkles, Target } from 'lucide-react'

export default function RencontreDominatrice() {
  const dominatriceServices = [
    {
      icon: Crown,
      title: "Dominance & Contrôle",
      description: "Expérimentez la domination dans un cadre sécurisé et consensuel avec des professionnelles expérimentées.",
      benefits: ["Sessions personnalisées", "Safewords respectés", "Limites définies", "Progression adaptée"]
    },
    {
      icon: Target,
      title: "Formation & Initiation",
      description: "Apprenez les bases du BDSM et de la domination avec des dominatrices pédagogues et bienveillantes.",
      benefits: ["Cours théoriques", "Pratiques guidées", "Sécurité enseignée", "Équipement fourni"]
    },
    {
      icon: Sparkles,
      title: "Expériences Uniques",
      description: "Découvrez des scénarios personnalisés et des expériences sur mesure adaptées à vos désirs.",
      benefits: ["Scénarios créatifs", "Environnements variés", "Rôles multiples", "Souvenirs mémorables"]
    }
  ]

  const dominatriceTypes = [
    {
      title: "Dominatrices Professionnelles",
      description: "Des professionnelles expérimentées qui respectent vos limites et vos désirs",
      features: ["Formation certifiée", "Éthique professionnelle", "Sécurité maximale", "Discrétion absolue"],
      price: "À partir de 150€"
    },
    {
      title: "Dominatrices Amatrices",
      description: "Des passionnées qui partagent vos intérêts dans un cadre convivial",
      features: ["Passion authentique", "Expérience partagée", "Ambiance décontractée", "Prix abordables"],
      price: "À partir de 80€"
    },
    {
      title: "Couples Dominants",
      description: "Des couples expérimentés qui vous feront vivre des expériences uniques",
      features: ["Dynamique de couple", "Expérience partagée", "Scénarios créatifs", "Ambiance chaleureuse"],
      price: "À partir de 200€"
    }
  ]

  const testimonials = [
    {
      name: "Marc",
      role: "Client régulier",
      content: "J'ai rencontré des dominatrices exceptionnelles sur MadinTouch. Chaque session est unique et respecte mes limites.",
      rating: 5
    },
    {
      name: "Sophie",
      role: "Dominatrice",
      content: "Une plateforme sérieuse qui me permet de rencontrer des clients respectueux et de développer ma pratique.",
      rating: 5
    },
    {
      name: "Pierre & Marie",
      role: "Couple débutant",
      content: "Notre première expérience avec une dominatrice a été parfaite. Elle nous a guidés avec bienveillance.",
      rating: 5
    }
  ]

  const safetyFeatures = [
    {
      icon: Shield,
      title: "Vérification des Profils",
      description: "Tous nos membres sont vérifiés et authentifiés pour votre sécurité."
    },
    {
      icon: Lock,
      title: "Discrétion Totale",
      description: "Votre vie privée est protégée par des protocoles de sécurité avancés."
    },
    {
      icon: Users,
      title: "Modération Active",
      description: "Notre équipe modère 24/7 pour maintenir une communauté saine."
    },
    {
      icon: CheckCircle,
      title: "Consentement Respecté",
      description: "Le consentement et les limites sont au cœur de notre approche."
    }
  ]

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-gray-900 to-slate-900">
      <Header />
      
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/70"></div>
          <div className="w-full h-full bg-gradient-to-br from-red-900/30 via-purple-900/30 to-black/50"></div>
        </div>
        
        <div className="relative z-10 text-center px-6 max-w-6xl mx-auto">
          <div className="inline-flex items-center space-x-3 bg-gradient-to-r from-red-500/20 to-purple-500/20 backdrop-blur-md rounded-full px-6 py-3 border border-red-500/30 mb-8">
            <Crown className="w-5 h-5 text-red-400" />
            <span className="text-red-400 font-semibold text-sm">Rencontres Dominatrices</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-black text-white mb-8 leading-tight">
            Rencontrez des{' '}
            <span className="bg-gradient-to-r from-red-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Dominatrices
            </span>
            {' '}Expérimentées
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto mb-12 leading-relaxed">
            Découvrez une communauté de dominatrices professionnelles et passionnées. 
            Vivez des expériences uniques dans un environnement sécurisé et respectueux.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button className="bg-gradient-to-r from-red-600 to-purple-600 hover:from-red-700 hover:to-purple-700 text-white font-bold py-4 px-8 rounded-2xl text-lg transition-all duration-300 transform hover:scale-105 shadow-2xl hover:shadow-red-500/25 flex items-center space-x-2">
              <span>Découvrir les Profils</span>
              <ArrowRight className="w-5 h-5" />
            </button>
            <button className="bg-white/10 hover:bg-white/20 text-white font-semibold py-4 px-8 rounded-2xl text-lg transition-all duration-300 backdrop-blur-md border border-white/20">
              En Savoir Plus
            </button>
          </div>
          
          <div className="mt-12 flex flex-wrap justify-center gap-8 text-white/80">
            <div className="flex items-center space-x-2">
              <Shield className="w-5 h-5 text-green-400" />
              <span>Profils Vérifiés</span>
            </div>
            <div className="flex items-center space-x-2">
              <Lock className="w-5 h-5 text-blue-400" />
              <span>Discrétion Totale</span>
            </div>
            <div className="flex items-center space-x-2">
              <Crown className="w-5 h-5 text-red-400" />
              <span>Expérience Garantie</span>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-black text-white mb-6">
              Nos{' '}
              <span className="bg-gradient-to-r from-red-400 to-purple-400 bg-clip-text text-transparent">
                Services
              </span>
              {' '}Dominatrices
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Une gamme complète de services adaptés à tous les niveaux d'expérience et à tous les désirs.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {dominatriceServices.map((service, index) => (
              <div key={index} className="bg-gradient-to-br from-gray-800/50 to-gray-700/50 backdrop-blur-md rounded-3xl p-8 border border-gray-600/30 hover:border-red-500/50 transition-all duration-300 hover:scale-105 group">
                <div className="w-16 h-16 bg-gradient-to-r from-red-500 to-purple-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <service.icon className="w-8 h-8 text-white" />
                </div>
                
                <h3 className="text-2xl font-bold text-white mb-4">{service.title}</h3>
                <p className="text-gray-300 mb-6 leading-relaxed">{service.description}</p>
                
                <div className="space-y-3">
                  {service.benefits.map((benefit, benefitIndex) => (
                    <div key={benefitIndex} className="flex items-center space-x-3">
                      <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0" />
                      <span className="text-gray-200 text-sm">{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Types Section */}
      <section className="py-24 px-6 bg-gradient-to-br from-gray-800/30 to-gray-900/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-black text-white mb-6">
              Types de{' '}
              <span className="bg-gradient-to-r from-red-400 to-purple-400 bg-clip-text text-transparent">
                Dominatrices
              </span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Choisissez le type de dominatrice qui correspond le mieux à vos attentes et à votre budget.
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {dominatriceTypes.map((type, index) => (
              <div key={index} className="bg-gradient-to-br from-gray-800/50 to-gray-700/50 backdrop-blur-md rounded-3xl p-8 border border-gray-600/30 hover:border-red-500/50 transition-all duration-300 hover:scale-105 group">
                <div className="text-center mb-6">
                  <div className="w-20 h-20 bg-gradient-to-r from-red-500 to-purple-500 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                    <Crown className="w-10 h-10 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2">{type.title}</h3>
                  <p className="text-gray-300 mb-4">{type.description}</p>
                  <div className="text-2xl font-bold text-red-400">{type.price}</div>
                </div>
                
                <div className="space-y-3">
                  {type.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center space-x-3">
                      <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0" />
                      <span className="text-gray-200 text-sm">{feature}</span>
                    </div>
                  ))}
                </div>
                
                <button className="w-full mt-6 bg-gradient-to-r from-red-600 to-purple-600 hover:from-red-700 hover:to-purple-700 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-300 transform hover:scale-105">
                  Voir les Profils
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Safety Section */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-black text-white mb-6">
              Votre{' '}
              <span className="bg-gradient-to-r from-red-400 to-purple-400 bg-clip-text text-transparent">
                Sécurité
              </span>
              {' '}Notre Priorité
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Nous mettons tout en œuvre pour garantir des rencontres sécurisées et respectueuses.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {safetyFeatures.map((feature, index) => (
              <div key={index} className="text-center group">
                <div className="w-20 h-20 bg-gradient-to-r from-red-500 to-purple-500 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                  <feature.icon className="w-10 h-10 text-white" />
                </div>
                
                <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                <p className="text-gray-300 text-sm leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 px-6 bg-gradient-to-br from-gray-800/30 to-gray-900/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-black text-white mb-6">
              Avis de nos{' '}
              <span className="bg-gradient-to-r from-red-400 to-purple-400 bg-clip-text text-transparent">
                Membres
              </span>
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-gradient-to-br from-gray-800/50 to-gray-700/50 backdrop-blur-md rounded-3xl p-8 border border-gray-600/30">
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                
                <p className="text-gray-300 mb-6 italic">"{testimonial.content}"</p>
                
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-r from-red-500 to-purple-500 rounded-full flex items-center justify-center">
                    <Users2 className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <div className="font-semibold text-white">{testimonial.name}</div>
                    <div className="text-sm text-gray-400">{testimonial.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6 bg-gradient-to-r from-red-900/30 to-purple-900/30">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6">
            Prêt à Rencontrer votre{' '}
            <span className="bg-gradient-to-r from-red-400 to-purple-400 bg-clip-text text-transparent">
              Dominatrice
            </span>
            {' '}?
          </h2>
          
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Rejoignez notre communauté et découvrez des dominatrices expérimentées 
            qui sauront satisfaire vos désirs dans le respect et la sécurité.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button className="bg-gradient-to-r from-red-600 to-purple-600 hover:from-red-700 hover:to-purple-700 text-white font-bold py-4 px-8 rounded-2xl text-lg transition-all duration-300 transform hover:scale-105 shadow-2xl hover:shadow-red-500/25 flex items-center space-x-2">
              <Crown className="w-5 h-5" />
              <span>Commencer Maintenant</span>
            </button>
            <button className="bg-white/10 hover:bg-white/20 text-white font-semibold py-4 px-8 rounded-2xl text-lg transition-all duration-300 backdrop-blur-md border border-white/20">
              Voir les Tarifs
            </button>
          </div>
          
          <div className="mt-8 text-sm text-gray-400">
            ⏰ Offre limitée • Accès VIP à vie offert aux 100 prochains inscrits !
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
