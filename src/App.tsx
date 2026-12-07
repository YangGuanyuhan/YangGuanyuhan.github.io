import Header from '@/components/navigation/Header'
import Hero from '@/components/sections/Hero/Hero'
import About from '@/components/sections/About/About'
import Skills from '@/components/sections/Skills/Skills'
import Projects from '@/components/sections/Projects/Projects'
import Contact from '@/components/sections/Contact/Contact'
import Footer from '@/components/Footer/Footer'
import Experience from '@/components/sections/Experience/Experience'
import Gallery from '@/components/sections/Gallery/Gallery'
import { useLanguage } from '@/context/LanguageContext'

export default function App() {
  const { copy } = useLanguage()
  return (
    <>
      <a className="skip-link" href="#main">
        {copy.skip}
      </a>
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Projects />
        <Experience />
        <About />
        <Skills />
        <Gallery />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
