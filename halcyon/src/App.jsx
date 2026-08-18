import Nav from './components/Nav'
import Hero from './components/Hero'
import ProductDemo from './components/ProductDemo'
import HowItWorks from './components/HowItWorks'
import Footer from './components/Footer'
import Egg from './components/Egg'
import { useTheme } from './hooks/useTheme'
import { useKonami } from './hooks/useKonami'

function App() {
  const { theme, toggleTheme } = useTheme()
  const eggVisible = useKonami()

  return (
    <>
      <Nav theme={theme} toggleTheme={toggleTheme} />
      <Hero />
      <ProductDemo />
      <HowItWorks />
      <Footer />
      <Egg visible={eggVisible} />
    </>
  )
}

export default App