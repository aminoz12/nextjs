'use client'

import { useState } from 'react'
import { ChevronDown, ChevronUp, ArrowRight } from 'lucide-react'

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const faqs = [
    {
      question: 'Comment fonctionne la vérification des profils ?',
      answer: 'Nous utilisons un système de triple vérification : photo/vidéo obligatoire, modération humaine 24/7 et détection IA des faux profils. Chaque profil vérifié reçoit un badge visible.'
    },
    {
      question: 'Mes données personnelles sont-elles protégées ?',
      answer: 'Absolument. Nous utilisons un chiffrement SSL de niveau bancaire et ne partageons jamais vos informations personnelles. Votre anonymat est garanti à 100%.'
    },
    {
      question: 'Puis-je annuler mon abonnement à tout moment ?',
      answer: 'Oui, vous pouvez annuler votre abonnement à tout moment depuis votre espace personnel. Aucun engagement sur la durée, liberté totale.'
    },
    {
      question: 'Comment sont organisés les événements privés ?',
      answer: 'Nos événements sont organisés dans des lieux sélectionnés avec la plus grande discrétion. L\'accès est réservé aux membres vérifiés et l\'ambiance est contrôlée.'
    },
    {
      question: 'Que faire en cas de comportement inapproprié ?',
      answer: 'Notre équipe de modération est disponible 24/7. Signalez immédiatement tout comportement suspect via le bouton de signalement. Nous agissons en moins de 2h.'
    },
    {
      question: 'Comment fonctionne l\'algorithme de matching ?',
      answer: 'Notre IA analyse plus de 50 critères de compatibilité : fantasmes, limites, disponibilités, localisation. Le taux de réussite est de 95% pour des rencontres réussies.'
    }
  ]

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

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
            Questions Fréquentes
          </h2>
          <p className="text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
            Tout ce que vous devez savoir sur notre plateforme
          </p>
        </div>

        <div className="max-w-4xl mx-auto mb-16">
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-gray-800/40 backdrop-blur-sm rounded-2xl border border-gray-700/50 overflow-hidden">
                <button
                  className="w-full px-8 py-6 text-left flex items-center justify-between hover:bg-gray-800/60 transition-all duration-300"
                  onClick={() => toggleFAQ(index)}
                >
                  <h3 className="text-lg font-semibold text-white pr-4">
                    {faq.question}
                  </h3>
                  {openIndex === index ? (
                    <ChevronUp className="w-6 h-6 text-gray-400 flex-shrink-0" />
                  ) : (
                    <ChevronDown className="w-6 h-6 text-gray-400 flex-shrink-0" />
                  )}
                </button>
                
                {openIndex === index && (
                  <div className="px-8 pb-6">
                    <p className="text-gray-300 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center">
          <div className="bg-gray-800/40 backdrop-blur-sm rounded-2xl p-10 max-w-3xl mx-auto border border-gray-700/50 shadow-xl">
            <h3 className="text-2xl font-bold text-white mb-6">
              D'autres questions ?
            </h3>
            <p className="text-gray-300 mb-8 leading-relaxed max-w-2xl mx-auto">
              Notre équipe support est disponible 24/7 pour répondre à toutes vos questions
            </p>
            <button className="btn-primary text-lg px-8 py-4 group">
              <span className="flex items-center space-x-3">
                <span>Contacter le support</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default FAQ
