"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Clock, User, ArrowRight, Filter } from "lucide-react"

const categories = ["All", "Hollywood Smile", "Veneers", "Implants", "Whitening", "Orthodontics"]

const beforeAfterCases = [
  {
    id: 1,
    treatment: "Hollywood Smile",
    category: "Hollywood Smile",
    duration: "2 weeks",
    doctor: "Dr. Ahmad Al-Khatib",
    beforeImage: "/images/before-after/case-1-before.jpg",
    afterImage: "/images/before-after/case-1-after.jpg",
    description: "Complete smile makeover with 20 porcelain veneers for a stunning Hollywood smile transformation.",
  },
  {
    id: 2,
    treatment: "Porcelain Veneers",
    category: "Veneers",
    duration: "2 visits",
    doctor: "Dr. Sarah Mansour",
    beforeImage: "/images/before-after/case-2-before.jpg",
    afterImage: "/images/before-after/case-2-after.jpg",
    description: "8 ultra-thin veneers to close gaps and create a uniform, bright smile.",
  },
  {
    id: 3,
    treatment: "Teeth Whitening",
    category: "Whitening",
    duration: "1 hour",
    doctor: "Dr. Omar Haddad",
    beforeImage: "/images/before-after/case-1-before.jpg",
    afterImage: "/images/before-after/case-1-after.jpg",
    description: "Professional Zoom whitening treatment achieving 8 shades brighter in a single session.",
  },
  {
    id: 4,
    treatment: "Full Arch Implants",
    category: "Implants",
    duration: "4 months",
    doctor: "Dr. Sarah Mansour",
    beforeImage: "/images/before-after/case-2-before.jpg",
    afterImage: "/images/before-after/case-2-after.jpg",
    description: "All-on-4 dental implants restoring full function and aesthetics with permanent teeth.",
  },
  {
    id: 5,
    treatment: "Invisalign",
    category: "Orthodontics",
    duration: "12 months",
    doctor: "Dr. Omar Haddad",
    beforeImage: "/images/before-after/case-1-before.jpg",
    afterImage: "/images/before-after/case-1-after.jpg",
    description: "Clear aligner treatment correcting crowding and achieving perfect alignment.",
  },
  {
    id: 6,
    treatment: "Smile Design",
    category: "Hollywood Smile",
    duration: "3 weeks",
    doctor: "Dr. Ahmad Al-Khatib",
    beforeImage: "/images/before-after/case-2-before.jpg",
    afterImage: "/images/before-after/case-2-after.jpg",
    description: "Digital smile design with custom veneers for a natural, beautiful result.",
  },
]

function BeforeAfterSlider({ caseItem }: { caseItem: typeof beforeAfterCases[0] }) {
  const [sliderPosition, setSliderPosition] = useState(50)

  return (
    <Card className="group overflow-hidden border-0 shadow-lg transition-all hover:shadow-xl">
      <CardContent className="p-0">
        {/* Image Container */}
        <div className="relative aspect-[4/3] overflow-hidden">
          {/* After Image */}
          <div className="absolute inset-0">
            <img
              src={caseItem.afterImage}
              alt={`After ${caseItem.treatment}`}
              className="h-full w-full object-cover"
            />
          </div>

          {/* Before Image with clip */}
          <div 
            className="absolute inset-0"
            style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
          >
            <img
              src={caseItem.beforeImage}
              alt={`Before ${caseItem.treatment}`}
              className="h-full w-full object-cover"
            />
          </div>

          {/* Slider Line */}
          <div 
            className="absolute inset-y-0 z-10 w-1 bg-white shadow-lg"
            style={{ left: `${sliderPosition}%`, transform: "translateX(-50%)" }}
          >
            <div className="absolute left-1/2 top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white shadow-lg">
              <div className="flex gap-0.5">
                <div className="h-4 w-0.5 rounded-full bg-[#17324D]" />
                <div className="h-4 w-0.5 rounded-full bg-[#17324D]" />
              </div>
            </div>
          </div>

          {/* Range Input */}
          <input
            type="range"
            min="0"
            max="100"
            value={sliderPosition}
            onChange={(e) => setSliderPosition(Number(e.target.value))}
            className="absolute inset-0 z-20 h-full w-full cursor-ew-resize opacity-0"
            aria-label="Before and after comparison slider"
          />

          {/* Labels */}
          <div className="absolute bottom-4 left-4 z-10 rounded-full bg-black/50 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm">
            Before
          </div>
          <div className="absolute bottom-4 right-4 z-10 rounded-full bg-white/90 px-3 py-1 text-xs font-medium text-[#17324D] backdrop-blur-sm">
            After
          </div>
        </div>

        {/* Content */}
        <div className="p-5">
          <div className="mb-2 inline-flex rounded-full bg-[#DCEEFF]/50 px-3 py-1 text-xs font-medium text-primary">
            {caseItem.category}
          </div>
          <h3 className="text-lg font-semibold text-[#17324D]">{caseItem.treatment}</h3>
          <p className="mt-2 text-sm text-[#607388] line-clamp-2">{caseItem.description}</p>
          <div className="mt-4 flex items-center gap-4 text-sm text-[#607388]">
            <div className="flex items-center gap-1.5">
              <Clock className="h-4 w-4" />
              <span>{caseItem.duration}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <User className="h-4 w-4" />
              <span>{caseItem.doctor}</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

export default function BeforeAfterPage() {
  const [activeCategory, setActiveCategory] = useState("All")

  const filteredCases = activeCategory === "All" 
    ? beforeAfterCases 
    : beforeAfterCases.filter(c => c.category === activeCategory)

  return (
    <main className="min-h-screen bg-[#F7F9FC]">
      {/* Hero */}
      <section className="bg-gradient-to-br from-[#0D5C9F] to-[#17324D] py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-balance text-4xl font-bold tracking-tight sm:text-5xl">
              Before & After Gallery
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-white/80">
              See real transformations from our patients. Drag the slider to compare
              before and after treatment results.
            </p>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Filter */}
          <div className="mb-10 flex flex-wrap items-center justify-center gap-3">
            <Filter className="h-5 w-5 text-[#607388]" />
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  activeCategory === category
                    ? "bg-primary text-white"
                    : "bg-white text-[#607388] hover:bg-[#DCEEFF]/50"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {filteredCases.map((caseItem) => (
              <BeforeAfterSlider key={caseItem.id} caseItem={caseItem} />
            ))}
          </div>

          {/* CTA */}
          <div className="mt-16 text-center">
            <div className="mx-auto max-w-2xl rounded-2xl bg-gradient-to-r from-[#0D5C9F] to-[#3A88C9] p-8 text-white shadow-xl">
              <h2 className="text-2xl font-bold">Ready for Your Transformation?</h2>
              <p className="mt-2 text-white/80">
                Book a free consultation and discover how we can help you achieve your dream smile.
              </p>
              <Button 
                size="lg" 
                className="mt-6 bg-white text-primary hover:bg-white/90"
                asChild
              >
                <Link href="/booking">
                  Book Free Consultation
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
