"use client"

import { useState } from "react"
import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Star, Quote, Play, Filter, ArrowRight, MessageSquare, Video } from "lucide-react"

const treatments = [
  { id: "all", label: "All Reviews" },
  { id: "hollywood-smile", label: "Hollywood Smile" },
  { id: "implants", label: "Dental Implants" },
  { id: "veneers", label: "Veneers" },
  { id: "orthodontics", label: "Orthodontics" },
  { id: "whitening", label: "Whitening" },
]

const testimonials = [
  {
    id: 1,
    name: "Fatima Al-Rashid",
    treatment: "hollywood-smile",
    treatmentLabel: "Hollywood Smile",
    rating: 5,
    content: "My Hollywood Smile transformation exceeded all expectations. Dr. Ahmad and his team created a treatment plan that gave me the confident, natural-looking smile I always dreamed of. The attention to detail was remarkable, and the results are stunning.",
    image: "/images/testimonials/patient-1.jpg",
    hasVideo: true,
    date: "2024-01-15",
    verified: true,
  },
  {
    id: 2,
    name: "Khaled Mahmoud",
    treatment: "implants",
    treatmentLabel: "Dental Implants",
    rating: 5,
    content: "After losing a tooth in an accident, I was devastated. Dr. Sarah restored my smile with implants that look and feel completely natural. The whole process was smoother than I imagined, and the team made me feel comfortable every step of the way.",
    image: "/images/testimonials/patient-2.jpg",
    hasVideo: false,
    date: "2024-01-10",
    verified: true,
  },
  {
    id: 3,
    name: "Noor Hassan",
    treatment: "orthodontics",
    treatmentLabel: "Invisalign",
    rating: 5,
    content: "As an adult, I was self-conscious about getting braces. The Invisalign treatment was discreet and effective. Now I cannot stop smiling! Dr. Omar made the entire journey enjoyable with his expertise and friendly approach.",
    image: "/images/testimonials/patient-3.jpg",
    hasVideo: true,
    date: "2024-01-05",
    verified: true,
  },
  {
    id: 4,
    name: "Omar Khalil",
    treatment: "whitening",
    treatmentLabel: "Teeth Whitening",
    rating: 5,
    content: "Professional whitening made such a difference to my confidence. The results were immediate and long-lasting. Best investment I have made in myself! The team explained everything clearly and the procedure was completely painless.",
    image: "/images/testimonials/patient-2.jpg",
    hasVideo: false,
    date: "2023-12-28",
    verified: true,
  },
  {
    id: 5,
    name: "Layla Abboud",
    treatment: "veneers",
    treatmentLabel: "Veneers",
    rating: 5,
    content: "My veneers transformed not just my smile, but my entire outlook on life. The attention to detail was remarkable - they matched my natural teeth perfectly. I finally feel confident showing my smile in photos.",
    image: "/images/testimonials/patient-1.jpg",
    hasVideo: true,
    date: "2023-12-20",
    verified: true,
  },
  {
    id: 6,
    name: "Yousef Ibrahim",
    treatment: "hollywood-smile",
    treatmentLabel: "Complete Makeover",
    rating: 5,
    content: "After years of neglecting my dental health, LumiDental gave me a fresh start. The comprehensive treatment plan addressed everything. I finally love my smile! The transformation has been life-changing.",
    image: "/images/testimonials/patient-2.jpg",
    hasVideo: false,
    date: "2023-12-15",
    verified: true,
  },
  {
    id: 7,
    name: "Amira Saleh",
    treatment: "implants",
    treatmentLabel: "All-on-4 Implants",
    rating: 5,
    content: "The All-on-4 procedure changed my life. I went from being embarrassed to eat in public to enjoying meals with friends again. Dr. Sarah and her team are true professionals who genuinely care about their patients.",
    image: "/images/testimonials/patient-3.jpg",
    hasVideo: true,
    date: "2023-12-10",
    verified: true,
  },
  {
    id: 8,
    name: "Hassan Al-Masri",
    treatment: "veneers",
    treatmentLabel: "Porcelain Veneers",
    rating: 5,
    content: "I researched many clinics before choosing LumiDental, and I am so glad I did. The quality of work, the technology they use, and the care they provide is world-class. My veneers look incredibly natural.",
    image: "/images/testimonials/patient-2.jpg",
    hasVideo: false,
    date: "2023-12-05",
    verified: true,
  },
]

