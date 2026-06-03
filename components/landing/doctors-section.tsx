import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, Star, Award, Calendar } from "lucide-react"

const doctors = [
  {
    id: 1,
    name: "Dr. Ahmad Al-Khatib",
    specialty: "Cosmetic Dentistry & Hollywood Smile",
    experience: "15 years",
    rating: 4.9,
    reviews: 328,
    credentials: "ITI Fellow, AACD Member",
    services: ["Hollywood Smile", "Veneers", "Smile Design"],
    image: "/images/doctors/dr-ahmad.jpg",
    gradient: "from-[#0D5C9F] to-[#3A88C9]",
  },
  {
    id: 2,
    name: "Dr. Sarah Mansour",
    specialty: "Implantology & Oral Surgery",
    experience: "20 years",
    rating: 5.0,
    reviews: 567,
    credentials: "Board Certified Implantologist",
    services: ["Dental Implants", "Bone Grafting", "Oral Surgery"],
    image: "/images/doctors/dr-sarah.jpg",
    gradient: "from-[#17324D] to-[#0D5C9F]",
  },
  {
    id: 3,
    name: "Dr. Omar Haddad",
    specialty: "Orthodontics & Aligners",
    experience: "12 years",
    rating: 4.9,
    reviews: 412,
    credentials: "Invisalign Diamond Provider",
    services: ["Braces", "Clear Aligners", "Orthodontics"],
    image: "/images/doctors/dr-omar.jpg",
    gradient: "from-[#3A88C9] to-[#0D5C9F]",
  },
  {
    id: 4,
    name: "Dr. Layla Nasser",
    specialty: "Pediatric Dentistry",
    experience: "10 years",
    rating: 4.8,
    reviews: 256,
    credentials: "Pediatric Specialist, Certified",
    services: ["Kids Dentistry", "Preventive Care", "Sealants"],
    image: "/images/doctors/dr-layla.jpg",
    gradient: "from-[#D4B583] to-[#C9A66B]",
  },
]

export function DoctorsSection() {
  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-[#DCEEFF]/50 px-4 py-2 text-sm font-medium text-primary">
            <Award className="h-4 w-4" />
            Expert Team
          </div>
          <h2 className="mt-6 text-balance text-3xl font-bold tracking-tight text-[#17324D] sm:text-4xl lg:text-5xl">
            Meet Our Specialist Dentists
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-[#607388]">
            Our team of internationally trained specialists brings decades of combined experience
            and a passion for creating beautiful, healthy smiles.
          </p>
        </div>

        {/* Doctors Grid */}
        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {doctors.map((doctor) => (
            <Card 
              key={doctor.id} 
              className="group overflow-hidden border-0 bg-white shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
            >
              <CardContent className="p-0">
                {/* Avatar Area */}
                <div className={`relative h-56 overflow-hidden bg-gradient-to-br ${doctor.gradient}`}>
                  <img
                    src={doctor.image}
                    alt={doctor.name}
                    className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                  />
                  {/* Rating Badge */}
                  <div className="absolute bottom-4 right-4 flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-1 backdrop-blur-sm">
                    <Star className="h-3.5 w-3.5 fill-[#D4B583] text-[#D4B583]" />
                    <span className="text-sm font-semibold text-[#17324D]">{doctor.rating}</span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5">
                  <h3 className="text-lg font-semibold text-[#17324D]">{doctor.name}</h3>
                  <p className="mt-1 text-sm text-primary">{doctor.specialty}</p>
                  
                  <div className="mt-3 text-xs text-[#607388]">
                    <span className="font-medium">{doctor.credentials}</span>
                  </div>

                  {/* Services */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {doctor.services.slice(0, 2).map((service) => (
                      <Badge 
                        key={service} 
                        variant="secondary" 
                        className="bg-[#DCEEFF]/50 text-[#0D5C9F] hover:bg-[#DCEEFF]"
                      >
                        {service}
                      </Badge>
                    ))}
                    {doctor.services.length > 2 && (
                      <Badge variant="secondary" className="bg-[#F7F9FC] text-[#607388]">
                        +{doctor.services.length - 2}
                      </Badge>
                    )}
                  </div>

                  {/* Meta */}
                  <div className="mt-4 flex items-center justify-between text-sm text-[#607388]">
                    <span>{doctor.experience} exp.</span>
                    <span>{doctor.reviews} reviews</span>
                  </div>

                  {/* Actions */}
                  <div className="mt-5 flex gap-2">
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="flex-1 border-border bg-white hover:bg-[#DCEEFF]/30"
                      asChild
                    >
                      <Link href={`/doctors/${doctor.id}`}>Profile</Link>
                    </Button>
                    <Button 
                      size="sm" 
                      className="flex-1 bg-primary hover:bg-primary/90"
                      asChild
                    >
                      <Link href={`/booking?doctor=${doctor.id}`}>
                        <Calendar className="mr-1.5 h-3.5 w-3.5" />
                        Book
                      </Link>
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-14 text-center">
          <Button 
            size="lg" 
            variant="outline" 
            className="border-2 border-primary/20 px-8 font-semibold text-[#17324D] hover:bg-[#DCEEFF]/30"
            asChild
          >
            <Link href="/doctors">
              View All Doctors
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
