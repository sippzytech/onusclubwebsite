import Nav from '@/components/site/Nav'
import Hero from '@/components/site/Hero'
import { BusinessMarquee } from '@/components/site/Marquees'
import TemplateShowcase from '@/components/site/TemplateShowcase'
import Story from '@/components/site/Story'
import VideoShowcase from '@/components/site/VideoShowcase'
import Features from '@/components/site/Features'
import Setup from '@/components/site/Setup'
import Pricing from '@/components/site/Pricing'
import FAQ from '@/components/site/FAQ'
import Demo from '@/components/site/Demo'
import Footer from '@/components/site/Footer'

// Section backgrounds alternate cream → forest → mint → cream → sage → gold →
// forest so each scene reads as its own chapter while scrolling.
//
// Testimonials stay out until there are real customers to quote, with real
// names, given with permission (see the note in the previous page.tsx).
export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <BusinessMarquee />
        <Story />
        <VideoShowcase />
        <Features />
        <TemplateShowcase />
        <Setup />
        <Pricing />
        <FAQ />
        <Demo />
      </main>
      <Footer />
    </>
  )
}
