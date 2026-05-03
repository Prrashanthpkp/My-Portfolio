import { useState, useEffect } from 'react'
import Loader from './components/Loader/Loader'
import Cursor from './components/Cursor/Cursor'
import Navbar from './components/Navbar/Navbar'
import Ticker from './components/Ticker/Ticker'
import Hero from './components/Hero/Hero'
import About from './components/About/About'
import Projects from './components/Projects/Projects'
import Achievements from './components/Achievements/Achievements'
import Contact from './components/Contact/Contact'
import Footer from './components/Footer/Footer'

function App() {
const [loading, setLoading] = useState(true) // ← always start as true

const handleLoaderComplete = () => {
  setLoading(false) // ← just hide it, no storage needed
}

  return (
    <>
      {loading && <Loader onComplete={handleLoaderComplete} />}
      <Cursor />
      <Navbar />
      <Ticker />
      <main>
        <Hero />
        <About />
        <Projects />
        <Achievements />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default App
