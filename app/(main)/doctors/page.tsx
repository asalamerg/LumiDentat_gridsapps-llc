import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Star, Award, GraduationCap, ArrowRight, Search } from "lucide-react"

const doctors = [
  {
    id: "1",
    name: "Dr. Sarah Johnson",
    specialty: "General Dentistry",
    experience: "15 years",
    rating: 4.9,
    reviews: 328,
    education: "Harvard School of Dental Medicine",
    certifications: ["ADA Board Certified", "Invisalign Certified Provider"],
    languages: ["English", "Spanish"],
    bio: "Dr. Johnson specializes in comprehensive family dentistry with a focus on preventive care and patient education.",
    image: "SJ",
    color: "bg-blue-100 text-blue-700",
    available: true,
  },
  {
    id: "2",
    name: "Dr. Michael Chen",
    specialty: "Orthodontics",
    experience: "12 years",
    rating: 4.8,
    reviews: 256,
    education: "UCLA School of Dentistry",
    certifications: ["Board Certified Orthodontist", "Invisalign Diamond Provider"],
    languages: ["English", "Mandarin"],
    bio: "Dr. Chen is passionate about creating beautiful smiles using the latest orthodontic techniques and technologies.",
    image: "MC",
    color: "bg-green-100 text-green-700",
    available: true,
  },
  {
    id: "3",
    name: "Dr. Emily Rodriguez",
    specialty: "Cosmetic Dentistry",
    experience: "10 years",
    rating: 4.9,
    reviews: 412,
    education: "NYU College of Dentistry",
    certifications: ["AACD Member", "Lumineers Certified"],
    languages: ["English", "Portuguese"],
    bio: "Dr. Rodriguez combines artistry with dental expertise to deliver stunning smile transformations.",
    image: "ER",
    color: "bg-purple-100 text-purple-700",
    available: true,
  },
  {
    id: "4",
    name: "Dr. James Wilson",
    specialty: "Oral Surgery",
    experience: "20 years",
    rating: 4.9,
    reviews: 567,
    education: "Columbia University",
    certifications: ["Board Certified Oral Surgeon", "Fellow, AAOMS"],
    languages: ["English"],
    bio: "Dr. Wilson is a skilled oral surgeon with extensive experience in dental implants and complex extractions.",
    image: "JW",
    color: "bg-orange-100 text-orange-700",
    available: true,
  },
  {
    id: "5",
    name: "Dr. Amanda Foster",
    specialty: "Pediatric Dentistry",
    experience: "8 years",
    rating: 4.9,
    reviews: 289,
    education: "University of Michigan",
    certifications: ["Board Certified Pediatric Dentist", "Sedation Certified"],
    languages: ["English", "French"],
    bio: "Dr. Foster creates positive dental experiences for children with her gentle approach and fun personality.",
    image: "AF",
    color: "bg-pink-100 text-pink-700",
    available: true,
  },
  {
    id: "6",
    name: "Dr. David Park",
    specialty: "Endodontics",
    experience: "14 years",
    rating: 4.8,
    reviews: 198,
    education: "University of Pennsylvania",
    certifications: ["Board Certified Endodontist", "Microscope Certified"],
    languages: ["English", "Korean"],
    bio: "Dr. Park specializes in root canal therapy using advanced microscopic techniques for precise treatment.",
    image: "DP",
    color: "bg-teal-100 text-teal-700",
    available: true,
  },
  {
    id: "7",
    name: "Dr. Lisa Thompson",
    specialty: "Periodontics",
    experience: "16 years",
    rating: 4.9,
    reviews: 342,
    education: "Boston University",
    certifications: ["Board Certified Periodontist", "LANAP Certified"],
    languages: ["English"],
    bio: "Dr. Thompson is dedicated to helping patients achieve healthy gums and prevent periodontal disease.",
    image: "LT",
    color: "bg-indigo-100 text-indigo-700",
    available: false,
  },
  {
    id: "8",
    name: "Dr. Robert Martinez",
    specialty: "Prosthodontics",
    experience: "18 years",
    rating: 4.8,
    reviews: 276,
    education: "University of Southern California",
    certifications: ["Board Certified Prosthodontist", "Full Mouth Reconstruction Specialist"],
    languages: ["English", "Spanish"],
    bio: "Dr. Martinez excels in complex restorative cases, creating functional and aesthetic dental solutions.",
    image: "RM",
    color: "bg-amber-100 text-amber-700",
    available: true,
  },
]

