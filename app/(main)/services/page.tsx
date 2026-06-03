import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, Stethoscope, Sparkles, Smile, Activity, Shield, Clock, Heart, Eye, Zap, Syringe, Scissors, Droplet } from "lucide-react"

const services = [
  {
    id: "general",
    title: "General Dentistry",
    description: "Comprehensive dental exams, cleanings, fillings, and preventive care for your whole family.",
    longDescription: "Our general dentistry services focus on maintaining and improving your oral health through regular check-ups, professional cleanings, and preventive treatments. We identify issues early and provide personalized care plans.",
    icon: Stethoscope,
    image: "bg-blue-100",
    treatments: ["Dental Exams", "Professional Cleanings", "Dental Fillings", "Root Canals", "Tooth Extractions", "Preventive Care"],
    priceRange: "$75 - $500",
  },
  {
    id: "cosmetic",
    title: "Cosmetic Dentistry",
    description: "Transform your smile with veneers, bonding, and aesthetic treatments designed for you.",
    longDescription: "Achieve the smile of your dreams with our cosmetic dentistry services. From teeth whitening to complete smile makeovers, we use the latest techniques to enhance your appearance.",
    icon: Sparkles,
    image: "bg-pink-100",
    treatments: ["Teeth Whitening", "Dental Veneers", "Dental Bonding", "Smile Makeovers", "Gum Contouring", "Tooth Reshaping"],
    priceRange: "$200 - $2,000",
  },
  {
    id: "orthodontics",
    title: "Orthodontics",
    description: "Straighten your teeth with braces, clear aligners, and modern orthodontic solutions.",
    longDescription: "Our orthodontic treatments help correct misaligned teeth and jaws for a healthier bite and beautiful smile. We offer traditional braces, clear aligners, and other advanced solutions.",
    icon: Smile,
    image: "bg-green-100",
    treatments: ["Traditional Braces", "Clear Aligners", "Invisalign", "Retainers", "Jaw Correction", "Early Intervention"],
    priceRange: "$2,000 - $6,000",
  },
  {
    id: "implants",
    title: "Dental Implants",
    description: "Permanent tooth replacement solutions that look, feel, and function like natural teeth.",
    longDescription: "Dental implants are the gold standard for replacing missing teeth. Our expert surgeons use advanced techniques to provide natural-looking, long-lasting results.",
    icon: Activity,
    image: "bg-purple-100",
    treatments: ["Single Implants", "Multiple Implants", "All-on-4", "Implant-Supported Dentures", "Bone Grafting", "Sinus Lifts"],
    priceRange: "$1,500 - $5,000",
  },
  {
    id: "whitening",
    title: "Teeth Whitening",
    description: "Professional whitening treatments for a brighter, more confident smile.",
    longDescription: "Get noticeably whiter teeth with our professional whitening services. We offer in-office treatments and take-home kits for lasting results.",
    icon: Shield,
    image: "bg-yellow-100",
    treatments: ["In-Office Whitening", "Take-Home Kits", "Laser Whitening", "Touch-Up Treatments", "Sensitivity-Free Options"],
    priceRange: "$200 - $600",
  },
  {
    id: "emergency",
    title: "Emergency Care",
    description: "Immediate dental care for urgent situations, available when you need it most.",
    longDescription: "Dental emergencies can happen anytime. Our team is ready to provide fast, effective treatment for toothaches, broken teeth, and other urgent dental issues.",
    icon: Clock,
    image: "bg-red-100",
    treatments: ["Severe Toothaches", "Broken Teeth", "Knocked-Out Teeth", "Lost Fillings", "Dental Abscesses", "Trauma Care"],
    priceRange: "$100 - $800",
  },
  {
    id: "pediatric",
    title: "Pediatric Dentistry",
    description: "Gentle, specialized dental care for children in a fun and friendly environment.",
    longDescription: "We make dental visits enjoyable for kids! Our pediatric specialists are trained to handle the unique dental needs of children with patience and care.",
    icon: Heart,
    image: "bg-orange-100",
    treatments: ["Child Check-Ups", "Sealants", "Fluoride Treatments", "Space Maintainers", "Early Orthodontics", "Cavity Prevention"],
    priceRange: "$50 - $400",
  },
  {
    id: "periodontics",
    title: "Periodontics",
    description: "Specialized treatment for gum disease and other conditions affecting tooth-supporting structures.",
    longDescription: "Healthy gums are essential for overall oral health. Our periodontists specialize in diagnosing and treating gum disease and other periodontal conditions.",
    icon: Eye,
    image: "bg-teal-100",
    treatments: ["Deep Cleaning", "Gum Disease Treatment", "Gum Grafting", "Crown Lengthening", "Pocket Reduction", "Maintenance Therapy"],
    priceRange: "$200 - $1,500",
  },
  {
    id: "endodontics",
    title: "Endodontics",
    description: "Root canal therapy and other treatments to save damaged or infected teeth.",
    longDescription: "When a tooth is severely damaged or infected, root canal therapy can save it. Our endodontists use advanced techniques for comfortable, effective treatment.",
    icon: Zap,
    image: "bg-indigo-100",
    treatments: ["Root Canal Therapy", "Retreatment", "Apicoectomy", "Cracked Tooth Repair", "Dental Trauma Care", "Pain Management"],
    priceRange: "$500 - $1,500",
  },
  {
    id: "oral-surgery",
    title: "Oral Surgery",
    description: "Surgical procedures including wisdom teeth removal and jaw surgery.",
    longDescription: "Our oral surgeons perform a wide range of surgical procedures with precision and care, from simple extractions to complex jaw surgeries.",
    icon: Scissors,
    image: "bg-slate-100",
    treatments: ["Wisdom Teeth Removal", "Tooth Extractions", "Jaw Surgery", "Facial Reconstruction", "TMJ Treatment", "Biopsy Procedures"],
    priceRange: "$200 - $3,000",
  },
  {
    id: "sedation",
    title: "Sedation Dentistry",
    description: "Comfortable, anxiety-free dental care with various sedation options.",
    longDescription: "Dental anxiety shouldn't keep you from getting the care you need. We offer multiple sedation options to ensure your comfort during treatment.",
    icon: Droplet,
    image: "bg-cyan-100",
    treatments: ["Nitrous Oxide", "Oral Sedation", "IV Sedation", "General Anesthesia", "Anxiety Management", "Pain-Free Procedures"],
    priceRange: "$100 - $500",
  },
  {
    id: "prosthodontics",
    title: "Prosthodontics",
    description: "Custom dentures, bridges, and other prosthetic solutions for missing teeth.",
    longDescription: "Replace missing teeth and restore your smile with our prosthodontic services. We create custom prosthetics that look natural and function perfectly.",
    icon: Syringe,
    image: "bg-rose-100",
    treatments: ["Full Dentures", "Partial Dentures", "Dental Bridges", "Dental Crowns", "Inlays & Onlays", "Smile Restoration"],
    priceRange: "$300 - $4,000",
  },
]

