"use client"

import Link from "next/link"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { ArrowRight, Award, Users, Building2, Sparkles, ChevronLeft, ChevronRight } from "lucide-react"

const heroSlides = [
  {
    title: "Premium Dental Care",
    subtitle: "Designed Around Your Smile, Comfort, and Confidence",
    description: "Experience advanced dentistry with expert doctors, digital treatment planning, personalized care, and results you can truly see.",
    image: "/images/hero-1.jpg",
  },
  {
    title: "Transform Your Smile",
    subtitle: "Hollywood Smile & Cosmetic Dentistry",
    description: "Achieve the perfect smile with our world-class cosmetic treatments, veneers, and smile makeover services.",
    image: "/images/hero-2.jpg",
  },
  {
    title: "Advanced Technology",
    subtitle: "Digital Dentistry & 3D Treatment Planning",
    description: "State-of-the-art equipment including digital X-rays, 3D scanning, and AI-assisted diagnosis for precise treatments.",
    image: "/images/hero-3.jpg",
  },
  {
    title: "Gentle Family Care",
    subtitle: "Dental Care for All Ages",
    description: "From pediatric dentistry to senior care, we provide comprehensive treatment for your entire family in a comfortable environment.",
    image: "/images/hero-4.jpg",
  },
]

const trustBadges = [
  { icon: Award, label: "20+ Years", sublabel: "Experience" },
  { icon: Users, label: "28,000+", sublabel: "Happy Patients" },
  { icon: Building2, label: "ISO 9001", sublabel: "Certified" },
  { icon: Sparkles, label: "Advanced", sublabel: "Technology" },
]

export function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)

  useEffect(() => {
    if (!isAutoPlaying) return
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length)
    }, 6000)
    return () => clearInterval(timer)
  }, [isAutoPlaying])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length)
    setIsAutoPlaying(false)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length)
    setIsAutoPlaying(false)
  }

  const slide = heroSlides[currentSlide]

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#DCEEFF] via-white to-[#F7F9FC]">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(13,92,159,0.1),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(58,136,201,0.1),transparent_50%)]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Content Side */}
          <div className="relative z-10 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-white/80 px-4 py-2 text-sm font-medium text-primary shadow-sm backdrop-blur-sm">
              <Sparkles className="h-4 w-4" />
              Welcome to LumiDental
            </div>

            <div className="mt-6 min-h-[200px] sm:min-h-[180px]">
              <h1 className="text-balance text-4xl font-bold tracking-tight text-[#17324D] sm:text-5xl lg:text-6xl">
                {slide.title}
                <span className="mt-2 block text-2xl font-semibold text-primary sm:text-3xl lg:text-4xl">
                  {slide.subtitle}
                </span>
              </h1>
              <p className="mt-6 text-pretty text-lg leading-relaxed text-[#607388]">
                {slide.description}
              </p>
            </div>

            <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row lg:justify-start">
              <Button 
                size="lg" 
                className="w-full bg-primary px-8 text-base font-semibold shadow-lg shadow-primary/25 hover:bg-primary/90 sm:w-auto"
                asChild
              >
                <Link href="/booking">
                  Book Free Consultation
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button 
                variant="outline" 
                size="lg" 
                className="w-full border-2 border-primary/20 bg-white px-8 text-base font-semibold text-[#17324D] hover:bg-primary/5 sm:w-auto"
                asChild
              >
                <Link href="/services">Explore Treatments</Link>
              </Button>
            </div>

            {/* Slide Indicators */}
            <div className="mt-8 flex items-center justify-center gap-2 lg:justify-start">
              {heroSlides.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setCurrentSlide(idx)
                    setIsAutoPlaying(false)
                  }}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    idx === currentSlide 
                      ? "w-8 bg-primary" 
                      : "w-2 bg-primary/30 hover:bg-primary/50"
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>
          </div>

          {/* Image Side */}
          <div className="relative">
            <div className="relative mx-auto aspect-[4/3] max-w-lg overflow-hidden rounded-3xl bg-gradient-to-br from-primary/10 to-[#DCEEFF] shadow-2xl shadow-primary/20">
              {heroSlides.map((s, idx) => (
                <div
                  key={idx}
                  className={`absolute inset-0 transition-opacity duration-700 ${
                    idx === currentSlide ? "opacity-100" : "opacity-0"
                  }`}
                >
                  <img
                    src={s.image}
                    alt={s.title}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#17324D]/40 via-transparent to-transparent" />
                </div>
              ))}

              {/* Navigation Arrows */}
              <button
                onClick={prevSlide}
                className="absolute left-4 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#17324D] shadow-lg backdrop-blur-sm transition-all hover:bg-white hover:scale-110"
                aria-label="Previous slide"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                onClick={nextSlide}
                className="absolute right-4 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#17324D] shadow-lg backdrop-blur-sm transition-all hover:bg-white hover:scale-110"
                aria-label="Next slide"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            {/* Floating Stats Cards */}
            <div className="absolute -bottom-6 -left-6 hidden rounded-2xl bg-white p-5 shadow-xl lg:block">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                  <Award className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-[#17324D]">20+</div>
                  <div className="text-sm text-[#607388]">Years Experience</div>
                </div>
              </div>
            </div>

            <div className="absolute -right-6 -top-6 hidden rounded-2xl bg-white p-5 shadow-xl lg:block">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#D4B583]/20">
                  <Users className="h-6 w-6 text-[#D4B583]" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-[#17324D]">28K+</div>
                  <div className="text-sm text-[#607388]">Happy Patients</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Trust Metrics Strip */}
      <div className="relative z-10 -mt-8 px-4 pb-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <div className="rounded-2xl bg-white p-6 shadow-xl shadow-primary/10 sm:p-8">
            <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
              {trustBadges.map((badge) => (
                <div key={badge.label} className="text-center">
                  <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-primary/10 to-[#DCEEFF]">
                    <badge.icon className="h-7 w-7 text-primary" />
                  </div>
                  <div className="text-xl font-bold text-[#17324D] sm:text-2xl">{badge.label}</div>
                  <div className="text-sm text-[#607388]">{badge.sublabel}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
