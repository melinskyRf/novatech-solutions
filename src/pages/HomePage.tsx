import { Hero } from '@/components/home/Hero'
import { Services } from '@/components/home/Services'
import { About } from '@/components/home/About'
import { Pricing } from '@/components/home/Pricing'
import { Contact } from '@/components/home/Contact'

export function HomePage() {
  return (
    <>
      <Hero />
      <Services />
      <About />
      <Pricing />
      <Contact />
    </>
  )
}