export default function ServicesPage() {
  return (
    <div className="bg-background">
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-secondary/50 to-background py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="inline-flex items-center rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
              Our Services
            </div>
            <h1 className="mt-4 text-balance text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
              Comprehensive Dental Care
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
              From routine check-ups to advanced procedures, we offer a full range of dental services
              to meet all your oral health needs.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <Card key={service.id} className="group flex flex-col overflow-hidden transition-all hover:shadow-lg hover:border-primary/50">
                <div className={`${service.image} p-6`}>
                  <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-background/80 text-primary shadow-sm">
                    <service.icon className="h-8 w-8" />
                  </div>
                </div>
                <CardHeader className="flex-1">
                  <CardTitle className="text-xl">{service.title}</CardTitle>
                  <CardDescription className="mt-2">{service.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="mb-4 flex flex-wrap gap-2">
                    {service.treatments.slice(0, 3).map((treatment) => (
                      <Badge key={treatment} variant="secondary">{treatment}</Badge>
                    ))}
                    {service.treatments.length > 3 && (
                      <Badge variant="outline">+{service.treatments.length - 3} more</Badge>
                    )}
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-primary">{service.priceRange}</span>
                    <Button variant="ghost" size="sm" asChild>
                      <Link href={`/services/${service.id}`}>
                        Learn More
                        <ArrowRight className="ml-1 h-4 w-4" />
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-balance text-3xl font-bold tracking-tight text-primary-foreground">
              Not Sure Which Service You Need?
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-primary-foreground/80">
              Schedule a consultation with one of our dentists. We&apos;ll evaluate your oral health
              and recommend the best treatment options for you.
            </p>
            <div className="mt-8">
              <Button size="lg" variant="secondary" asChild>
                <Link href="/booking">
                  Book a Consultation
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
