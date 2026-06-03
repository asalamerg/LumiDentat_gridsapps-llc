"use client"

import { useState } from "react"
import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Play, Calendar, Eye, ArrowRight, Video, Newspaper, Award, Users } from "lucide-react"

const categories = [
  { id: "all", label: "All", icon: Video },
  { id: "videos", label: "Videos", icon: Video },
  { id: "news", label: "News", icon: Newspaper },
  { id: "events", label: "Events", icon: Calendar },
  { id: "awards", label: "Awards", icon: Award },
]

const mediaItems = [
  {
    id: 1,
    type: "videos",
    title: "Hollywood Smile Transformation Journey",
    description: "Watch Sarah's complete smile makeover from consultation to final reveal.",
    thumbnail: "/images/services/hollywood-smile.jpg",
    date: "2024-01-15",
    views: 12500,
    duration: "8:45",
    featured: true,
  },
  {
    id: 2,
    type: "videos",
    title: "Advanced Dental Implant Procedure",
    description: "Dr. Sarah Mansour explains the All-on-4 implant technique.",
    thumbnail: "/images/services/dental-implants.jpg",
    date: "2024-01-10",
    views: 8300,
    duration: "12:30",
    featured: true,
  },
  {
    id: 3,
    type: "news",
    title: "LumiDental Receives Excellence Award 2024",
    description: "Our clinic has been recognized for outstanding patient care and innovation in dental technology.",
    thumbnail: "/images/about/clinic-interior.jpg",
    date: "2024-01-05",
    views: 4200,
    featured: false,
  },
  {
    id: 4,
    type: "videos",
    title: "Invisalign: Your Questions Answered",
    description: "Dr. Omar Haddad answers the most common questions about clear aligners.",
    thumbnail: "/images/services/orthodontics.jpg",
    date: "2024-01-01",
    views: 6700,
    duration: "15:20",
    featured: false,
  },
  {
    id: 5,
    type: "events",
    title: "Free Dental Screening Day - February 2024",
    description: "Join us for complimentary dental checkups and consultations.",
    thumbnail: "/images/about/team.jpg",
    date: "2024-02-15",
    views: 3100,
    featured: false,
  },
  {
    id: 6,
    type: "awards",
    title: "ISO 9001:2015 Certification Renewed",
    description: "Our commitment to quality management continues with renewed certification.",
    thumbnail: "/images/about/clinic-interior.jpg",
    date: "2023-12-20",
    views: 2800,
    featured: false,
  },
  {
    id: 7,
    type: "videos",
    title: "Pediatric Dentistry: Making Kids Smile",
    description: "Dr. Layla Nasser shares tips for making dental visits fun for children.",
    thumbnail: "/images/services/pediatric-dentistry.jpg",
    date: "2023-12-15",
    views: 5400,
    duration: "7:15",
    featured: false,
  },
  {
    id: 8,
    type: "news",
    title: "New 3D Scanning Technology Introduced",
    description: "We have invested in the latest digital impression technology for more precise treatments.",
    thumbnail: "/images/blog/dental-technology.jpg",
    date: "2023-12-10",
    views: 3900,
    featured: false,
  },
]

export default function MediaCenterPage() {
  const [activeCategory, setActiveCategory] = useState("all")

  const filteredItems = activeCategory === "all"
    ? mediaItems
    : mediaItems.filter(item => item.type === activeCategory)

  const featuredItems = mediaItems.filter(item => item.featured)

  return (
    <main className="min-h-screen bg-[#F7F9FC]">
      {/* Hero */}
      <section className="bg-gradient-to-br from-[#0D5C9F] to-[#17324D] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <Badge className="bg-white/10 text-white">Media Center</Badge>
            <h1 className="mt-4 text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
              News, Videos & Updates
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-white/80">
              Stay updated with the latest news, educational videos, and events from LumiDental.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Videos */}
      <section className="py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-[#17324D]">Featured Content</h2>
          <div className="mt-6 grid gap-6 lg:grid-cols-2">
            {featuredItems.map((item) => (
              <Card key={item.id} className="group overflow-hidden border-0 shadow-lg transition-shadow hover:shadow-xl">
                <div className="relative aspect-video">
                  <img
                    src={item.thumbnail}
                    alt={item.title}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  {item.duration && (
                    <div className="absolute left-4 top-4 flex items-center gap-1 rounded-full bg-primary px-3 py-1">
                      <Play className="h-3 w-3 fill-white text-white" />
                      <span className="text-xs font-medium text-white">{item.duration}</span>
                    </div>
                  )}
                  <div className="absolute bottom-4 left-4 right-4">
                    <Badge className="bg-white/90 text-[#17324D]">{item.type}</Badge>
                    <h3 className="mt-2 text-xl font-bold text-white">{item.title}</h3>
                    <p className="mt-1 text-sm text-white/80 line-clamp-2">{item.description}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* All Media */}
      <section className="pb-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Filters */}
          <Tabs value={activeCategory} onValueChange={setActiveCategory} className="mb-8">
            <TabsList className="grid w-full grid-cols-5 lg:w-auto lg:inline-flex">
              {categories.map((cat) => (
                <TabsTrigger key={cat.id} value={cat.id} className="gap-2">
                  <cat.icon className="h-4 w-4" />
                  <span className="hidden sm:inline">{cat.label}</span>
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>

          {/* Grid */}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredItems.map((item) => (
              <Card key={item.id} className="group overflow-hidden border-0 shadow-md transition-all hover:shadow-lg">
                <div className="relative aspect-video">
                  <img
                    src={item.thumbnail}
                    alt={item.title}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  {item.duration && (
                    <div className="absolute right-2 top-2 flex items-center gap-1 rounded bg-black/70 px-2 py-0.5">
                      <Play className="h-3 w-3 fill-white text-white" />
                      <span className="text-xs text-white">{item.duration}</span>
                    </div>
                  )}
                  <div className="absolute left-2 top-2">
                    <Badge variant="secondary" className="bg-white/90 text-xs capitalize">
                      {item.type}
                    </Badge>
                  </div>
                </div>
                <CardContent className="p-4">
                  <h3 className="font-semibold text-[#17324D] line-clamp-2 group-hover:text-primary">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm text-[#607388] line-clamp-2">{item.description}</p>
                  <div className="mt-3 flex items-center justify-between text-xs text-[#607388]">
                    <div className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {new Date(item.date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                    </div>
                    <div className="flex items-center gap-1">
                      <Eye className="h-3 w-3" />
                      {item.views.toLocaleString()}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Load More */}
          <div className="mt-8 text-center">
            <Button variant="outline" size="lg">
              Load More Content
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-6 lg:flex-row">
            <div className="text-center lg:text-left">
              <h2 className="text-2xl font-bold text-white">Stay Connected</h2>
              <p className="mt-2 text-white/80">Subscribe to our newsletter for the latest updates and dental tips.</p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button size="lg" variant="secondary" asChild>
                <Link href="/contact">
                  <Users className="mr-2 h-5 w-5" />
                  Contact Us
                </Link>
              </Button>
              <Button size="lg" className="bg-white text-primary hover:bg-white/90" asChild>
                <Link href="/booking">
                  Book Appointment
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
