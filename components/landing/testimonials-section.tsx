"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Star, Quote, Play, ChevronLeft, ChevronRight } from "lucide-react"
import { useState } from "react"

const testimonials = [
  {
    id: 1,
    name: "Fatima Al-Rashid",
    treatment: "Hollywood Smile",
    content: "My Hollywood Smile transformation exceeded all expectations. Dr. Ahmad and his team created a treatment plan that gave me the confident, natural-looking smile I always dreamed of.",
    rating: 5,
    image: "/images/testimonials/patient-1.jpg",
    hasVideo: true,
  },
  {
    id: 2,
    name: "Khaled Mahmoud",
    treatment: "Dental Implants",
    content: "After losing a tooth, I was devastated. Dr. Sarah restored my smile with implants that look and feel completely natural. The whole process was smoother than I imagined.",
    rating: 5,
    image: "/images/testimonials/patient-2.jpg",
    hasVideo: false,
  },
  {
    id: 3,
    name: "Noor Hassan",
    treatment: "Invisalign",
    content: "As an adult, I was self-conscious about braces. The Invisalign treatment was discreet and effective. Now I cannot stop smiling! The team made the entire journey enjoyable.",
    rating: 5,
    image: "/images/testimonials/patient-3.jpg",
    hasVideo: true,
  },
  {
    id: 4,
    name: "Omar Khalil",
    treatment: "Teeth Whitening",
    content: "Professional whitening made such a difference to my confidence. The results were immediate and long-lasting. Best investment I have made in myself!",
    rating: 5,
    image: "/images/testimonials/patient-2.jpg",
    hasVideo: false,
  },
  {
    id: 5,
    name: "Layla Abboud",
    treatment: "Veneers",
    content: "My veneers transformed not just my smile, but my entire outlook. The attention to detail was remarkable - they matched my natural teeth perfectly.",
    rating: 5,
    image: "/images/testimonials/patient-1.jpg",
    hasVideo: true,
  },
  {
    id: 6,
    name: "Yousef Ibrahim",
    treatment: "Complete Makeover",
    content: "After years of neglecting my dental health, LumiDental gave me a fresh start. The comprehensive treatment plan addressed everything. I finally love my smile!",
    rating: 5,
    image: "/images/testimonials/patient-2.jpg",
    hasVideo: false,
  },
]

export function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0)
  
  const nextTestimonial = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length)
  }
  
  const prevTestimonial = () => {
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  return (
    <section className="bg-gradient-to-b from-[#F7F9FC] to-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#D4B583]/30 bg-[#D4B583]/10 px-4 py-2 text-sm font-medium text-[#D4B583]">
            <Star className="h-4 w-4 fill-[#D4B583]" />
            Patient Stories
          </div>
          <h2 className="mt-6 text-balance text-3xl font-bold tracking-tight text-[#17324D] sm:text-4xl lg:text-5xl">
            Real Patients, Real Results
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-[#607388]">
            Hear directly from our patients about their transformation journey
            and the life-changing results they achieved.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <Card 
              key={testimonial.id} 
              className="group relative overflow-hidden border-0 bg-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <CardContent className="p-6">
                {/* Quote Icon */}
                <Quote className="absolute right-6 top-6 h-10 w-10 text-[#DCEEFF]" />
                
                {/* Rating */}
                <div className="flex items-center gap-1">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-[#D4B583] text-[#D4B583]" />
                  ))}
                </div>

                {/* Treatment Badge */}
                <div className="mt-3 inline-flex rounded-full bg-[#DCEEFF]/50 px-3 py-1 text-xs font-medium text-primary">
                  {testimonial.treatment}
                </div>

                {/* Content */}
                <p className="mt-4 text-sm leading-relaxed text-[#607388]">
                  &ldquo;{testimonial.content}&rdquo;
                </p>

                {/* Author */}
                <div className="mt-6 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="h-11 w-11 overflow-hidden rounded-full bg-gradient-to-br from-primary/20 to-[#DCEEFF]">
                      <img
                        src={testimonial.image}
                        alt={testimonial.name}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div>
                      <div className="font-semibold text-[#17324D]">{testimonial.name}</div>
                      <div className="text-xs text-[#607388]">Verified Patient</div>
                    </div>
                  </div>
                  
                  {testimonial.hasVideo && (
                    <button className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary transition-colors hover:bg-primary hover:text-white">
                      <Play className="h-4 w-4 fill-current" />
                    </button>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Stats Bar */}
        <div className="mt-14">
          <div className="mx-auto max-w-4xl rounded-2xl bg-gradient-to-r from-[#0D5C9F] to-[#3A88C9] p-8 shadow-xl shadow-primary/20">
            <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
              <div className="text-center">
                <div className="text-3xl font-bold text-white sm:text-4xl">4.9</div>
                <div className="mt-1 flex items-center justify-center gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-[#D4B583] text-[#D4B583]" />
                  ))}
                </div>
                <div className="mt-1 text-sm text-white/70">Average Rating</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-white sm:text-4xl">2,500+</div>
                <div className="mt-2 text-sm text-white/70">Patient Reviews</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-white sm:text-4xl">98%</div>
                <div className="mt-2 text-sm text-white/70">Satisfaction Rate</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-white sm:text-4xl">28K+</div>
                <div className="mt-2 text-sm text-white/70">Happy Patients</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
