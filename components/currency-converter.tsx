"use client"

import { useState, useEffect } from "react"
import { ArrowRight, RefreshCw } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

interface ExchangeRates {
  GBP: number
  USD: number
  EUR: number
}

export function CurrencyConverter() {
  const [rates, setRates] = useState<ExchangeRates | null>(null)
  const [loading, setLoading] = useState(true)
  const [amount, setAmount] = useState<string>("100")
  const [selectedCurrency, setSelectedCurrency] = useState<"GBP" | "USD" | "EUR">("GBP")

  const fetchRates = async () => {
    setLoading(true)
    try {
      // Using exchangerate-api.io free tier
      const response = await fetch("https://api.exchangerate-api.com/v4/latest/BDT")
      const data = await response.json()

      // Convert to BDT rates (inverse since API gives rates from BDT)
      setRates({
        GBP: 1 / data.rates.GBP,
        USD: 1 / data.rates.USD,
        EUR: 1 / data.rates.EUR,
      })
    } catch (error) {
      console.error("Failed to fetch rates:", error)
      // Fallback rates if API fails
      setRates({
        GBP: 107.5,
        USD: 85.0,
        EUR: 92.0,
      })
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchRates()
  }, [])

  const calculateConversion = (currency: "GBP" | "USD" | "EUR") => {
    if (!rates || !amount) return "0.00"
    const numAmount = Number.parseFloat(amount)
    if (isNaN(numAmount)) return "0.00"
    return (numAmount * rates[currency]).toFixed(2)
  }

  const currencies = [
    { code: "GBP" as const, name: "British Pound", symbol: "£", flag: "🇬🇧" },
    { code: "USD" as const, name: "US Dollar", symbol: "$", flag: "🇺🇸" },
    { code: "EUR" as const, name: "Euro", symbol: "€", flag: "🇪🇺" },
  ]

  return (
    <section className="py-16 bg-accent/5">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">Live Currency Exchange Rates</h2>
            <p className="text-muted-foreground text-lg">Check real-time rates and calculate your transfer amount</p>
          </div>

          {/* Calculator */}
          <div className="bg-card rounded-2xl shadow-lg p-8 mb-8 border border-border">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold text-foreground">Currency Calculator</h3>
              <Button
                variant="outline"
                size="sm"
                onClick={fetchRates}
                disabled={loading}
                className="gap-2 bg-transparent"
              >
                <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
                Refresh
              </Button>
            </div>

            <div className="grid md:grid-cols-3 gap-4 mb-6">
              {currencies.map((currency) => (
                <button
                  key={currency.code}
                  onClick={() => setSelectedCurrency(currency.code)}
                  className={`p-4 rounded-lg border-2 transition-all ${
                    selectedCurrency === currency.code
                      ? "border-primary bg-primary/5"
                      : "border-border hover:border-primary/50"
                  }`}
                >
                  <div className="text-2xl mb-2">{currency.flag}</div>
                  <div className="font-semibold text-foreground">{currency.code}</div>
                  <div className="text-sm text-muted-foreground">{currency.name}</div>
                </button>
              ))}
            </div>

            <div className="grid md:grid-cols-[1fr,auto,1fr] gap-4 items-center">
              <div>
                <label className="block text-sm font-medium mb-2 text-foreground">You Send</label>
                <div className="relative">
                  <Input
                    type="number"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="text-lg h-12 pr-12"
                    placeholder="100"
                  />
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground font-medium">
                    {currencies.find((c) => c.code === selectedCurrency)?.symbol}
                  </span>
                </div>
              </div>

              <ArrowRight className="h-6 w-6 text-primary hidden md:block mt-6" />

              <div>
                <label className="block text-sm font-medium mb-2 text-foreground">They Receive</label>
                <div className="relative">
                  <Input
                    type="text"
                    value={calculateConversion(selectedCurrency)}
                    readOnly
                    className="text-lg h-12 pr-12 bg-muted font-semibold"
                  />
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground font-medium">৳</span>
                </div>
              </div>
            </div>

            {rates && (
              <div className="mt-4 text-center text-sm text-muted-foreground">
                Rate: 1 {selectedCurrency} = ৳{rates[selectedCurrency].toFixed(2)} BDT
              </div>
            )}
          </div>

          {/* Rate Cards */}
          <div className="grid md:grid-cols-3 gap-6">
            {currencies.map((currency) => (
              <div
                key={currency.code}
                className={`bg-card rounded-xl p-6 border-2 transition-all ${
                  currency.code === "GBP" ? "border-primary shadow-lg scale-105" : "border-border"
                }`}
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="text-3xl">{currency.flag}</div>
                  {currency.code === "GBP" && (
                    <span className="text-xs font-semibold text-primary bg-primary/10 px-2 py-1 rounded">POPULAR</span>
                  )}
                </div>
                <div className="text-lg font-semibold text-foreground mb-1">{currency.code} to BDT</div>
                <div className="text-3xl font-bold text-primary mb-2">
                  {loading ? (
                    <span className="text-muted-foreground">...</span>
                  ) : (
                    `৳${rates?.[currency.code].toFixed(2)}`
                  )}
                </div>
                <div className="text-sm text-muted-foreground">Per 1 {currency.symbol}</div>
              </div>
            ))}
          </div>

          <div className="mt-8 text-center">
            <p className="text-sm text-muted-foreground">
              Rates are updated in real-time. Contact us for the best transfer rates.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
