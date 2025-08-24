import Header from '@/components/Header'
import Hero from '@/components/Hero'
import Features from '@/components/Features'
import Statistics from '@/components/Statistics'
import Practices from '@/components/Practices'
import Locations from '@/components/Locations'
import Testimonials from '@/components/Testimonials'
import FAQ from '@/components/FAQ'
import CTA from '@/components/CTA'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <Features />
      <Statistics />
      <Practices />
      <Locations />
      <Testimonials />
      <FAQ />
      <CTA />
      <Footer />
    </main>
  )
}
