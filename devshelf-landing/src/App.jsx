import { useState, useEffect } from 'react'
import Hero from './components/Hero'
import ProductShowcase from './components/ProductShowcase'
import Footer from './components/Footer'

function App() {
  const [dark, setDark] = useState(true)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
  }, [dark])

  return (
    <div className="min-h-screen text-[var(--text)] transition-colors duration-500">
      <Hero dark={dark} setDark={setDark} />
      <ProductShowcase />
      <Footer />
    </div>
  )
}

export default App