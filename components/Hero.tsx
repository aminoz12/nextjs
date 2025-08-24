'use client'

import { Star, Shield, Users, Calendar, Heart, ArrowRight, CheckCircle, Crown, Sparkles } from 'lucide-react'
import { useState, useEffect } from 'react'

const Hero = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  
  const backgroundImages = [
    '/header.avif',
    '/header2.jpg', 
    '/header3.jpg'
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => 
        prevIndex === backgroundImages.length - 1 ? 0 : prevIndex + 1
      )
    }, 3000)

    return () => clearInterval(interval)
  }, [])

  return (
    <section className="bg-gradient-hero text-white section-padding relative overflow-hidden">
      {/* Rotating Background Images with smooth transitions */}
      {backgroundImages.map((image, index) => (
        <div 
          key={image}
          className={`absolute inset-0 bg-cover bg-center bg-no-repeat transition-opacity duration-1000 ease-in-out ${
            index === currentImageIndex ? 'opacity-100' : 'opacity-0'
          }`}
          style={{
            backgroundImage: `url('${image}')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat'
          }}
        ></div>
      ))}
      
      {/* Subtle background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-dark-red/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-[500px] h-[500px] bg-dark-purple/10 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/4 w-80 h-80 bg-purple-600/10 rounded-full blur-3xl"></div>
        <div className="absolute top-1/3 right-1/3 w-64 h-64 bg-blue-600/10 rounded-full blur-3xl"></div>
      </div>

      <div className="container-custom text-center relative z-10 pt-20 pb-16">
        {/* Modern Trust Badge */}
        <div className="flex items-center justify-center mb-12">
          <div className="inline-flex items-center space-x-3 bg-black/20 backdrop-blur-md rounded-full px-6 py-3 border border-white/10">
            <div className="w-2 h-2 bg-yellow-400 rounded-full animate-pulse"></div>
            <span className="text-sm font-medium text-gray-100">Élue Meilleure Plateforme 2025</span>
            <span className="text-xs text-yellow-400 font-semibold">97% Satisfaction</span>
          </div>
        </div>

        {/* Modern Main Headline */}
        <h1 className="text-5xl md:text-7xl font-bold mb-8 leading-tight">
          <span className="block text-white">Site Libertin n°1</span>
          <span className="block text-gradient bg-clip-text text-transparent bg-gradient-to-r from-dark-red via-purple-600 to-dark-purple">en France</span>
          <span className="block text-2xl md:text-3xl font-semibold mt-6 text-white drop-shadow-lg">
            Des Milliers de Rencontres Coquines Sécurisées
          </span>
        </h1>

        {/* Modern Subtitle */}
        <div className="max-w-4xl mx-auto mb-12">
          <p className="text-lg md:text-xl leading-relaxed text-white font-medium drop-shadow-lg">
            La plateforme <span className="font-bold text-blue-200 bg-blue-900/30 px-2 py-1 rounded-lg">Mad2Moi</span> de rencontre libertine la plus sécurisée pour couples libertins, 
            femmes seules et hommes respectueux. <span className="font-bold text-purple-200 bg-purple-900/30 px-2 py-1 rounded-lg">Échangisme, mélangisme, candaulisme ou triolisme</span> : 
            explorez tous vos désirs en toute discrétion grâce à des profils 100% vérifiés.
          </p>
        </div>

        {/* Modern Trust Indicators */}
        <div className="flex flex-wrap justify-center gap-6 mb-12">
          <div className="group bg-black/20 backdrop-blur-md rounded-2xl p-6 border border-white/10 hover:border-purple-400/50 transition-all duration-300 hover:scale-105">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-green-500 to-emerald-500 rounded-xl flex items-center justify-center">
                <Shield className="w-5 h-5 text-white" />
              </div>
              <span className="font-semibold text-gray-100">Profils Vérifiés</span>
            </div>
          </div>
          
          <div className="group bg-black/20 backdrop-blur-md rounded-2xl p-6 border border-white/10 hover:border-blue-400/50 transition-all duration-300 hover:scale-105">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center">
                <Users className="w-5 h-5 text-white" />
              </div>
              <span className="font-semibold text-gray-100">Discrétion Garantie</span>
            </div>
          </div>
          
          <div className="group bg-black/20 backdrop-blur-md rounded-2xl p-6 border border-white/10 hover:border-pink-400/50 transition-all duration-300 hover:scale-105">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
                <Calendar className="w-5 h-5 text-white" />
              </div>
              <span className="font-semibold text-gray-100">Soirées Exclusives</span>
            </div>
          </div>
        </div>

        {/* Modern CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
          <button className="group bg-gradient-to-r from-dark-red to-dark-purple text-white text-lg px-8 py-4 rounded-2xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
            <span className="flex items-center space-x-3">
              <Crown className="w-5 h-5" />
              <span>Je crée mon profil gratuit</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
            </span>
          </button>
          
          <div className="flex items-center space-x-2 text-sm text-gray-300 bg-black/20 backdrop-blur-md px-4 py-3 rounded-2xl border border-white/10">
            <CheckCircle className="w-4 h-4 text-green-400" />
            <span>Aucune carte requise • Anonymat garanti</span>
          </div>
        </div>

        {/* Modern Limited Offer */}
        <div className="bg-black/20 backdrop-blur-md rounded-3xl p-8 max-w-2xl mx-auto border border-white/10 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-yellow-400/10 to-orange-500/10 rounded-full blur-xl"></div>
          
          <div className="relative z-10">
            <div className="flex items-center justify-center space-x-2 mb-4">
              <div className="w-6 h-6 bg-yellow-400 rounded-full flex items-center justify-center">
                <span className="text-sm">⏰</span>
              </div>
              <span className="font-semibold text-gray-100">Offre limitée</span>
            </div>
            
            <h3 className="text-xl font-bold text-blue-300 mb-4">
              Accès VIP à vie offert aux 100 prochains inscrits !
            </h3>
            
            <div className="flex justify-center mb-4">
              <div className="w-48 h-2 bg-gray-700 rounded-full overflow-hidden">
                <div className="w-1/3 h-full bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full"></div>
              </div>
            </div>
            
            <p className="text-sm text-gray-300 font-medium text-center">
              Plus que <span className="text-yellow-400 font-bold">67 places</span> disponibles !
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
