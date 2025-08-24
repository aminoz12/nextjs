import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { ArrowRight, Shield, Users, Calendar, Heart, Star, CheckCircle, Camera, Smartphone, Lock, Eye, Zap, Crown } from 'lucide-react'

const SnapSexePage = () => {
  const benefits = [
    'Profils 100% vérifiés et authentiques',
    'Discrétion absolue garantie',
    'Communauté de plus de 15,000 membres',
    'Modération 24/7 pour votre sécurité',
    'Application mobile ultra-discrète',
    'Aucune carte bancaire requise'
  ]

  const snapTips = [
    'Vérifiez l\'arrière-plan pour des photos glamour',
    'Prenez la pose en vous inspirant des experts',
    'Profitez des filtres Snapchat avec parcimonie',
    'Racontez une histoire avec vos photos',
    'Soyez authentique et naturel',
    'Adaptez-vous à la plateforme'
  ]

  const pseudos = [
    'mad2moi.appli', 'jul.caylar', 'llaunay15', 'julia_22yo',
    'madiloportos', 'douceur_sucrer', 'Eva.monier90', 'yukiakame',
    'Linfoe07', 'Elisa-verardo', 'sardio1', 'Kendra-Ivs97440'
  ]

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-20 w-96 h-96 bg-red-500/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-20 w-[500px] h-[500px] bg-purple-500/10 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-6xl mx-auto text-center relative z-10">
          <div className="mb-8">
            <h1 className="text-5xl md:text-7xl font-black text-white mb-6 leading-tight">
              Snap Sexe : Osez l'Exhib et Bien Plus
            </h1>
            <p className="text-2xl md:text-3xl text-gray-300 mb-8 leading-relaxed">
              Grâce à <span className="text-blue-400 font-bold">Snapchat</span> et <span className="text-purple-400 font-bold">MadinTouch</span>
            </p>
          </div>

          <div className="bg-gray-800/40 backdrop-blur-sm rounded-2xl p-8 max-w-4xl mx-auto border border-gray-700/50 shadow-xl mb-12">
            <div className="flex items-center justify-center space-x-4 mb-4">
              <span className="text-yellow-400 text-2xl">⏰</span>
              <span className="font-bold text-xl text-gray-100">Article mis à jour le 12 août 2025</span>
            </div>
            <p className="text-lg text-gray-300">
              Par <span className="text-blue-400 font-semibold">Alicia Walker</span> • 
              <span className="text-green-400 font-semibold"> Expert en rencontres libertines</span>
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <button className="bg-gradient-to-r from-red-600 to-purple-600 hover:from-red-700 hover:to-purple-700 text-white font-bold text-xl px-10 py-5 rounded-2xl transition-all duration-300 transform hover:scale-105 shadow-2xl hover:shadow-red-500/25 flex items-center space-x-4 group">
              <span>Rejoindre MadinTouch</span>
              <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform duration-300" />
            </button>
            <div className="text-gray-300 text-lg">
              <span className="font-semibold text-green-400">Gratuit</span> • Inscription en 2 minutes
            </div>
          </div>
        </div>
      </section>

      {/* Featured Image Section */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="relative overflow-hidden rounded-3xl">
            <img 
              src="/bdsm1.jpg" 
              alt="Snap Sexe - Exhibition et rencontres libertines"
              className="w-full h-96 object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"></div>
            <div className="absolute bottom-6 left-6 right-6">
              <h2 className="text-3xl md:text-4xl font-black text-white mb-3">
                L'Art de l'Exhibition Digitale
              </h2>
              <p className="text-lg text-gray-200">
                Découvrez comment Snapchat révolutionne vos rencontres libertines
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="prose prose-invert prose-lg max-w-none">
            <div className="bg-gray-800/40 backdrop-blur-sm rounded-2xl p-8 border border-gray-700/50 shadow-xl mb-12">
              <h2 className="text-3xl font-black text-white mb-6">
                Snap Sexe : La Révolution Discrète de Vos Désirs en 2025
              </h2>
              <p className="text-xl text-gray-300 leading-relaxed mb-6">
                Créée en 2011 par deux étudiants de l'université de Stanford, Snapchat est aujourd'hui l'une des applications 
                les plus utilisées dans le monde. Elle vous permet de publier des photos et/ou des vidéos éphémères afin de 
                transmettre un message et d'interagir avec vos abonnés et amis.
              </p>
              <p className="text-xl text-gray-300 leading-relaxed">
                Mais en parallèle, elle revêt un côté érotique de plus en plus apprécié par quelques millions d'utilisateurs 
                en France et dans le monde. Grâce à l'application mobile Snapchat ou ordinateur depuis septembre 2022, vous 
                avez aujourd'hui la possibilité de vous exhiber, en publiant des photos et vidéos sexy en tout anonymat.
              </p>
            </div>

            {/* Image Break */}
            <div className="my-12">
              <div className="relative overflow-hidden rounded-2xl">
                <img 
                  src="/bdsm3.jpg" 
                  alt="Rencontres libertines et exhibition sur Snapchat"
                  className="w-full h-64 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-red-500/20 to-purple-500/20"></div>
                <div className="absolute bottom-4 left-4">
                  <div className="bg-black/50 backdrop-blur-sm rounded-lg px-4 py-2">
                    <span className="text-white text-sm font-medium">Exhibition et Liberté</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gray-800/40 backdrop-blur-sm rounded-2xl p-8 border border-gray-700/50 shadow-xl mb-12">
              <h2 className="text-3xl font-black text-white mb-6">
                Explorez Vos Fantasmes Anonymement Grâce au Snap Sexe
              </h2>
              <p className="text-xl text-gray-300 leading-relaxed mb-6">
                Dans notre ère hyperconnectée, Snapchat s'est imposé comme un outil fascinant pour explorer ses désirs les 
                plus secrets tout en préservant une précieuse intimité. Le concept de <strong>snap sexe</strong>, partage de 
                contenus coquins via l'application, répond à une quête de liberté et de discrétion pour des millions d'adeptes.
              </p>
              <p className="text-xl text-gray-300 leading-relaxed">
                Que vous soyez attiré(e) par l'exhibitionnisme digital ou à la recherche de rencontres libertines gay ou 
                hétérosexuelles pimentées, Snapchat et les plateformes spécialisées comme <strong>MadinTouch</strong> offrent 
                des solutions modernes et efficaces pour vivre des moments intenses, loin des regards indiscrets.
              </p>
            </div>

            <div className="bg-gray-800/40 backdrop-blur-sm rounded-2xl p-8 border border-gray-700/50 shadow-xl mb-12">
              <h2 className="text-3xl font-black text-white mb-6">
                L'Exhibition Anonyme sur Snapchat : Un Jeu de Séduction et d'Affirmation
              </h2>
              <p className="text-xl text-gray-300 leading-relaxed mb-6">
                Les experts en psychologie sociale suggèrent que partager des aspects de soi en ligne, même intimes, répond 
                à un besoin fondamental d'affirmation et de validation. L'extimité, « la volonté de rendre visible des morceaux 
                de soi qui étaient auparavant considérés comme intimes », trouve un terrain d'expression privilégié dans le Snap sexe.
              </p>
              <p className="text-xl text-gray-300 leading-relaxed">
                En partageant sa nudité ou sa sensualité de manière anonyme ou contrôlée, l'utilisateur recherche souvent une 
                forme de validation : se sentir désirable, attirant(e), sexy. C'est une manière d'explorer et d'apprécier son 
                propre corps, de tester son pouvoir de séduction dans un espace perçu comme sécurisé.
              </p>
            </div>

            <div className="bg-gray-800/40 backdrop-blur-sm rounded-2xl p-8 border border-gray-700/50 shadow-xl mb-12">
              <h2 className="text-3xl font-black text-white mb-6">
                Maîtriser l'Art du Snap Coquin : Conseils Subtils pour Captiver
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {snapTips.map((tip, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full mt-3 flex-shrink-0"></div>
                    <span className="text-gray-300">{tip}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gray-800/40 backdrop-blur-sm rounded-2xl p-8 border border-gray-700/50 shadow-xl mb-12">
              <h2 className="text-3xl font-black text-white mb-6">
                Quelques Pseudos de Snap Sexe Intéressants en 2025
              </h2>
              <p className="text-xl text-gray-300 leading-relaxed mb-6">
                Parce que des millions de snap sexe et parfois de porno s'échangent discrètement en France et à l'étranger, 
                vous avez aussi la possibilité de vous branler ou plus via cette option d'utilisation de Snapchat.
              </p>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {pseudos.map((pseudo, index) => (
                  <div key={index} className="bg-gray-700/50 rounded-lg p-3 text-center hover:bg-gray-600/50 transition-colors duration-300">
                    <span className="text-blue-400 font-mono text-sm">{pseudo}</span>
                  </div>
                ))}
              </div>
              <p className="text-lg text-gray-400 mt-6 text-center">
                Bien évidemment, il existe également d'autres profils tout aussi intéressants, avec qui vous pouvez échanger et partager des nudes.
              </p>
            </div>

            <div className="bg-gray-800/40 backdrop-blur-sm rounded-2xl p-8 border border-gray-700/50 shadow-xl mb-12">
              <h2 className="text-3xl font-black text-white mb-6">
                Faire un Snap Nude Obéit à des Règles !
              </h2>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-bold text-sm">1</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2">Vérifiez l'arrière-plan !</h3>
                    <p className="text-gray-300">
                      Une photo sera d'autant plus glamour, si vous la faites derrière un arrière-plan propre et rangé. 
                      Alors faites votre lit et évitez une chambre ou une pièce mal rangée, qui donnera un aspect négligé à votre photo.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-bold text-sm">2</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2">Prenez la pose</h3>
                    <p className="text-gray-300">
                      Regardez et inspirez-vous de la pose d'autres personnes qui font des snap nude régulièrement. 
                      Vous aurez ensuite le temps d'y ajouter votre petite touche personnelle.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-pink-600 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-bold text-sm">3</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2">Profitez des filtres</h3>
                    <p className="text-gray-300">
                      Snapchat, Facebook ou Instagram rivalisent d'ingéniosité pour vous proposer des dizaines de filtres différents. 
                      Alors faites le test sur vos photos, pour savoir lequel vous semble le plus pertinent.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-bold text-sm">4</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2">Faites-vous plaisir</h3>
                    <p className="text-gray-300">
                      C'est sans nul doute, la chose la plus importante. Ne postez rien, si vous n'avez pas envie de le faire. 
                      Vous êtes maître de votre vie. Les réseaux sociaux ne sont que virtuels, et cela même si vous avez des milliers abonnés.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-red-900/50 via-purple-900/50 to-gray-900 relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-20 w-64 h-64 bg-white/5 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-20 w-80 h-80 bg-white/5 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-black text-white mb-8">
            Prêt à Explorer le Snap Sexe ?
          </h2>
          
          <p className="text-xl text-gray-200 mb-12 leading-relaxed">
            Rejoignez MadinTouch et découvrez une communauté de plus de 15,000 membres partageant vos envies d'exhibition et de rencontres libertines.
          </p>

          {/* Benefits Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {benefits.map((benefit, index) => (
              <div key={index} className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20 hover:bg-white/20 transition-colors duration-300">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-6 h-6 text-green-400 flex-shrink-0" />
                  <span className="text-white font-medium">{benefit}</span>
                </div>
              </div>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-12">
            <button className="bg-gradient-to-r from-red-600 to-purple-600 hover:from-red-700 hover:to-purple-700 text-white font-bold text-xl px-12 py-6 rounded-2xl transition-all duration-300 transform hover:scale-105 shadow-2xl hover:shadow-red-500/25 group">
              <span className="flex items-center space-x-4">
                <span>Rejoindre MadinTouch</span>
                <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform duration-300" />
              </span>
            </button>
            
            <div className="text-white text-lg">
              <span className="font-semibold">Gratuit</span> • Aucun engagement
            </div>
          </div>

          {/* Trust indicators */}
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 max-w-3xl mx-auto border border-white/20">
            <h3 className="text-2xl font-bold text-white mb-6">
              Pourquoi Choisir MadinTouch ?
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
      </section>

      <Footer />
    </main>
  )
}

export default SnapSexePage
