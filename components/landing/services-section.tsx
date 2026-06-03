"use client"

import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowRight, Clock, Star } from "lucide-react"

const services = [
  {
    title: "Dental Implants",
    description: "Permanent tooth replacement with titanium implants that look, feel, and function like natural teeth.",
    price: "From $1,200",
    duration: "2-6 months",
    rating: 4.9,
    href: "/services/dental-implants",
    gradient: "from-[#0D5C9F] to-[#3A88C9]",
    image: "/images/services/dental-implants.jpg",
  },
  {
    title: "Hollywood Smile",
    description: "Complete smile makeover combining veneers, whitening, and cosmetic treatments for a perfect smile.",
    price: "From $3,000",
    duration: "2-3 weeks",
    rating: 5.0,
    href: "/services/hollywood-smile",
    gradient: "from-[#D4B583] to-[#C9A66B]",
    image: "/images/services/hollywood-smile.jpg",
  },
  {
    title: "Veneers",
    description: "Custom porcelain veneers to correct chips, gaps, and discoloration for a flawless appearance.",
    price: "From $500/tooth",
    duration: "2 visits",
    rating: 4.9,
    href: "/services/veneers",
    gradient: "from-[#17324D] to-[#0D5C9F]",
    image: "/images/services/veneers.jpg",
  },
  {
    title: "Dental Crowns",
    description: "Custom ceramic crowns and bridges to restore damaged teeth with natural-looking results.",
    price: "From $400",
    duration: "2 visits",
    rating: 4.8,
    href: "/services/dental-crowns",
    gradient: "from-[#3A88C9] to-[#0D5C9F]",
    image: "/images/services/dental-crowns.jpg",
  },
  {
    title: "Orthodontics",
    description: "Straighten your teeth with braces, clear aligners, and modern orthodontic solutions for all ages.",
    price: "From $2,500",
    duration: "12-24 months",
    rating: 4.9,
    href: "/services/orthodontics",
    gradient: "from-[#0D5C9F] to-[#17324D]",
    image: "/images/services/orthodontics.jpg",
  },
  {
    title: "Teeth Whitening",
    description: "Professional in-office and take-home whitening treatments for a brighter, confident smile.",
    price: "From $250",
    duration: "1 hour",
    rating: 4.8,
    href: "/services/teeth-whitening",
    gradient: "from-[#D4B583] to-[#3A88C9]",
    image: "/images/services/teeth-whitening.jpg",
  },
  {
    title: "Gum Treatment",
    description: "Comprehensive periodontal care including deep cleaning, scaling, and gum disease treatment.",
    price: "From $200",
    duration: "1-3 visits",
    rating: 4.7,
    href: "/services/gum-treatment",
    gradient: "from-[#17324D] to-[#3A88C9]",
    image: "/images/services/gum-treatment.jpg",
  },
  {
    title: "Pediatric Dentistry",
    description: "Gentle, child-friendly dental care including preventive treatments and cavity protection.",
    price: "From $100",
    duration: "30-45 min",
    rating: 4.9,
    href: "/services/pediatric",
    gradient: "from-[#3A88C9] to-[#D4B583]",
    image: "/images/services/pediatric-dentistry.jpg",
  },
  {
    title: "Root Canal",
    description: "Pain-free endodontic treatment to save infected teeth with advanced precision techniques.",
    price: "From $350",
    duration: "1-2 visits",
    rating: 4.8,
    href: "/services/root-canal",
    gradient: "from-[#0D5C9F] to-[#D4B583]",
    image: "/images/services/root-canal.jpg",
  },
]

export function ServicesSection() {
  return (
    <section className="bg-[#F7F9FC] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-white px-4 py-2 text-sm font-medium text-primary shadow-sm">
            <Star className="h-4 w-4 fill-primary" />
            Our Treatments
          </div>
          <h2 className="mt-6 text-balance text-3xl font-bold tracking-tight text-[#17324D] sm:text-4xl lg:text-5xl">
            World-Class Dental Services
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-[#607388]">
            From routine checkups to advanced cosmetic procedures, we offer comprehensive dental care
            with the latest technology and personalized treatment plans.
          </p>
        </div>

        {/* Services Grid */}
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <Card 
              key={service.title} 
              className="group relative overflow-hidden border-0 bg-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              {/* Gradient Top Bar */}
              <div className={`h-2 bg-gradient-to-r ${service.gradient}`} />
              
              <CardContent className="p-6">
                {/* Service Image */}
                <div className="mb-5 h-40 overflow-hidden rounded-xl">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>

                {/* Content */}
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-lg font-semibold text-[#17324D] group-hover:text-primary transition-colors">
                      {service.title}
                    </h3>
                    <div className="flex items-center gap-1 rounded-full bg-[#D4B583]/10 px-2 py-0.5">
                      <Star className="h-3 w-3 fill-[#D4B583] text-[#D4B583]" />
                      <span className="text-xs font-medium text-[#D4B583]">{service.rating}</span>
                    </div>
                  </div>
                  
                  <p className="text-sm leading-relaxed text-[#607388]">
                    {service.description}
                  </p>

                  {/* Meta Info */}
                  <div className="flex items-center gap-4 pt-2">
                    <div className="flex items-center gap-1.5 text-sm">
                      <span className="font-semibold text-primary">{service.price}</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-sm text-[#607388]">
                      <Clock className="h-3.5 w-3.5" />
                      <span>{service.duration}</span>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="mt-5 flex items-center gap-3">
                  <Link 
                    href={service.href}
                    className="flex-1 rounded-lg border border-border bg-white px-4 py-2.5 text-center text-sm font-medium text-[#17324D] transition-colors hover:bg-[#DCEEFF]/50 hover:border-primary/30"
                  >
                    Learn More
                  </Link>
                  <Link
                    href="/booking"
                    className="flex items-center justify-center gap-1 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-primary/90"
                  >
                    Book
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-14 text-center">
          <Button 
            size="lg" 
            className="bg-primary px-8 font-semibold shadow-lg shadow-primary/20 hover:bg-primary/90"
            asChild
          >
            <Link href="/services">
              View All Services
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