const specialties = [
  "All Specialties",
  "General Dentistry",
  "Orthodontics",
  "Cosmetic Dentistry",
  "Oral Surgery",
  "Pediatric Dentistry",
  "Endodontics",
  "Periodontics",
  "Prosthodontics",
]

export default function DoctorsPage() {
  return (
    <div className="bg-background">
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-secondary/50 to-background py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="inline-flex items-center rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
              Our Team
            </div>
            <h1 className="mt-4 text-balance text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
              Meet Our Expert Dentists
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
              Our team of experienced dental professionals is dedicated to providing exceptional care
              in a comfortable, welcoming environment.
            </p>
          </div>

          {/* Search and Filter */}
          <div className="mx-auto mt-8 flex max-w-2xl flex-col gap-4 sm:flex-row">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input placeholder="Search doctors..." className="pl-9" />
            </div>
            <div className="flex flex-wrap gap-2">
              {specialties.slice(0, 4).map((specialty) => (
                <Badge
                  key={specialty}
                  variant={specialty === "All Specialties" ? "default" : "outline"}
                  className="cursor-pointer"
                >
                  {specialty}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Doctors Grid */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {doctors.map((doctor) => (
              <Card key={doctor.id} className="group overflow-hidden transition-all hover:shadow-lg">
                <CardContent className="p-6">
                  <div className="relative text-center">
                    {!doctor.available && (
                      <Badge variant="secondary" className="absolute -right-2 -top-2">
                        On Leave
                      </Badge>
                    )}
                    <div className={`mx-auto flex h-24 w-24 items-center justify-center rounded-full ${doctor.color} text-2xl font-bold`}>
                      {doctor.image}
                    </div>
                    <h3 className="mt-4 text-lg font-semibold text-foreground">{doctor.name}</h3>
                    <Badge variant="secondary" className="mt-2">{doctor.specialty}</Badge>
                    
                    <div className="mt-4 flex items-center justify-center gap-1">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span className="font-medium text-foreground">{doctor.rating}</span>
                      <span className="text-sm text-muted-foreground">({doctor.reviews})</span>
                    </div>

                    <div className="mt-4 space-y-2 text-sm text-muted-foreground">
                      <div className="flex items-center justify-center gap-2">
                        <GraduationCap className="h-4 w-4" />
                        <span className="truncate">{doctor.education}</span>
                      </div>
                      <div className="flex items-center justify-center gap-2">
                        <Award className="h-4 w-4" />
                        <span>{doctor.experience} experience</span>
                      </div>
                    </div>

                    <p className="mt-4 line-clamp-2 text-sm text-muted-foreground">{doctor.bio}</p>

                    <div className="mt-4 flex gap-2">
                      <Button variant="outline" size="sm" className="flex-1" asChild>
                        <Link href={`/doctors/${doctor.id}`}>Profile</Link>
                      </Button>
                      <Button size="sm" className="flex-1" disabled={!doctor.available} asChild>
                        <Link href={`/booking?doctor=${doctor.id}`}>Book</Link>
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Our Team */}
      <section className="bg-secondary/30 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-foreground sm:text-3xl">Why Choose Our Dental Team?</h2>
            <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
              Our dentists are among the best in the field, combining expertise with compassionate care.
            </p>
          </div>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <div className="text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Award className="h-8 w-8" />
              </div>
              <h3 className="mt-4 font-semibold text-foreground">Board Certified</h3>
              <p className="mt-2 text-sm text-muted-foreground">All our specialists are board certified in their respective fields.</p>
            </div>
            <div className="text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
                <GraduationCap className="h-8 w-8" />
              </div>
              <h3 className="mt-4 font-semibold text-foreground">Continuous Education</h3>
              <p className="mt-2 text-sm text-muted-foreground">Our team stays current with the latest dental techniques and technologies.</p>
            </div>
            <div className="text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Star className="h-8 w-8" />
              </div>
              <h3 className="mt-4 font-semibold text-foreground">Highly Rated</h3>
              <p className="mt-2 text-sm text-muted-foreground">Average 4.9 star rating based on thousands of patient reviews.</p>
            </div>
            <div className="text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
                <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="mt-4 font-semibold text-foreground">Multilingual Team</h3>
              <p className="mt-2 text-sm text-muted-foreground">We speak multiple languages to serve our diverse community.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-primary-foreground sm:text-3xl">
              Ready to Meet Your New Dentist?
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-primary-foreground/80">
              Schedule an appointment with one of our expert dentists today.
            </p>
            <div className="mt-8">
              <Button size="lg" variant="secondary" asChild>
                <Link href="/booking">
                  Book an Appointment
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
