import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { AirlinesCarousel } from "@/components/airlines-carousel"
import { CurrencyConverter } from "@/components/currency-converter"
import { FeaturedServices } from "@/components/featured-services"
import { AllServices } from "@/components/all-services"
import { About } from "@/components/about"
import { Contact } from "@/components/contact"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <AirlinesCarousel />
        <CurrencyConverter />
        <FeaturedServices />
        <AllServices />
        <About />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
