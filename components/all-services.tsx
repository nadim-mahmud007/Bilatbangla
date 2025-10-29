import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { GraduationCap, Award as IdCard, FileCheck, BookOpen, Car, Utensils, Printer } from "lucide-react"

const allServices = [
  {
    icon: GraduationCap,
    title: "UK University Support",
    description: "Guidance and assistance for university applications and admissions",
  },
  {
    icon: IdCard,
    title: "Bangladeshi NID",
    description: "National ID card application and renewal services",
  },
  {
    icon: FileCheck,
    title: "Birth Certificate",
    description: "Bangladeshi birth certificate processing and documentation",
  },
  {
    icon: BookOpen,
    title: "ESOL & Life in UK",
    description: "Support for English language tests and Life in the UK preparation",
  },
  {
    icon: Car,
    title: "SERU Course",
    description: "Uber and Bolt driver training and certification support",
  },
  {
    icon: Utensils,
    title: "Food Hygiene Training",
    description: "Food hygiene and safety certification courses",
  },
  {
    icon: Printer,
    title: "Photocopy & Scanning",
    description: "Professional document copying and scanning services",
  },
]

export function AllServices() {
  return (
    <section id="services" className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Complete Range of Services</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">Everything you need under one roof</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {allServices.map((service, index) => (
            <Card key={index} className="hover:shadow-md transition-shadow">
              <CardHeader>
                <div className="flex items-start gap-4">
                  <div className="p-2 rounded-lg bg-primary/10 text-primary">
                    <service.icon className="h-6 w-6" />
                  </div>
                  <div className="flex-1">
                    <CardTitle className="text-lg">{service.title}</CardTitle>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">{service.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
