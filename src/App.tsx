import Navbar from './components/Navbar'
import Hero from './components/Hero'
import ServiceCategories from './components/ServiceCategories'
import WhyChooseUs from './components/WhyChooseUs'
import HowItWorks from './components/HowItWorks'
import ContactSection from './components/ContactSection'
import Footer from './components/Footer'
import FloatingWhatsApp from './components/FloatingWhatsApp'
export default function App() {
  return (<>
    <Navbar />
    <main><Hero /><ServiceCategories /><WhyChooseUs /><HowItWorks /><ContactSection /></main>
    <Footer />
    <FloatingWhatsApp />
  </>)
}
