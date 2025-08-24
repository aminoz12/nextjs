import { Heart, Shield, Users, Calendar, Mail, Phone, MapPin, Instagram, Facebook, Twitter, Youtube, Share2 } from 'lucide-react'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="container-custom py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <div className="flex items-center mb-6">
              <div className="w-10 h-10 bg-gradient-to-r from-dark-red via-purple-600 to-dark-purple rounded-xl flex items-center justify-center mr-4">
                <Heart className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white">MadinTouch</h3>
            </div>
            <p className="text-gray-400 mb-6 leading-relaxed max-w-md">
              La plateforme de rencontre libertine la plus sécurisée et discrète de France. 
              Rejoignez notre communauté de plus de 15,000 membres vérifiés.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 bg-gradient-to-r from-pink-500 to-purple-600 rounded-lg flex items-center justify-center hover:scale-110 transition-all duration-300 group">
                <Instagram className="w-5 h-5 text-white group-hover:animate-pulse" />
              </a>
              <a href="#" className="w-10 h-10 bg-gradient-to-r from-blue-600 to-blue-700 rounded-lg flex items-center justify-center hover:scale-110 transition-all duration-300 group">
                <Facebook className="w-5 h-5 text-white group-hover:animate-pulse" />
              </a>
              <a href="#" className="w-10 h-10 bg-gradient-to-r from-gray-800 to-gray-900 rounded-lg flex items-center justify-center hover:scale-110 transition-all duration-300 group">
                <Twitter className="w-5 h-5 text-white group-hover:animate-pulse" />
              </a>
              <a href="#" className="w-10 h-10 bg-gradient-to-r from-red-600 to-red-700 rounded-lg flex items-center justify-center hover:scale-110 transition-all duration-300 group">
                <Youtube className="w-5 h-5 text-white group-hover:animate-pulse" />
              </a>
              <a href="#" className="w-10 h-10 bg-gradient-to-r from-red-500 to-red-600 rounded-lg flex items-center justify-center hover:scale-110 transition-all duration-300 group">
                <Share2 className="w-5 h-5 text-white group-hover:animate-pulse" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-6">Liens Rapides</h4>
            <ul className="space-y-3">
              <li><a href="#" className="hover:text-white transition-colors duration-300">Accueil</a></li>
              <li><a href="#" className="hover:text-white transition-colors duration-300">À propos</a></li>
              <li><a href="#" className="hover:text-white transition-colors duration-300">Services</a></li>
              <li><a href="#" className="hover:text-white transition-colors duration-300">Blog</a></li>
              <li><a href="#" className="hover:text-white transition-colors duration-300">Contact</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-6">Nos Services</h4>
            <ul className="space-y-3">
              <li><a href="#" className="hover:text-white transition-colors duration-300">Rencontres libertines</a></li>
              <li><a href="#" className="hover:text-white transition-colors duration-300">Événements privés</a></li>
              <li><a href="#" className="hover:text-white transition-colors duration-300">Clubs partenaires</a></li>
              <li><a href="#" className="hover:text-white transition-colors duration-300">Support 24/7</a></li>
            </ul>
          </div>
        </div>

        {/* Contact & Trust */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <div>
            <h4 className="text-lg font-semibold text-white mb-6">Contact</h4>
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-gray-400" />
                <span>support@madintouch.com</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-gray-400" />
                <span>Support disponible 24/7</span>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className="w-5 h-5 text-gray-400" />
                <span>France - Communauté internationale</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold text-white mb-6">Sécurité & Confiance</h4>
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <Shield className="w-5 h-5 text-green-400" />
                <span>Profils 100% vérifiés</span>
              </div>
              <div className="flex items-center space-x-3">
                <Users className="w-5 h-5 text-blue-400" />
                <span>15,000+ membres actifs</span>
              </div>
              <div className="flex items-center space-x-3">
                <Calendar className="w-5 h-5 text-purple-400" />
                <span>Événements sécurisés</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-sm text-gray-400">
              © {currentYear} MadinTouch. Tous droits réservés.
            </div>
            <div className="flex space-x-6 text-sm">
              <a href="#" className="hover:text-white transition-colors duration-300">Mentions légales</a>
              <a href="#" className="hover:text-white transition-colors duration-300">Politique de confidentialité</a>
              <a href="#" className="hover:text-white transition-colors duration-300">CGU</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
