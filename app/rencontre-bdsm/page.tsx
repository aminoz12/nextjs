import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { Heart, Shield, Users, Star, Lock, Zap, Crown, ArrowRight, CheckCircle, MapPin, Calendar, Users2 } from 'lucide-react'

export default function RencontreBDSM() {
  const bdsmFeatures = [
    {
      icon: Shield,
      title: "Sécurité & Discrétion",
      description: "Votre intimité est protégée par des protocoles de sécurité de niveau militaire et une discrétion absolue.",
      benefits: ["Chiffrement SSL 256-bit", "Profils vérifiés par IA", "Anonymat garanti", "Modération 24/7"]
    },
    {
      icon: Heart,
      title: "Communauté BDSM Authentique",
      description: "Rejoignez une communauté de passionnés expérimentés et débutants dans un environnement bienveillant.",
      benefits: ["Profils détaillés", "Préférences clairement définies", "Système de compatibilité", "Événements privés"]
    },
    {
      icon: Crown,
      title: "Expérience Premium",
      description: "Profitez d'outils avancés pour des rencontres BDSM de qualité et des connexions authentiques.",
      benefits: ["Chat vidéo sécurisé", "Filtres avancés", "Événements exclusifs", "Support dédié"]
    }
  ]

  const bdsmPractices = [
    {
      title: "Dominance & Soumission",
      description: "Explorez les dynamiques D/s dans un cadre sécurisé et consensuel",
      image: "/bdsm1.jpg",
      features: ["Contrats de consentement", "Safewords", "Limites respectées", "Communication ouverte"]
    },
    {
      title: "Bondage & Restriction",
      description: "Découvrez l'art du bondage avec des experts passionnés",
      image: "/bdsm2.jpg",
      features: ["Techniques de sécurité", "Matériel de qualité", "Progression graduelle", "Sécurité avant tout"]
    },
    {
      title: "Sensation & Impact",
      description: "Explorez les sensations intenses dans un environnement contrôlé",
      image: "/bdsm3.jpg",
      features: ["Techniques appropriées", "Équipement professionnel", "Consentement mutuel", "Après-soins"]
    }
  ]

  const testimonials = [
    {
      name: "Alex & Maya",
      role: "Couple BDSM",
      content: "MadinTouch nous a permis de rencontrer des partenaires expérimentés et respectueux. La sécurité et la discrétion sont parfaites.",
      rating: 5
    },
    {
      name: "Dominique",
      role: "Dominatrice",
      content: "Une plateforme sérieuse où je peux rencontrer des soumis respectueux et des couples curieux. L'ambiance est professionnelle.",
      rating: 5
    },
    {
      name: "Thomas",
      role: "Soumis",
      content: "Enfin une vraie communauté BDSM en France ! Les profils sont authentiques et la modération est efficace.",
      rating: 5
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
          <div className="w-full h-full bg-gradient-to-br from-purple-900/30 via-red-900/30 to-black/50"></div>
        </div>
        
        <div className="relative z-10 text-center px-6 max-w-6xl mx-auto">
          <div className="inline-flex items-center space-x-3 bg-gradient-to-r from-purple-500/20 to-red-500/20 backdrop-blur-md rounded-full px-6 py-3 border border-purple-500/30 mb-8">
            <Lock className="w-5 h-5 text-purple-400" />
            <span className="text-purple-400 font-semibold text-sm">Plateforme BDSM Sécurisée</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-black text-white mb-8 leading-tight">
            Rencontres{' '}
            <span className="bg-gradient-to-r from-purple-400 via-red-400 to-pink-400 bg-clip-text text-transparent">
              BDSM
            </span>
            {' '}Authentiques
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto mb-12 leading-relaxed">
            Découvrez une communauté BDSM respectueuse et sécurisée. Rencontrez des partenaires expérimentés 
            pour explorer vos désirs en toute sécurité et discrétion.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button className="bg-gradient-to-r from-purple-600 to-red-600 hover:from-purple-700 hover:to-red-700 text-white font-bold py-4 px-8 rounded-2xl text-lg transition-all duration-300 transform hover:scale-105 shadow-2xl hover:shadow-purple-500/25 flex items-center space-x-2">
              <span>Commencer Maintenant</span>
              <ArrowRight className="w-5 h-5" />
            </button>
            <button className="bg-white/10 hover:bg-white/20 text-white font-semibold py-4 px-8 rounded-2xl text-lg transition-all duration-300 backdrop-blur-md border border-white/20">
              Découvrir la Communauté
            </button>
          </div>
          
          <div className="mt-12 flex flex-wrap justify-center gap-8 text-white/80">
            <div className="flex items-center space-x-2">
              <Shield className="w-5 h-5 text-green-400" />
              <span>100% Sécurisé</span>
            </div>
            <div className="flex items-center space-x-2">
              <Users className="w-5 h-5 text-blue-400" />
              <span>Profils Vérifiés</span>
            </div>
            <div className="flex items-center space-x-2">
              <Lock className="w-5 h-5 text-purple-400" />
              <span>Discrétion Totale</span>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-black text-white mb-6">
              Pourquoi Choisir{' '}
              <span className="bg-gradient-to-r from-purple-400 to-red-400 bg-clip-text text-transparent">
                MadinTouch
              </span>
              {' '}pour vos Rencontres BDSM ?
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Une plateforme conçue spécifiquement pour la communauté BDSM avec des outils et une sécurité adaptés à vos besoins.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {bdsmFeatures.map((feature, index) => (
              <div key={index} className="bg-gradient-to-br from-gray-800/50 to-gray-700/50 backdrop-blur-md rounded-3xl p-8 border border-gray-600/30 hover:border-purple-500/50 transition-all duration-300 hover:scale-105 group">
                <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-red-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
                
                <h3 className="text-2xl font-bold text-white mb-4">{feature.title}</h3>
                <p className="text-gray-300 mb-6 leading-relaxed">{feature.description}</p>
                
                <div className="space-y-3">
                  {feature.benefits.map((benefit, benefitIndex) => (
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

      {/* Practices Section */}
      <section className="py-24 px-6 bg-gradient-to-br from-gray-800/30 to-gray-900/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-black text-white mb-6">
              Explorez les{' '}
              <span className="bg-gradient-to-r from-purple-400 to-red-400 bg-clip-text text-transparent">
                Pratiques BDSM
              </span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Découvrez les différentes facettes du BDSM dans un environnement sécurisé et bienveillant.
            </p>
          </div>
          
                      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {bdsmPractices.map((practice, index) => (
                <div key={index} className="bg-gradient-to-br from-gray-800/50 to-gray-700/50 backdrop-blur-md rounded-3xl overflow-hidden border border-gray-600/30 hover:border-purple-500/50 transition-all duration-300 hover:scale-105 group">
                  <div className="h-48 overflow-hidden">
                    <img 
                      src={practice.image}
                      alt={practice.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-white mb-3">{practice.title}</h3>
                    <p className="text-gray-300 mb-4">{practice.description}</p>
                    
                    <div className="space-y-2">
                      {practice.features.map((feature, featureIndex) => (
                        <div key={featureIndex} className="flex items-center space-x-2">
                          <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                          <span className="text-gray-200 text-sm">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-black text-white mb-6">
              Ce que disent nos{' '}
              <span className="bg-gradient-to-r from-purple-400 to-red-400 bg-clip-text text-transparent">
                Membres BDSM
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
                  <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-red-500 rounded-full flex items-center justify-center">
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
      <section className="py-24 px-6 bg-gradient-to-r from-purple-900/30 to-red-900/30">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6">
            Prêt à Explorer vos{' '}
            <span className="bg-gradient-to-r from-purple-400 to-red-400 bg-clip-text text-transparent">
              Désirs BDSM
            </span>
            {' '}?
          </h2>
          
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Rejoignez notre communauté BDSM sécurisée et rencontrez des partenaires expérimentés 
            qui partagent vos passions et respectent vos limites.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button className="bg-gradient-to-r from-purple-600 to-red-600 hover:from-purple-700 hover:to-red-700 text-white font-bold py-4 px-8 rounded-2xl text-lg transition-all duration-300 transform hover:scale-105 shadow-2xl hover:shadow-purple-500/25 flex items-center space-x-2">
              <Crown className="w-5 h-5" />
              <span>Créer Mon Profil Gratuit</span>
            </button>
            <button className="bg-white/10 hover:bg-white/20 text-white font-semibold py-4 px-8 rounded-2xl text-lg transition-all duration-300 backdrop-blur-md border border-white/20">
              En Savoir Plus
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
