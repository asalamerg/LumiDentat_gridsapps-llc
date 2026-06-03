import Link from "next/link"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Check, ArrowRight, Phone, HelpCircle } from "lucide-react"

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
      "Oral hygiene tips",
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
      "10% off additional treatments",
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
      "Complimentary take-home kit",
      "20% off additional treatments",
    ],
    cta: "Book Now",
    popular: false,
  },
]

const treatmentCategories = [
  {
    category: "Preventive Care",
    treatments: [
      { name: "Dental Exam", price: "$75" },
      { name: "Professional Cleaning", price: "$100" },
      { name: "Dental X-rays", price: "$50 - $150" },
      { name: "Fluoride Treatment", price: "$30 - $50" },
      { name: "Dental Sealants", price: "$40 - $60/tooth" },
    ],
  },
  {
    category: "Restorative",
    treatments: [
      { name: "Dental Fillings", price: "$150 - $300" },
      { name: "Dental Crown", price: "$800 - $1,500" },
      { name: "Root Canal", price: "$700 - $1,200" },
      { name: "Dental Bridge", price: "$1,500 - $3,500" },
      { name: "Tooth Extraction", price: "$150 - $350" },
    ],
  },
  {
    category: "Cosmetic",
    treatments: [
      { name: "Teeth Whitening", price: "$299 - $600" },
      { name: "Porcelain Veneers", price: "$900 - $1,500/tooth" },
      { name: "Dental Bonding", price: "$200 - $500/tooth" },
      { name: "Gum Contouring", price: "$300 - $800" },
      { name: "Smile Makeover", price: "Custom pricing" },
    ],
  },
  {
    category: "Orthodontics",
    treatments: [
      { name: "Traditional Braces", price: "$3,000 - $5,000" },
      { name: "Ceramic Braces", price: "$4,000 - $6,000" },
      { name: "Invisalign", price: "$3,500 - $6,500" },
      { name: "Retainers", price: "$200 - $500" },
      { name: "Early Intervention", price: "$1,500 - $3,000" },
    ],
  },
  {
    category: "Implants & Surgery",
    treatments: [
      { name: "Single Dental Implant", price: "$1,500 - $3,000" },
      { name: "All-on-4 Implants", price: "$15,000 - $25,000" },
      { name: "Wisdom Teeth Removal", price: "$200 - $600" },
      { name: "Bone Grafting", price: "$500 - $2,000" },
      { name: "Sinus Lift", price: "$1,500 - $3,000" },
    ],
  },
  {
    category: "Emergency",
    treatments: [
      { name: "Emergency Exam", price: "$100 - $150" },
      { name: "Toothache Treatment", price: "$150 - $500" },
      { name: "Broken Tooth Repair", price: "$200 - $600" },
      { name: "Lost Filling/Crown", price: "$150 - $400" },
      { name: "Abscess Treatment", price: "$200 - $500" },
    ],
  },
]

const faqs = [
  {
    question: "Do you accept insurance?",
    answer: "Yes, we accept most major dental insurance plans. We also offer financing options for treatments not covered by insurance.",
  },
  {
    question: "What payment methods do you accept?",
    answer: "We accept cash, credit/debit cards, HSA/FSA accounts, and offer flexible payment plans through CareCredit.",
  },
  {
    question: "Are the prices final or estimates?",
    answer: "The prices listed are estimates. Your actual cost may vary based on the complexity of treatment and your insurance coverage.",
  },
  {
    question: "Do you offer discounts for uninsured patients?",
    answer: "Yes, we offer a 10-15% discount for uninsured patients who pay at the time of service.",
  },
]

export default function PricingPage() {
  return (
    <div className="bg-background">
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-secondary/50 to-background py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="inline-flex items-center rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
              Pricing
            </div>
            <h1 className="mt-4 text-balance text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
              Transparent & Affordable Pricing
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
              We believe in transparent pricing with no hidden fees. Choose the plan that works best
              for you or explore our individual treatment prices.
            </p>
          </div>
        </div>
      </section>

      {/* Pricing Plans */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-2xl font-bold text-foreground">Care Packages</h2>
          <p className="mx-auto mt-2 max-w-2xl text-center text-muted-foreground">
            Save with our bundled care packages designed for comprehensive dental health.
          </p>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {pricingPlans.map((plan) => (
              <Card 
                key={plan.name} 
                className={`relative flex flex-col ${plan.popular ? "border-primary shadow-lg" : ""}`}
              >
                {plan.popular && (
                  <Badge className="absolute -top-3 left-1/2 -translate-x-1/2">Most Popular</Badge>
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
                  <Button className="w-full" variant={plan.popular ? "default" : "outline"} asChild>
                    <Link href="/booking">{plan.cta}</Link>
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Treatment Prices */}
      <section className="bg-secondary/30 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-2xl font-bold text-foreground">Individual Treatment Prices</h2>
          <p className="mx-auto mt-2 max-w-2xl text-center text-muted-foreground">
            Explore our individual treatment options and their estimated costs.
          </p>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {treatmentCategories.map((category) => (
              <Card key={category.category}>
                <CardHeader>
                  <CardTitle className="text-lg">{category.category}</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {category.treatments.map((treatment) => (
                      <li key={treatment.name} className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">{treatment.name}</span>
                        <span className="text-sm font-medium text-foreground">{treatment.price}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-8 text-center">
            <Button variant="outline" asChild>
              <Link href="/calculator">
                Use Cost Calculator
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Insurance & Payment */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-2">
            <div>
              <h2 className="text-2xl font-bold text-foreground">Insurance & Payment Options</h2>
              <p className="mt-4 text-muted-foreground">
                We accept most major dental insurance plans and offer flexible payment options
                to make quality dental care accessible to everyone.
              </p>
              
              <div className="mt-6 space-y-4">
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Check className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-medium text-foreground">Insurance Accepted</h3>
                    <p className="text-sm text-muted-foreground">Delta Dental, Cigna, Aetna, MetLife, Guardian, and more</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Check className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-medium text-foreground">Flexible Payment Plans</h3>
                    <p className="text-sm text-muted-foreground">0% financing available through CareCredit</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Check className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-medium text-foreground">HSA/FSA Accepted</h3>
                    <p className="text-sm text-muted-foreground">Use your health savings for dental care</p>
                  </div>
                </div>
              </div>
            </div>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <HelpCircle className="h-5 w-5" />
                  Frequently Asked Questions
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {faqs.map((faq, index) => (
                    <div key={index}>
                      <h4 className="font-medium text-foreground">{faq.question}</h4>
                      <p className="mt-1 text-sm text-muted-foreground">{faq.answer}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-primary-foreground sm:text-3xl">
              Questions About Pricing?
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-primary-foreground/80">
              Contact us for a personalized quote or to verify your insurance coverage.
              Our team is happy to help you understand your options.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button size="lg" variant="secondary" asChild>
                <Link href="/contact">
                  Contact Us
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/10" asChild>
                <a href="tel:+1234567890">
                  <Phone className="mr-2 h-4 w-4" />
                  Call (123) 456-7890
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
