import Layout from './components/layout/Layout'
import Hero from './components/sections/Hero'
import Menu from './components/sections/Menu'
import About from './components/sections/About'
import Gallery from './components/sections/Gallery'
import Events from './components/sections/Events'
import Testimonials from './components/sections/Testimonials'
import Contact from './components/sections/Contact'

function App() {
  return (
    <Layout>
      <Hero />
      <Menu />
      <About />
      <Gallery />
      <Events />
      <Testimonials />
      <Contact />
    </Layout>
  )
}

export default App
