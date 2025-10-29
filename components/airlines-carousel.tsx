"use client"

import { useEffect, useRef } from "react"

const airlines = [
  { name: "British Airways", logo: "/british-airways-logo.png" },
  { name: "Emirates", logo: "/emirates-airlines-logo.jpg" },
  { name: "Qatar Airways", logo: "/qatar-airways-logo.png" },
  { name: "Biman Bangladesh Airlines", logo: "/biman-bangladesh-airlines-logo.jpg" },
  { name: "Turkish Airlines", logo: "/turkish-airlines-logo.png" },
]

export function AirlinesCarousel() {
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const scrollContainer = scrollRef.current
    if (!scrollContainer) return

    let scrollAmount = 0
    const scrollStep = 1
    const scrollInterval = 30

    const scroll = () => {
      if (scrollContainer) {
        scrollAmount += scrollStep
        scrollContainer.scrollLeft = scrollAmount

        // Reset scroll when reaching the end
        if (scrollAmount >= scrollContainer.scrollWidth / 2) {
          scrollAmount = 0
        }
      }
    }

    const interval = setInterval(scroll, scrollInterval)

    return () => clearInterval(interval)
  }, [])

  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-foreground">We Book Flights With</h2>

        <div className="relative overflow-hidden">
          <div ref={scrollRef} className="flex gap-12 overflow-x-hidden" style={{ scrollBehavior: "auto" }}>
            {/* Duplicate airlines for seamless loop */}
            {[...airlines, ...airlines, ...airlines].map((airline, index) => (
              <div
                key={`${airline.name}-${index}`}
                className="flex-shrink-0 flex items-center justify-center bg-white rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow"
                style={{ minWidth: "200px", height: "120px" }}
              >
                <img
                  src={airline.logo || "/placeholder.svg"}
                  alt={airline.name}
                  className="max-w-full max-h-full object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
