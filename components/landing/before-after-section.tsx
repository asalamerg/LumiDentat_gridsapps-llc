"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Clock, User } from "lucide-react"

const beforeAfterCases = [
  {
    id: 1,
    treatment: "Hollywood Smile",
    duration: "2 weeks",
    doctor: "Dr. Ahmad Al-Khatib",
    beforeImage: "/images/before-after/case-1-before.jpg",
    afterImage: "/images/before-after/case-1-after.jpg",
  },
  {
    id: 2,
    treatment: "Veneers",
    duration: "2 visits",
    doctor: "Dr. Sarah Mansour",
    beforeImage: "/images/before-after/case-2-before.jpg",
    afterImage: "/images/before-after/case-2-after.jpg",
  },
  {
    id: 3,
    treatment: "Teeth Whitening",
    duration: "1 hour",
    doctor: "Dr. Omar Haddad",
    beforeImage: "/images/before-after/case-1-before.jpg",
    afterImage: "/images/before-after/case-1-after.jpg",
  },
]

function BeforeAfterSlider({ caseItem }: { caseItem: typeof beforeAfterCases[0] }) {
  const [sliderPosition, setSliderPosition] = useState(50)

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSliderPosition(Number(e.target.value))
  }

  return (
    <div className="group overflow-hidden rounded-2xl bg-white shadow-lg transition-all hover:shadow-xl">
      {/* Image Container */}
      <div className="relative aspect-[4/3] overflow-hidden">
        {/* After Image (Background) */}
        <div className="absolute inset-0">
          <img
            src={caseItem.afterImage}
            alt={`After ${caseItem.treatment} treatment`}
            className="h-full w-full object-cover"
          />
        </div>

        {/* Before Image (Overlay with clip) */}
        <div 
          className="absolute inset-0"
          style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
        >
          <img
            src={caseItem.beforeImage}
            alt={`Before ${caseItem.treatment} treatment`}
            className="h-full w-full object-cover"
          />
        </div>

        {/* Slider Line */}
        <div 
          className="absolute inset-y-0 z-10 w-1 bg-white shadow-lg"
          style={{ left: `${sliderPosition}%`, transform: 'translateX(-50%)' }}
        >
          {/* Handle */}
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
          onChange={handleSliderChange}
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
        <h3 className="text-lg font-semibold text-[#17324D]">{caseItem.treatment}</h3>
        <div className="mt-3 flex items-center gap-4 text-sm text-[#607388]">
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
    </div>
  )
}

export function BeforeAfterSection() {
  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-[#DCEEFF]/50 px-4 py-2 text-sm font-medium text-primary">
            Real Results
          </div>
          <h2 className="mt-6 text-balance text-3xl font-bold tracking-tight text-[#17324D] sm:text-4xl lg:text-5xl">
            Real Transformations. Real Confidence.
          </h2>
          <p className="mt-4 text-lg text-[#607388]">
            See the life-changing results our patients have achieved. Drag the slider to compare
            before and after treatment photos.
          </p>
        </div>

        {/* Before/After Grid */}
        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {beforeAfterCases.map((caseItem) => (
            <BeforeAfterSlider key={caseItem.id} caseItem={caseItem} />
          ))}
        </div>

        {/* CTA */}
        <div className="mt-14 text-center">
          <Button 
            size="lg" 
            variant="outline"
            className="border-2 border-primary/20 bg-white px-8 font-semibold text-[#17324D] hover:bg-[#DCEEFF]/30"
            asChild
          >
            <Link href="/before-after">
              View More Transformations
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
