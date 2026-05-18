'use client'

import { useLenis } from '@/lib/useLenis'
import Navigation from '@/components/Navigation'
import Hero from '@/components/Hero'
import Philosophy from '@/components/Philosophy'
import Thesis from '@/components/Thesis'
import Portfolio from '@/components/Portfolio'
import Advantage from '@/components/Advantage'
import Team from '@/components/Team'
import Blog from '@/components/Blog'
import Resources from '@/components/Resources'
import FAQ from '@/components/FAQ'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'

export default function Home() {
  useLenis()

  return (
    <main className="grain">
      <Navigation />
      <Hero />
      <Philosophy />
      <Thesis />
      <Portfolio />
      <Advantage />
      <Team />
      <Blog />
      <Resources />
      <FAQ />
      <Contact />
      <Footer />
    </main>
  )
}
