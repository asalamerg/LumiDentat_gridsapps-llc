import Link from "next/link"
import { notFound } from "next/navigation"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Star, Calendar, Clock, Award, GraduationCap, Languages, MapPin, ArrowRight, Phone } from "lucide-react"

const doctors: Record<string, {
  name: string
  specialty: string
  experience: string
  rating: number
  reviews: number
  credentials: string
  image: string
  bio: string
  education: string[]
  languages: string[]
  services: { name: string; price: string }[]
  schedule: { day: string; hours: string }[]
}> = {
  "1": {
    name: "Dr. Ahmad Al-Khatib",
    specialty: "Cosmetic Dentistry & Hollywood Smile",
    experience: "15 years",
    rating: 4.9,
    reviews: 328,
    credentials: "ITI Fellow, AACD Member",
    image: "/images/doctors/dr-ahmad.jpg",
    bio: "Dr. Ahmad Al-Khatib is a renowned cosmetic dentist specializing in smile makeovers and Hollywood Smile transformations. With over 15 years of experience, he has helped thousands of patients achieve their dream smiles using the latest techniques in digital smile design and premium porcelain veneers.",
    education: [
      "Doctor of Dental Surgery (DDS) - University of Jordan",
      "Master of Science in Prosthodontics - UCLA",
      "ITI Fellow in Implantology",
      "AACD Accredited Member",
    ],
    languages: ["Arabic", "English", "Hebrew"],
    services: [
      { name: "Hollywood Smile", price: "From $3,000" },
      { name: "Porcelain Veneers", price: "From $500/tooth" },
      { name: "Smile Design", price: "From $2,500" },
      { name: "Teeth Whitening", price: "From $250" },
    ],
    schedule: [
      { day: "Sunday", hours: "9:00 AM - 5:00 PM" },
      { day: "Monday", hours: "9:00 AM - 5:00 PM" },
      { day: "Tuesday", hours: "9:00 AM - 5:00 PM" },
      { day: "Wednesday", hours: "9:00 AM - 2:00 PM" },
      { day: "Thursday", hours: "9:00 AM - 5:00 PM" },
    ],
  },
  "2": {
    name: "Dr. Sarah Mansour",
    specialty: "Implantology & Oral Surgery",
    experience: "20 years",
    rating: 5.0,
    reviews: 567,
    credentials: "Board Certified Implantologist",
    image: "/images/doctors/dr-sarah.jpg",
    bio: "Dr. Sarah Mansour is a board-certified implantologist with two decades of experience in dental implant surgery. She specializes in complex cases including full-arch rehabilitation and bone grafting, using advanced 3D planning technology for precise results.",
    education: [
      "Doctor of Dental Medicine (DMD) - Hebrew University",
      "Board Certification in Oral Surgery",
      "Fellowship in Implantology - NYU",
      "Advanced Training in Bone Grafting",
    ],
    languages: ["Arabic", "English", "Hebrew"],
    services: [
      { name: "Dental Implants", price: "From $1,200" },
      { name: "All-on-4 Implants", price: "From $12,000" },
      { name: "Bone Grafting", price: "From $800" },
      { name: "Oral Surgery", price: "From $500" },
    ],
    schedule: [
      { day: "Sunday", hours: "8:00 AM - 4:00 PM" },
      { day: "Monday", hours: "8:00 AM - 4:00 PM" },
      { day: "Wednesday", hours: "8:00 AM - 4:00 PM" },
      { day: "Thursday", hours: "8:00 AM - 4:00 PM" },
    ],
  },
  "3": {
    name: "Dr. Omar Haddad",
    specialty: "Orthodontics & Aligners",
    experience: "12 years",
    rating: 4.9,
    reviews: 412,
    credentials: "Invisalign Diamond Provider",
    image: "/images/doctors/dr-omar.jpg",
    bio: "Dr. Omar Haddad is an orthodontic specialist and Invisalign Diamond Provider. He combines traditional orthodontic expertise with the latest clear aligner technology to deliver beautiful, straight smiles for patients of all ages.",
    education: [
      "Doctor of Dental Surgery (DDS) - University of Jordan",
      "Specialty Certificate in Orthodontics - Boston University",
      "Invisalign Diamond Provider Certification",
      "Advanced Training in Lingual Braces",
    ],
    languages: ["Arabic", "English"],
    services: [
      { name: "Invisalign", price: "From $3,500" },
      { name: "Traditional Braces", price: "From $2,500" },
      { name: "Clear Aligners", price: "From $3,000" },
      { name: "Retainers", price: "From $300" },
    ],
    schedule: [
      { day: "Sunday", hours: "10:00 AM - 6:00 PM" },
      { day: "Tuesday", hours: "10:00 AM - 6:00 PM" },
      { day: "Wednesday", hours: "10:00 AM - 6:00 PM" },
      { day: "Thursday", hours: "10:00 AM - 6:00 PM" },
    ],
  },
  "4": {
    name: "Dr. Layla Nasser",
    specialty: "Pediatric Dentistry",
    experience: "10 years",
    rating: 4.8,
    reviews: 256,
    credentials: "Pediatric Specialist, Certified",
    image: "/images/doctors/dr-layla.jpg",
    bio: "Dr. Layla Nasser is a pediatric dental specialist dedicated to making dental visits fun and stress-free for children. Her gentle approach and child-friendly techniques have made her a favorite among young patients and their parents.",
    education: [
      "Doctor of Dental Medicine (DMD) - Tel Aviv University",
      "Specialty Certificate in Pediatric Dentistry",
      "Certification in Sedation Dentistry for Children",
      "Advanced Training in Special Needs Dentistry",
    ],
    languages: ["Arabic", "English", "Hebrew"],
    services: [
      { name: "Pediatric Checkup", price: "From $80" },
      { name: "Dental Sealants", price: "From $40/tooth" },
      { name: "Fluoride Treatment", price: "From $50" },
      { name: "Pediatric Crowns", price: "From $200" },
    ],
    schedule: [
      { day: "Sunday", hours: "9:00 AM - 3:00 PM" },
      { day: "Monday", hours: "9:00 AM - 3:00 PM" },
      { day: "Tuesday", hours: "9:00 AM - 3:00 PM" },
      { day: "Thursday", hours: "9:00 AM - 3:00 PM" },
    ],
  },
}

