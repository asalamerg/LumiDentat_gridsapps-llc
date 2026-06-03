"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Badge } from "@/components/ui/badge"
import { Calculator, ArrowRight, Info } from "lucide-react"

const treatments = [
  { id: "checkup", name: "Dental Check-up & X-rays", basePrice: 125, category: "Preventive" },
  { id: "cleaning", name: "Professional Teeth Cleaning", basePrice: 100, category: "Preventive" },
  { id: "deepCleaning", name: "Deep Cleaning (per quadrant)", basePrice: 250, category: "Preventive" },
  { id: "filling-small", name: "Dental Filling (Small)", basePrice: 150, category: "Restorative" },
  { id: "filling-large", name: "Dental Filling (Large)", basePrice: 250, category: "Restorative" },
  { id: "crown", name: "Dental Crown", basePrice: 1100, category: "Restorative" },
  { id: "rootCanal", name: "Root Canal Treatment", basePrice: 850, category: "Restorative" },
  { id: "extraction-simple", name: "Tooth Extraction (Simple)", basePrice: 175, category: "Surgery" },
  { id: "extraction-surgical", name: "Tooth Extraction (Surgical)", basePrice: 350, category: "Surgery" },
  { id: "wisdomTeeth", name: "Wisdom Teeth Removal", basePrice: 500, category: "Surgery" },
  { id: "implant", name: "Dental Implant (Single)", basePrice: 2500, category: "Implants" },
  { id: "whitening", name: "Professional Teeth Whitening", basePrice: 400, category: "Cosmetic" },
  { id: "veneer", name: "Porcelain Veneer (per tooth)", basePrice: 1200, category: "Cosmetic" },
  { id: "bonding", name: "Dental Bonding (per tooth)", basePrice: 350, category: "Cosmetic" },
  { id: "invisalign", name: "Invisalign Treatment", basePrice: 5000, category: "Orthodontics" },
  { id: "braces", name: "Traditional Braces", basePrice: 4000, category: "Orthodontics" },
]

const insurancePlans = [
  { id: "none", name: "No Insurance", coveragePercent: 0 },
  { id: "basic", name: "Basic Plan (50% coverage)", coveragePercent: 50 },
  { id: "standard", name: "Standard Plan (70% coverage)", coveragePercent: 70 },
  { id: "premium", name: "Premium Plan (80% coverage)", coveragePercent: 80 },
]

