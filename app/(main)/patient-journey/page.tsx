import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowRight, Calendar, UserCheck, Stethoscope, Award, Heart } from "lucide-react"

const journeySteps = [
  {
    step: 1,
    title: "Online or In-Clinic Consultation",
    description: "Book a free consultation with one of our specialists. We listen to your concerns and goals.",
    icon: Calendar,
    duration: "30–45 minutes",
  },
  {
    step: 2,
    title: "Digital Diagnosis & Smile Assessment",
    description: "We use advanced 3D scanning, X-rays, and AI-powered smile analysis to create your personalized treatment plan.",
    icon: Stethoscope,
    duration: "1–2 visits",
  },
  {
    step: 3,
    title: "Personalized Treatment Plan",
    description: "You receive a clear, transparent treatment plan with timeline, costs, and expected results.",
    icon: UserCheck,
    duration: "Same day",
  },
  {
    step: 4,
    title: "Treatment Execution",
    description: "Your treatment is performed by expert doctors using the latest technology in a comfortable, modern clinic.",
    icon: Award,
    duration: "Varies by treatment",
  },
  {
    step: 5,
    title: "Follow-Up & Long-Term Care",
    description: "We provide detailed aftercare instructions and schedule regular check-ups to ensure lasting results.",
    icon: Heart,
    duration: "Ongoing",
  },
]

export default function PatientJourneyPage() {
  return (
    <div className="bg-background">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#0D5C9F] to-[#17324D] py-20 text-white">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <div className="inline-flex items-center rounded-full bg-white/10 px-4 py-1.5 text-sm font-medium">
            Your Smile Journey
          </div>
          <h1 className="mt-6 text-balance text-4xl font-bold tracking-tight sm:text-5xl">
            Your Journey to a Beautiful Smile
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-white/80">
            We’ve designed a clear, stress-free process from your first consultation to your final result. 
            Here’s exactly what to expect at every step.
          </p>
          <div className="mt-10">
            <Button size="lg" variant="secondary" asChild>
              <Link href="/booking">
                Start Your Journey
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-foreground">5 Simple Steps to Your New Smile</h2>
            <p className="mt-4 text-muted-foreground max-w-md mx-auto">
              Every journey is unique, but this is the typical path our patients follow.
            </p>
          </div>

          <div className="space-y-12">
            {journeySteps.map((step, index) => (
              <div key={index} className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-start">
                {/* Step Number & Icon */}
                <div className="flex-shrink-0">
                  <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                    <step.icon className="h-10 w-10" />
                  </div>
                  <div className="mt-4 text-center">
                    <div className="text-sm font-semibold text-primary">STEP {step.step}</div>
                    <div className="text-xs text-muted-foreground mt-1">{step.duration}</div>
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1">
                  <h3 className="text-2xl font-semibold text-foreground">{step.title}</h3>
                  <p className="mt-3 text-lg text-muted-foreground leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why This Process Matters */}
      <section className="bg-[#F7F9FC] py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-foreground">Why Our Process Works</h2>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            <Card className="border-0 shadow-sm">
              <CardContent className="p-8">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <Award className="h-7 w-7" />
                </div>
                <h4 className="mt-6 text-xl font-semibold">Transparent & Clear</h4>
                <p className="mt-3 text-muted-foreground">
                  You always know exactly what’s happening, how long it will take, and how much it costs.
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-sm">
              <CardContent className="p-8">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <Stethoscope className="h-7 w-7" />
                </div>
                <h4 className="mt-6 text-xl font-semibold">Technology-Driven</h4>
                <p className="mt-3 text-muted-foreground">
                  We use the latest digital tools so you can see your results before we even begin.
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-sm">
              <CardContent className="p-8">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <Heart className="h-7 w-7" />
                </div>
                <h4 className="mt-6 text-xl font-semibold">Long-Term Support</h4>
                <p className="mt-3 text-muted-foreground">
                  We don’t just finish your treatment — we help you maintain your beautiful smile for years.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-primary text-white">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold">Ready to Begin Your Smile Journey?</h2>
          <p className="mt-4 text-lg text-white/80">
            Book your free consultation today and take the first step toward the smile you’ve always wanted.
          </p>
          <div className="mt-10">
            <Button size="lg" variant="secondary" asChild>
              <Link href="/booking">
                Book Free Consultation
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
          <p className="mt-4 text-sm text-white/60">No obligation • 100% confidential</p>
        </div>
      </section>
    </div>
  )
}