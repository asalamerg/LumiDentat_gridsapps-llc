"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Check, ArrowRight } from "lucide-react"
import { cn } from "@/lib/utils"

const pricingPlans = [
  {
    name: "Basic Check-up",
    description: "Essential dental examination and cleaning for maintaining oral health.",
    price: 75,
    unit: "per visit",
    features: [
      "Comprehensive oral exam",
      "Professional teeth cleaning",
      "Digital X-rays",
      "Oral cancer screening",
      "Treatment recommendations",
    ],
    cta: "Book Now",
    popular: false,
  },
  {
    name: "Complete Care",
    description: "Comprehensive dental care package for individuals and families.",
    price: 199,
    unit: "per visit",
    features: [
      "Everything in Basic Check-up",
      "Deep cleaning (if needed)",
      "Fluoride treatment",
      "Gum disease screening",
      "Personalized care plan",
      "Priority scheduling",
    ],
    cta: "Book Now",
    popular: true,
  },
  {
    name: "Premium Smile",
    description: "All-inclusive package with cosmetic and restorative options.",
    price: 399,
    unit: "per visit",
    features: [
      "Everything in Complete Care",
      "Teeth whitening session",
      "Cosmetic consultation",
      "Emergency priority access",
      "Extended warranty on treatments",
      "VIP lounge access",
    ],
    cta: "Book Now",
    popular: false,
  },
]

const treatmentPrices = [
  { name: "Teeth Whitening", price: "From $299", category: "Cosmetic" },
  { name: "Dental Implant (single)", price: "From $1,500", category: "Restorative" },
  { name: "Invisalign Treatment", price: "From $3,500", category: "Orthodontics" },
  { name: "Root Canal", price: "From $700", category: "Restorative" },
  { name: "Dental Crown", price: "From $800", category: "Restorative" },
  { name: "Veneers (per tooth)", price: "From $900", category: "Cosmetic" },
]

export function PricingSection() {
  return (
    <section className="bg-secondary/30 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <div className="inline-flex items-center rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
            Pricing
          </div>
          <h2 className="mt-4 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Transparent & Affordable Pricing
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            We believe in transparent pricing with no hidden fees. Choose the plan that works best for you.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {pricingPlans.map((plan) => (
            <Card 
              key={plan.name} 
              className={cn(
                "relative flex flex-col",
                plan.popular && "border-primary shadow-lg"
              )}
            >
              {plan.popular && (
                <Badge className="absolute -top-3 left-1/2 -translate-x-1/2">
                  Most Popular
                </Badge>
              )}
              <CardHeader>
                <CardTitle>{plan.name}</CardTitle>
                <CardDescription>{plan.description}</CardDescription>
                <div className="mt-4">
                  <span className="text-4xl font-bold text-foreground">${plan.price}</span>
                  <span className="text-muted-foreground"> {plan.unit}</span>
                </div>
              </CardHeader>
              <CardContent className="flex-1">
                <ul className="space-y-3">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <Check className="h-5 w-5 shrink-0 text-primary" />
                      <span className="text-sm text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <Button 
                  className="w-full" 
                  variant={plan.popular ? "default" : "outline"}
                  asChild
                >
                  <Link href="/booking">{plan.cta}</Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        {/* Treatment Prices Table */}
        <div className="mt-16">
          <h3 className="text-center text-xl font-semibold text-foreground">Individual Treatment Prices</h3>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {treatmentPrices.map((treatment) => (
              <div 
                key={treatment.name}
                className="flex items-center justify-between rounded-lg border border-border bg-background p-4"
              >
                <div>
                  <div className="font-medium text-foreground">{treatment.name}</div>
                  <Badge variant="secondary" className="mt-1">{treatment.category}</Badge>
                </div>
                <div className="text-lg font-semibold text-primary">{treatment.price}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 text-center">
          <p className="text-sm text-muted-foreground">
            * Prices may vary based on individual treatment needs. Insurance accepted.
          </p>
          <Button variant="link" asChild>
            <Link href="/calculator">
              Use our Treatment Cost Calculator
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
