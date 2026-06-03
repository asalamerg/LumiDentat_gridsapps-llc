"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Calendar, User, Star } from "lucide-react"
import Image from "next/image"

const galleryItems = [
  {
    id: 1,
    title: "Hollywood Smile Makeover",
    patient: "You",
    date: "April 2026",
    doctor: "Dr. Sarah Johnson",
    category: "Cosmetic",
    before: "/images/before-after/case-1-before.jpg",
    after: "/images/before-after/case-1-after.jpg",
    rating: 5,
    testimonial: "I finally have the smile I've always dreamed of!",
  },
  {
    id: 2,
    title: "Veneers Transformation",
    patient: "You",
    date: "March 2026",
    doctor: "Dr. Ahmad Khalil",
    category: "Cosmetic",
    before: "/images/before-after/case-1-before.jpg",
    after: "/images/before-after/case-1-after.jpg",
    rating: 5,
    testimonial: "The results are beyond my expectations. Thank you!",
  },
]

export default function BeforeAfterGallery() {
  const [selected, setSelected] = useState<number | null>(null)

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Before & After Gallery</h1>
        <p className="text-muted-foreground">Your personal smile transformation journey</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {galleryItems.map((item) => (
          <Card key={item.id} className="overflow-hidden group">
            <div className="relative h-64 bg-muted">
              <div className="absolute inset-0 grid grid-cols-2">
                <div className="relative">
                  <Image 
                    src={item.before} 
                    alt="Before" 
                    fill 
                    className="object-cover" 
                  />
                  <div className="absolute top-3 left-3 bg-black/70 text-white text-xs px-2 py-1 rounded">BEFORE</div>
                </div>
                <div className="relative">
                  <Image 
                    src={item.after} 
                    alt="After" 
                    fill 
                    className="object-cover" 
                  />
                  <div className="absolute top-3 right-3 bg-primary text-white text-xs px-2 py-1 rounded">AFTER</div>
                </div>
              </div>
            </div>

            <CardContent className="p-6 space-y-4">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-semibold text-lg">{item.title}</h3>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
                    <Calendar className="h-4 w-4" /> {item.date} • {item.doctor}
                  </div>
                </div>
                <Badge variant="secondary">{item.category}</Badge>
              </div>

              <div className="flex items-center gap-1">
                {Array.from({ length: item.rating }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                ))}
              </div>

              <p className="text-sm italic text-muted-foreground">"{item.testimonial}"</p>

              <Button 
                variant="outline" 
                className="w-full"
                onClick={() => setSelected(item.id)}
              >
                View Full Comparison
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="text-center pt-4">
        <p className="text-sm text-muted-foreground">
          Want to add your own before & after photos? Contact us after your next treatment.
        </p>
      </div>
    </div>
  )
}