import Nav from '@/components/site/Nav'
import Hero from '@/components/site/Hero'
import TemplateShowcase from '@/components/site/TemplateShowcase'
import Testimonials from '@/components/site/Testimonials'
import Story from '@/components/site/Story'
import VideoShowcase from '@/components/site/VideoShowcase'
import Features from '@/components/site/Features'
import DashboardShowcase from '@/components/site/DashboardShowcase'
import Setup from '@/components/site/Setup'
import Pricing from '@/components/site/Pricing'
import FAQ from '@/components/site/FAQ'
import Demo from '@/components/site/Demo'
import Footer from '@/components/site/Footer'

// Section backgrounds alternate cream → forest → mint → cream → sage → gold →
// forest so each scene reads as its own chapter while scrolling.
//
// Testimonials render only real quotes from TESTIMONIALS in lib/site.ts;
// with none, the section is hidden in production.
export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Story />
        <VideoShowcase />
        <Features />
        <DashboardShowcase />
        <TemplateShowcase />
        <Testimonials />
        <Setup />
        <Pricing />
        <FAQ />
        <Demo />
      </main>
      <Footer />
    </>
  )
}