const stats = [
  { value: "4.9", label: "Average Rating", suffix: "/5" },
  { value: "500+", label: "Patient Reviews" },
  { value: "98%", label: "Satisfaction Rate" },
  { value: "15+", label: "Years of Excellence" },
]

export default function TestimonialsPage() {
  const [activeFilter, setActiveFilter] = useState("all")
  const [showVideoOnly, setShowVideoOnly] = useState(false)

  const filteredTestimonials = testimonials.filter(t => {
    const matchesFilter = activeFilter === "all" || t.treatment === activeFilter
    const matchesVideo = !showVideoOnly || t.hasVideo
    return matchesFilter && matchesVideo
  })

  return (
    <main className="min-h-screen bg-[#F7F9FC]">
      {/* Hero */}
      <section className="bg-gradient-to-br from-[#0D5C9F] to-[#17324D] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <Badge className="bg-white/10 text-white">Patient Stories</Badge>
            <h1 className="mt-4 text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
              What Our Patients Say
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-white/80">
              Real stories from real patients who have transformed their smiles with LumiDental.
            </p>
          </div>

          {/* Stats */}
          <div className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="rounded-2xl bg-white/10 px-6 py-4 text-center backdrop-blur-sm">
                <div className="text-3xl font-bold text-white">
                  {stat.value}
                  {stat.suffix && <span className="text-lg text-white/70">{stat.suffix}</span>}
                </div>
                <div className="mt-1 text-sm text-white/70">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Filters */}
      <section className="border-b bg-white py-4 shadow-sm">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <Tabs value={activeFilter} onValueChange={setActiveFilter}>
              <TabsList className="flex-wrap">
                {treatments.map((t) => (
                  <TabsTrigger key={t.id} value={t.id} className="text-sm">
                    {t.label}
                  </TabsTrigger>
                ))}
              </TabsList>
            </Tabs>
            <Button
              variant={showVideoOnly ? "default" : "outline"}
              size="sm"
              onClick={() => setShowVideoOnly(!showVideoOnly)}
              className="gap-2"
            >
              <Video className="h-4 w-4" />
              Video Only
            </Button>
          </div>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className="py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredTestimonials.map((testimonial) => (
              <Card key={testimonial.id} className="group border-0 shadow-md transition-all hover:shadow-lg">
                <CardContent className="p-6">
                  {/* Header */}
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="relative h-12 w-12 overflow-hidden rounded-full">
                        <img
                          src={testimonial.image}
                          alt={testimonial.name}
                          className="h-full w-full object-cover"
                        />
                        {testimonial.hasVideo && (
                          <div className="absolute inset-0 flex items-center justify-center bg-black/40">
                            <Play className="h-4 w-4 fill-white text-white" />
                          </div>
                        )}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-semibold text-[#17324D]">{testimonial.name}</span>
                          {testimonial.verified && (
                            <Badge variant="secondary" className="bg-green-100 text-xs text-green-700">
                              Verified
                            </Badge>
                          )}
                        </div>
                        <span className="text-sm text-[#607388]">{testimonial.treatmentLabel}</span>
                      </div>
                    </div>
                    <Quote className="h-8 w-8 text-primary/20" />
                  </div>

                  {/* Rating */}
                  <div className="mt-4 flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-4 w-4 ${
                          i < testimonial.rating ? "fill-[#D4B583] text-[#D4B583]" : "text-gray-300"
                        }`}
                      />
                    ))}
                  </div>

                  {/* Content */}
                  <p className="mt-4 text-sm leading-relaxed text-[#607388]">
                    {testimonial.content}
                  </p>

                  {/* Footer */}
                  <div className="mt-4 flex items-center justify-between border-t pt-4">
                    <span className="text-xs text-[#607388]">
                      {new Date(testimonial.date).toLocaleDateString("en-US", {
                        month: "long",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </span>
                    {testimonial.hasVideo && (
                      <Button variant="ghost" size="sm" className="gap-1 text-primary">
                        <Play className="h-3 w-3" />
                        Watch Video
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Load More */}
          <div className="mt-8 text-center">
            <Button variant="outline" size="lg">
              Load More Reviews
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-br from-[#D4B583]/20 to-[#DCEEFF] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-[#17324D] sm:text-3xl">
              Ready to Start Your Smile Journey?
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-[#607388]">
              Join thousands of satisfied patients who have transformed their smiles with LumiDental.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button size="lg" asChild>
                <Link href="/booking">
                  Book Your Consultation
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/contact">
                  <MessageSquare className="mr-2 h-4 w-4" />
                  Contact Us
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
