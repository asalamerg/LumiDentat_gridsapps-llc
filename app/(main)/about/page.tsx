import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowRight, Award, Heart, Shield, Target, Users, Clock, Check } from "lucide-react"

const values = [
  {
    icon: Heart,
    title: "Patient-Centered Care",
    description: "Your comfort and well-being are our top priorities. We listen, understand, and provide personalized care.",
  },
  {
    icon: Shield,
    title: "Excellence & Quality",
    description: "We use the latest technology and techniques to deliver the highest quality dental care.",
  },
  {
    icon: Users,
    title: "Family Atmosphere",
    description: "We treat every patient like family, creating a warm and welcoming environment for all ages.",
  },
  {
    icon: Target,
    title: "Continuous Improvement",
    description: "Our team stays current with the latest advances in dentistry through ongoing education.",
  },
]

const milestones = [
  { year: "2005", event: "LumiDental founded with a vision for exceptional care" },
  { year: "2010", event: "Expanded to a state-of-the-art facility with 10 treatment rooms" },
  { year: "2015", event: "Introduced advanced digital imaging and CAD/CAM technology" },
  { year: "2018", event: "Achieved Joint Commission accreditation" },
  { year: "2020", event: "Launched virtual consultations and enhanced safety protocols" },
  { year: "2023", event: "Celebrated serving over 50,000 patients" },
]

const stats = [
  { value: "15+", label: "Years of Excellence" },
  { value: "50K+", label: "Happy Patients" },
  { value: "8", label: "Expert Dentists" },
  { value: "4.9", label: "Average Rating" },
]

export default function AboutPage() {
  return (
    <div className="bg-background">
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-secondary/50 to-background py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <div className="inline-flex items-center rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
                About Us
              </div>
              <h1 className="mt-4 text-balance text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
                Your Trusted Partner in Dental Health
              </h1>
              <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
                Since 2005, LumiDental has been dedicated to providing exceptional dental care
                to our community. Our mission is simple: to help every patient achieve optimal
                oral health while ensuring a comfortable and positive experience.
              </p>
              <p className="mt-4 text-muted-foreground">
                We combine advanced technology with a gentle, personalized approach to create
                smiles that last a lifetime. Our team of experienced professionals is committed
                to excellence in every aspect of dental care.
              </p>
              <div className="mt-8">
                <Button asChild>
                  <Link href="/booking">
                    Schedule a Visit
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat) => (
                <Card key={stat.label} className="text-center">
                  <CardContent className="p-6">
                    <div className="text-4xl font-bold text-primary">{stat.value}</div>
                    <div className="mt-2 text-sm text-muted-foreground">{stat.label}</div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-2">
            <Card className="bg-primary text-primary-foreground">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold">Our Mission</h2>
                <p className="mt-4 text-primary-foreground/90">
                  To provide comprehensive, compassionate dental care that transforms lives through
                  healthy smiles. We are committed to making quality dental services accessible to
                  everyone while maintaining the highest standards of clinical excellence.
                </p>
              </CardContent>
            </Card>
            <Card className="bg-secondary">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold text-foreground">Our Vision</h2>
                <p className="mt-4 text-muted-foreground">
                  To be the leading dental practice in our community, recognized for exceptional
                  patient care, innovative treatments, and a commitment to continuous improvement.
                  We envision a world where everyone has access to quality dental care.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-secondary/30 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-foreground">Our Core Values</h2>
            <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
              These principles guide everything we do at LumiDental.
            </p>
          </div>

          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => (
              <Card key={value.title} className="text-center">
                <CardContent className="p-6">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <value.icon className="h-7 w-7" />
                  </div>
                  <h3 className="mt-4 font-semibold text-foreground">{value.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-foreground">Our Journey</h2>
            <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
              Key milestones in our history of providing exceptional dental care.
            </p>
          </div>

          <div className="mt-12">
            <div className="relative">
              <div className="absolute left-1/2 h-full w-0.5 -translate-x-1/2 bg-border" />
              <div className="space-y-8">
                {milestones.map((milestone, index) => (
                  <div key={milestone.year} className={`relative flex items-center ${index % 2 === 0 ? "justify-start" : "justify-end"}`}>
                    <div className={`w-5/12 ${index % 2 === 0 ? "pr-8 text-right" : "pl-8 text-left"}`}>
                      <Card>
                        <CardContent className="p-4">
                          <div className="font-bold text-primary">{milestone.year}</div>
                          <p className="mt-1 text-sm text-muted-foreground">{milestone.event}</p>
                        </CardContent>
                      </Card>
                    </div>
                    <div className="absolute left-1/2 flex h-4 w-4 -translate-x-1/2 items-center justify-center rounded-full bg-primary" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-secondary/30 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <h2 className="text-3xl font-bold text-foreground">Why Choose LumiDental?</h2>
              <p className="mt-4 text-muted-foreground">
                We go above and beyond to provide an exceptional dental experience.
                Here&apos;s what sets us apart:
              </p>
              <div className="mt-8 space-y-4">
                {[
                  "State-of-the-art technology and equipment",
                  "Comprehensive range of dental services",
                  "Experienced, board-certified specialists",
                  "Comfortable, modern facilities",
                  "Flexible scheduling and extended hours",
                  "Transparent pricing and payment options",
                  "Warm, friendly staff dedicated to your comfort",
                  "Strong infection control and safety protocols",
                ].map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <Check className="h-5 w-5 shrink-0 text-primary" />
                    <span className="text-foreground">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Card className="p-6 text-center">
                <Award className="mx-auto h-10 w-10 text-primary" />
                <h3 className="mt-4 font-semibold text-foreground">Award Winning</h3>
                <p className="mt-2 text-sm text-muted-foreground">Recognized for excellence in dental care</p>
              </Card>
              <Card className="p-6 text-center">
                <Shield className="mx-auto h-10 w-10 text-primary" />
                <h3 className="mt-4 font-semibold text-foreground">Accredited</h3>
                <p className="mt-2 text-sm text-muted-foreground">Joint Commission certified practice</p>
              </Card>
              <Card className="p-6 text-center">
                <Users className="mx-auto h-10 w-10 text-primary" />
                <h3 className="mt-4 font-semibold text-foreground">Community</h3>
                <p className="mt-2 text-sm text-muted-foreground">Active in local health initiatives</p>
              </Card>
              <Card className="p-6 text-center">
                <Clock className="mx-auto h-10 w-10 text-primary" />
                <h3 className="mt-4 font-semibold text-foreground">Convenient</h3>
                <p className="mt-2 text-sm text-muted-foreground">Extended hours and easy scheduling</p>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-primary-foreground sm:text-3xl">
              Experience the LumiDental Difference
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-primary-foreground/80">
              Join thousands of satisfied patients who trust us with their dental health.
              Schedule your appointment today!
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button size="lg" variant="secondary" asChild>
                <Link href="/booking">
                  Book an Appointment
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/10" asChild>
                <Link href="/doctors">Meet Our Team</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