export default async function DoctorDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const doctor = doctors[id]

  if (!doctor) {
    notFound()
  }

  return (
    <main className="min-h-screen bg-[#F7F9FC]">
      {/* Hero */}
      <section className="bg-gradient-to-br from-[#0D5C9F] to-[#17324D] py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-8 md:grid-cols-3">
            {/* Image */}
            <div className="mx-auto md:mx-0">
              <div className="h-64 w-64 overflow-hidden rounded-2xl border-4 border-white/20 shadow-xl">
                <img
                  src={doctor.image}
                  alt={doctor.name}
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </div>

            {/* Info */}
            <div className="text-center md:col-span-2 md:text-left">
              <div className="flex items-center justify-center gap-2 md:justify-start">
                <div className="flex items-center gap-1 rounded-full bg-[#D4B583]/20 px-3 py-1">
                  <Star className="h-4 w-4 fill-[#D4B583] text-[#D4B583]" />
                  <span className="text-sm font-semibold text-[#D4B583]">{doctor.rating}</span>
                </div>
                <span className="text-sm text-white/70">({doctor.reviews} reviews)</span>
              </div>

              <h1 className="mt-4 text-3xl font-bold text-white sm:text-4xl">{doctor.name}</h1>
              <p className="mt-2 text-lg text-primary-foreground/80">{doctor.specialty}</p>

              <div className="mt-4 flex flex-wrap items-center justify-center gap-4 md:justify-start">
                <Badge variant="secondary" className="bg-white/10 text-white">
                  <Award className="mr-1 h-3 w-3" />
                  {doctor.credentials}
                </Badge>
                <Badge variant="secondary" className="bg-white/10 text-white">
                  <Clock className="mr-1 h-3 w-3" />
                  {doctor.experience} experience
                </Badge>
              </div>

              <div className="mt-6 flex flex-col items-center gap-3 sm:flex-row md:justify-start">
                <Button size="lg" className="w-full bg-white text-primary hover:bg-white/90 sm:w-auto" asChild>
                  <Link href={`/booking?doctor=${id}`}>
                    <Calendar className="mr-2 h-5 w-5" />
                    Book Appointment
                  </Link>
                </Button>
                <Button size="lg" className="w-full bg-[#25D366] text-white hover:bg-[#20BD5A] sm:w-auto" asChild>
                  <a href="https://wa.me/1234567890" target="_blank" rel="noopener noreferrer">
                    <Phone className="mr-2 h-5 w-5" />
                    Contact via WhatsApp
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-3">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* About */}
              <Card className="border-0 shadow-lg">
                <CardContent className="p-6">
                  <h2 className="text-xl font-semibold text-[#17324D]">About</h2>
                  <p className="mt-4 leading-relaxed text-[#607388]">{doctor.bio}</p>
                </CardContent>
              </Card>

              {/* Education */}
              <Card className="border-0 shadow-lg">
                <CardContent className="p-6">
                  <h2 className="flex items-center gap-2 text-xl font-semibold text-[#17324D]">
                    <GraduationCap className="h-5 w-5 text-primary" />
                    Education & Certifications
                  </h2>
                  <ul className="mt-4 space-y-3">
                    {doctor.education.map((edu, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <div className="mt-1.5 h-2 w-2 rounded-full bg-primary" />
                        <span className="text-[#607388]">{edu}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              {/* Languages */}
              <Card className="border-0 shadow-lg">
                <CardContent className="p-6">
                  <h2 className="flex items-center gap-2 text-xl font-semibold text-[#17324D]">
                    <Languages className="h-5 w-5 text-primary" />
                    Languages Spoken
                  </h2>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {doctor.languages.map((lang) => (
                      <Badge key={lang} variant="secondary" className="bg-[#DCEEFF]/50 text-primary">
                        {lang}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Services */}
              <Card className="border-0 shadow-lg">
                <CardContent className="p-6">
                  <h2 className="text-lg font-semibold text-[#17324D]">Services & Pricing</h2>
                  <div className="mt-4 space-y-3">
                    {doctor.services.map((service) => (
                      <div key={service.name} className="flex items-center justify-between border-b border-border pb-3 last:border-0 last:pb-0">
                        <span className="text-[#607388]">{service.name}</span>
                        <span className="font-semibold text-primary">{service.price}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Schedule */}
              <Card className="border-0 shadow-lg">
                <CardContent className="p-6">
                  <h2 className="flex items-center gap-2 text-lg font-semibold text-[#17324D]">
                    <Clock className="h-5 w-5 text-primary" />
                    Working Hours
                  </h2>
                  <div className="mt-4 space-y-2">
                    {doctor.schedule.map((slot) => (
                      <div key={slot.day} className="flex items-center justify-between text-sm">
                        <span className="font-medium text-[#17324D]">{slot.day}</span>
                        <span className="text-[#607388]">{slot.hours}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Location */}
              <Card className="border-0 shadow-lg">
                <CardContent className="p-6">
                  <h2 className="flex items-center gap-2 text-lg font-semibold text-[#17324D]">
                    <MapPin className="h-5 w-5 text-primary" />
                    Location
                  </h2>
                  <p className="mt-2 text-sm text-[#607388]">
                    LumiDental Clinic<br />
                    123 Medical Center Blvd<br />
                    Suite 100<br />
                    Jerusalem, Israel
                  </p>
                </CardContent>
              </Card>

              {/* CTA */}
              <Card className="border-0 bg-gradient-to-br from-[#0D5C9F] to-[#3A88C9] text-white">
                <CardContent className="p-6 text-center">
                  <h3 className="font-semibold">Ready to Book?</h3>
                  <p className="mt-2 text-sm text-white/80">Schedule your appointment with {doctor.name.split(" ")[0]}</p>
                  <Button size="lg" className="mt-4 w-full bg-white text-primary hover:bg-white/90" asChild>
                    <Link href={`/booking?doctor=${id}`}>
                      Book Now
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
