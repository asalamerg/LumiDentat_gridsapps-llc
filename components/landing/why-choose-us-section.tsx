import { Shield, Stethoscope, Target, MessageSquare, Heart, CalendarCheck } from "lucide-react"

const features = [
  {
    icon: Stethoscope,
    title: "Specialist Dental Team",
    description: "Our team of experienced specialists covers all dental disciplines, from implantology to orthodontics and cosmetic dentistry.",
  },
  {
    icon: Target,
    title: "Digital Diagnosis & Planning",
    description: "Advanced 3D imaging, digital X-rays, and AI-assisted treatment planning for precise and predictable results.",
  },
  {
    icon: Heart,
    title: "Personalized Treatment Plans",
    description: "Every patient receives a customized treatment plan tailored to their unique needs, goals, and budget.",
  },
  {
    icon: MessageSquare,
    title: "Transparent Communication",
    description: "Clear explanations of procedures, honest pricing, and no hidden costs. You always know what to expect.",
  },
  {
    icon: Shield,
    title: "Premium Patient Comfort",
    description: "Modern facilities designed for your comfort with sedation options and a relaxing environment.",
  },
  {
    icon: CalendarCheck,
    title: "Long-Term Follow-Up",
    description: "Comprehensive aftercare and regular check-ups to ensure lasting results and optimal oral health.",
  },
]

export function WhyChooseUsSection() {
  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#D4B583]/30 bg-[#D4B583]/10 px-4 py-2 text-sm font-medium text-[#D4B583]">
            Why Choose Us
          </div>
          <h2 className="mt-6 text-balance text-3xl font-bold tracking-tight text-[#17324D] sm:text-4xl lg:text-5xl">
            The LumiDental Difference
          </h2>
          <p className="mt-4 text-lg text-[#607388]">
            We combine clinical excellence with genuine care to deliver an exceptional dental experience
            that puts your comfort and results first.
          </p>
        </div>

        {/* Features Grid */}
        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <div 
              key={feature.title}
              className="group relative rounded-2xl border border-border/50 bg-gradient-to-b from-white to-[#F7F9FC]/50 p-8 transition-all duration-300 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/5"
            >
              {/* Icon */}
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-primary/10 to-[#DCEEFF] transition-all group-hover:from-primary group-hover:to-[#3A88C9]">
                <feature.icon className="h-7 w-7 text-primary transition-colors group-hover:text-white" />
              </div>

              {/* Content */}
              <h3 className="text-xl font-semibold text-[#17324D]">
                {feature.title}
              </h3>
              <p className="mt-3 leading-relaxed text-[#607388]">
                {feature.description}
              </p>

              {/* Decorative number */}
              <div className="absolute right-6 top-6 text-6xl font-bold text-[#DCEEFF]/50">
                {String(index + 1).padStart(2, '0')}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
