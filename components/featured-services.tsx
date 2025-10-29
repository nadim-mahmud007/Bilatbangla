import { Card, CardContent } from "@/components/ui/card"
import { Plane, FileText, Send, Globe } from "lucide-react"

const featuredServices = [
  {
    icon: Send,
    title: "Money Transfer",
    description: "Fast and secure money transfer to Bangladesh with competitive rates",
    color: "text-primary",
  },
  {
    icon: Plane,
    title: "Hajj & Umrah Packages",
    description: "Complete Hajj and Umrah packages with visa, accommodation, and guidance",
    color: "text-accent",
  },
  {
    icon: FileText,
    title: "Passport Services",
    description: "New and renewal Bangladeshi passport services with expert assistance",
    color: "text-secondary",
  },
  {
    icon: Globe,
    title: "No Visa Support",
    description: "Professional support for NO visa requirements and documentation",
    color: "text-primary",
  },
]

export function FeaturedServices() {
  return (
    <section className="py-16 md:py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Our Most Popular Services</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Trusted by thousands in the London Bangladeshi community
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredServices.map((service, index) => (
            <Card key={index} className="border-2 hover:border-primary transition-all hover:shadow-lg">
              <CardContent className="p-6">
                <div className={`inline-flex p-3 rounded-lg bg-muted mb-4 ${service.color}`}>
                  <service.icon className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{service.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{service.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