export default function CalculatorPage() {
  const [selectedTreatments, setSelectedTreatments] = useState<string[]>([])
  const [selectedInsurance, setSelectedInsurance] = useState("none")
  const [quantities, setQuantities] = useState<Record<string, number>>({})

  const toggleTreatment = (treatmentId: string) => {
    setSelectedTreatments((prev) => {
      if (prev.includes(treatmentId)) {
        const { [treatmentId]: removed, ...rest } = quantities
        setQuantities(rest)
        return prev.filter((id) => id !== treatmentId)
      } else {
        setQuantities((prev) => ({ ...prev, [treatmentId]: 1 }))
        return [...prev, treatmentId]
      }
    })
  }

  const updateQuantity = (treatmentId: string, qty: number) => {
    setQuantities((prev) => ({ ...prev, [treatmentId]: qty }))
  }

  const calculateTotal = () => {
    const subtotal = selectedTreatments.reduce((total, treatmentId) => {
      const treatment = treatments.find((t) => t.id === treatmentId)
      const qty = quantities[treatmentId] || 1
      return total + (treatment?.basePrice || 0) * qty
    }, 0)

    const insurance = insurancePlans.find((p) => p.id === selectedInsurance)
    const coveragePercent = insurance?.coveragePercent || 0
    const insuranceCoverage = (subtotal * coveragePercent) / 100
    const patientResponsibility = subtotal - insuranceCoverage

    return {
      subtotal,
      insuranceCoverage,
      patientResponsibility,
    }
  }

  const totals = calculateTotal()
  const categories = [...new Set(treatments.map((t) => t.category))]

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <section className="bg-gradient-to-b from-secondary/50 to-background py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="inline-flex items-center rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
              <Calculator className="mr-2 h-4 w-4" />
              Cost Calculator
            </div>
            <h1 className="mt-4 text-balance text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
              Treatment Cost Calculator
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
              Get an estimate of your dental treatment costs. Select your treatments and insurance plan
              to see your estimated out-of-pocket expenses.
            </p>
          </div>
        </div>
      </section>

      {/* Calculator */}
      <section className="py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-3">
            {/* Treatment Selection */}
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle>Select Treatments</CardTitle>
                  <CardDescription>
                    Choose the treatments you need to get a cost estimate
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-8">
                    {categories.map((category) => (
                      <div key={category}>
                        <h3 className="mb-4 text-lg font-semibold text-foreground">{category}</h3>
                        <div className="space-y-3">
                          {treatments
                            .filter((t) => t.category === category)
                            .map((treatment) => (
                              <div
                                key={treatment.id}
                                className={`flex items-center justify-between rounded-lg border p-4 transition-colors ${
                                  selectedTreatments.includes(treatment.id)
                                    ? "border-primary bg-primary/5"
                                    : "border-border hover:border-primary/50"
                                }`}
                              >
                                <div className="flex items-center gap-3">
                                  <Checkbox
                                    id={treatment.id}
                                    checked={selectedTreatments.includes(treatment.id)}
                                    onCheckedChange={() => toggleTreatment(treatment.id)}
                                  />
                                  <div>
                                    <Label htmlFor={treatment.id} className="cursor-pointer font-medium">
                                      {treatment.name}
                                    </Label>
                                    <p className="text-sm text-primary">${treatment.basePrice}</p>
                                  </div>
                                </div>
                                {selectedTreatments.includes(treatment.id) && (
                                  <Select
                                    value={String(quantities[treatment.id] || 1)}
                                    onValueChange={(value) =>
                                      updateQuantity(treatment.id, parseInt(value))
                                    }
                                  >
                                    <SelectTrigger className="w-20">
                                      <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                      {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
                                        <SelectItem key={num} value={String(num)}>
                                          {num}
                                        </SelectItem>
                                      ))}
                                    </SelectContent>
                                  </Select>
                                )}
                              </div>
                            ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Cost Summary */}
            <div className="lg:col-span-1">
              <div className="sticky top-24 space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Insurance Plan</CardTitle>
                    <CardDescription>
                      Select your insurance for accurate estimates
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Select value={selectedInsurance} onValueChange={setSelectedInsurance}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {insurancePlans.map((plan) => (
                          <SelectItem key={plan.id} value={plan.id}>
                            {plan.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </CardContent>
                </Card>

                <Card className="border-primary">
                  <CardHeader>
                    <CardTitle>Cost Summary</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {selectedTreatments.length > 0 ? (
                        <>
                          <div className="space-y-2">
                            {selectedTreatments.map((treatmentId) => {
                              const treatment = treatments.find((t) => t.id === treatmentId)
                              const qty = quantities[treatmentId] || 1
                              return (
                                <div key={treatmentId} className="flex justify-between text-sm">
                                  <span className="text-muted-foreground">
                                    {treatment?.name} {qty > 1 && `x${qty}`}
                                  </span>
                                  <span className="text-foreground">
                                    ${((treatment?.basePrice || 0) * qty).toLocaleString()}
                                  </span>
                                </div>
                              )
                            })}
                          </div>

                          <div className="border-t pt-4 space-y-2">
                            <div className="flex justify-between text-sm">
                              <span className="text-muted-foreground">Subtotal</span>
                              <span className="text-foreground">
                                ${totals.subtotal.toLocaleString()}
                              </span>
                            </div>
                            {totals.insuranceCoverage > 0 && (
                              <div className="flex justify-between text-sm text-green-600">
                                <span>Insurance Coverage</span>
                                <span>-${totals.insuranceCoverage.toLocaleString()}</span>
                              </div>
                            )}
                            <div className="flex justify-between border-t pt-2 text-lg font-semibold">
                              <span>Your Estimated Cost</span>
                              <span className="text-primary">
                                ${totals.patientResponsibility.toLocaleString()}
                              </span>
                            </div>
                          </div>
                        </>
                      ) : (
                        <p className="text-center text-sm text-muted-foreground">
                          Select treatments to see cost estimate
                        </p>
                      )}
                    </div>

                    <div className="mt-6">
  <Button 
    className="w-full" 
    asChild
    disabled={selectedTreatments.length === 0}
  >
    <Link 
      href={`/booking?service=${selectedTreatments[0] || ''}`}
    >
      Book Appointment
      <ArrowRight className="ml-2 h-4 w-4" />
    </Link>
  </Button>
  
  {selectedTreatments.length > 1 && (
    <p className="mt-2 text-center text-xs text-muted-foreground">
      Only the first selected treatment will be pre-filled
    </p>
  )}
</div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-4">
                    <div className="flex gap-3">
                      <Info className="h-5 w-5 shrink-0 text-primary" />
                      <div className="text-sm text-muted-foreground">
                        <p className="font-medium text-foreground">Disclaimer</p>
                        <p className="mt-1">
                          These are estimated costs and may vary based on your specific treatment
                          needs. Final costs will be determined after consultation and may be
                          affected by your insurance coverage limits and deductibles.
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-primary-foreground">
              Ready to Get Started?
            </h2>
            <p className="mx-auto mt-2 max-w-xl text-primary-foreground/80">
              Schedule a consultation for a personalized treatment plan and accurate pricing.
            </p>
            <Button size="lg" variant="secondary" className="mt-6" asChild>
              <Link href="/booking">
                Schedule Consultation
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
