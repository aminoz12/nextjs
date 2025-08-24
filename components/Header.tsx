'use client'

import { useState } from 'react'
import { Menu, X, Heart, Shield, Users, Calendar, FileText } from 'lucide-react'

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const navigation = [
    { name: 'RENCONTRE LIBERTINE', href: '#rencontre', color: 'from-red-500 via-pink-500 to-purple-600' },
    { name: 'SNAP SEXE', href: '/snap-sexe', color: 'from-blue-500 via-cyan-400 to-teal-500' },
    { name: 'RENCONTRE BDSM', href: '/rencontre-bdsm', color: 'from-purple-600 via-violet-500 to-indigo-600' },
    { name: 'RENCONTRE DOMINATRICE', href: '/rencontre-dominatrice', color: 'from-pink-500 via-rose-500 to-red-600' },
    { name: 'BLOG', href: '#blog', color: 'from-emerald-500 via-green-500 to-teal-600' },
  ]

  return (
    <header className="relative bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 backdrop-blur-xl shadow-2xl sticky top-0 z-50 border-b border-gradient-to-r from-red-500/50 via-purple-500/50 to-blue-500/50 overflow-hidden">
      {/* Animated gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-gray-900/90 via-gray-800/80 to-gray-900/90"></div>
      
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-red-500 via-purple-500 to-blue-500 animate-pulse"></div>
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-r from-red-500/10 to-purple-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-full blur-3xl animate-pulse"></div>
      </div>

      <div className="container-custom relative z-10">
        <div className="flex items-center justify-between h-20">
          {/* Enhanced Logo with logo.png */}
          <div className="flex items-center group">
            <div className="w-12 h-12 rounded-2xl flex items-center justify-center mr-4 shadow-2xl hover:shadow-3xl transition-all duration-500 transform hover:scale-110 group-hover:rotate-3 overflow-hidden">
              <img 
                src="/logo.png"
                alt="MadinTouch Logo"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="hidden sm:block">
              <div className="w-2 h-2 bg-gradient-to-r from-red-500 to-purple-600 rounded-full mb-1 animate-pulse"></div>
              <div className="w-1 h-1 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full animate-pulse"></div>
            </div>
          </div>

          {/* Enhanced Desktop Navigation with gradients */}
          <nav className="hidden lg:flex space-x-3">
            {navigation.map((item, index) => (
              <a
                key={item.name}
                href={item.href}
                className="group relative text-gray-100 hover:text-white font-bold transition-all duration-300 flex items-center py-3 px-5 rounded-2xl hover:bg-gradient-to-r hover:from-gray-800/90 hover:to-gray-700/90 backdrop-blur-sm border border-transparent hover:border-white/20"
                style={{
                  animationDelay: `${index * 100}ms`
                }}
              >
                <span className="group-hover:text-gradient transition-all duration-300 text-sm tracking-wider uppercase font-black relative z-10">
                  {item.name}
                </span>
                
                {/* Enhanced gradient underline effect */}
                <div className={`absolute bottom-0 left-0 w-0 h-1 bg-gradient-to-r ${item.color} group-hover:w-full transition-all duration-500 rounded-full shadow-lg`}></div>
                
                {/* Gradient glow effect */}
                <div className={`absolute inset-0 rounded-2xl bg-gradient-to-r ${item.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300 blur-sm`}></div>
                
                {/* Hover border effect */}
                <div className={`absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-gradient-to-r ${item.color} opacity-0 group-hover:opacity-50 transition-all duration-300`}></div>
              </a>
            ))}
          </nav>

          {/* Enhanced Mobile menu button */}
          <button
            className="lg:hidden p-3 rounded-2xl text-gray-100 hover:text-white hover:bg-gradient-to-r hover:from-gray-800/90 hover:to-gray-700/90 transition-all duration-300 border border-transparent hover:border-white/20 backdrop-blur-sm"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* Enhanced Mobile Navigation with gradients */}
        {isMenuOpen && (
          <div className="lg:hidden">
            <div className="px-6 pt-6 pb-8 space-y-3 bg-gradient-to-b from-gray-900/98 via-gray-800/95 to-gray-900/98 backdrop-blur-xl border-t border-gradient-to-r from-red-500/50 via-purple-500/50 to-blue-500/50 rounded-b-3xl shadow-2xl">
              {navigation.map((item, index) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="flex items-center px-6 py-4 text-gray-100 hover:text-white hover:bg-gradient-to-r hover:from-gray-800/90 hover:to-gray-700/90 rounded-2xl font-bold transition-all duration-300 group border border-transparent hover:border-white/20 relative overflow-hidden"
                  style={{
                    animationDelay: `${index * 100}ms`
                  }}
                >
                  {/* Gradient dot indicator */}
                  <div className={`w-3 h-3 bg-gradient-to-r ${item.color} rounded-full mr-4 group-hover:scale-150 transition-transform duration-300`}></div>
                  
                  <span className="text-lg tracking-wide relative z-10">{item.name}</span>
                  
                  {/* Gradient line indicator */}
                  <div className={`ml-auto w-1 h-8 bg-gradient-to-b ${item.color} rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300`}></div>
                  
                  {/* Hover background effect */}
                  <div className={`absolute inset-0 bg-gradient-to-r ${item.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}></div>
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </header>
  )
}

export default Header
