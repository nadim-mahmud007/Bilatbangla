import { Button } from "@/components/ui/button"
import { Phone, MapPin } from "lucide-react"

export function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-secondary via-secondary/95 to-primary py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl">
          <div className="inline-block mb-4 px-4 py-2 bg-accent/20 rounded-full">
            <p className="text-sm font-medium text-accent-foreground">Trusted Since 2010</p>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 text-balance">
            Your Trusted Partner for Money Transfer & Travel Services
          </h1>
          <p className="text-lg md:text-xl text-white/90 mb-8 leading-relaxed">
            Serving the Bangladeshi community in London with reliable money transfer, Hajj packages, passport services,
            and comprehensive travel support.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
              <a href="tel:+447864327790">
                <Phone className="mr-2 h-5 w-5" />
                Call +44 7864 327790
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="bg-white/10 border-white/20 text-white hover:bg-white/20"
            >
              <a href="#services">View Services</a>
            </Button>
          </div>
          <div className="mt-8 flex items-center gap-2 text-white/80">
            <MapPin className="h-5 w-5" />
            <p className="text-sm">Unit-2, 211 Ilford Lane, Ilford, IG1 2RU</p>
          </div>
        </div>
      </div>
    </section>
  )
}
