import { Card, CardContent } from "@/components/ui/card"
import { Shield, Users, Clock, Award } from "lucide-react"

const features = [
  {
    icon: Shield,
    title: "Trusted & Secure",
    description: "Licensed and regulated services you can rely on",
  },
  {
    icon: Users,
    title: "Expert Team",
    description: "Experienced professionals who understand your needs",
  },
  {
    icon: Clock,
    title: "Fast Service",
    description: "Quick processing and efficient handling of all requests",
  },
  {
    icon: Award,
    title: "Best Rates",
    description: "Competitive pricing on all our services",
  },
]

export function About() {
  return (
    <section id="about" className="py-16 md:py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Why Choose Bilat Bangla?</h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            We are a trusted London-based agency dedicated to serving the Bangladeshi community with comprehensive money
            transfer and travel services. Our commitment is to provide reliable, efficient, and affordable solutions for
            all your needs.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <Card key={index} className="text-center border-2">
              <CardContent className="p-6">
                <div className="inline-flex p-4 rounded-full bg-primary/10 text-primary mb-4">
                  <feature.icon className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
