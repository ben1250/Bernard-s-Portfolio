import Hero from '../components/sections/Hero'
import About from '../components/sections/About'
import Education from '../components/sections/Education'
import Certifications from '../components/sections/Certifications'
import Contact from '../components/sections/Contact'

export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <Education />
      <Certifications />
      <Contact />
    </main>
  )
}
