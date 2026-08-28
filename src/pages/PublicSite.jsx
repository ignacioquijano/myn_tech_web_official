import TopBar from '../components/TopBar'
import Header from '../components/Header'
import Hero from '../components/Hero'
import CombosSection from '../components/CombosSection'
import ProductsSection from '../components/ProductsSection'
import About from '../components/About'
import Footer from '../components/Footer'
import WhatsappFab from '../components/WhatsappFab'

export default function PublicSite() {
  return (
    <div className="min-h-screen bg-bg text-text">
      <TopBar />
      <Header />
      <main>
        <Hero />
        <CombosSection />
        <ProductsSection />
        <About />
      </main>
      <Footer />
      <WhatsappFab />
    </div>
  )
}
