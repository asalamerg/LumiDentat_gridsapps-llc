import { MessageCircle, Scan, FileText, Stethoscope, Heart } from "lucide-react"

const steps = [
  {
    number: "01",
    icon: MessageCircle,
    title: "Online or In-Clinic Consultation",
    description: "Book a free consultation online or visit our clinic. Our team will discuss your concerns and goals.",
  },
  {
    number: "02",
    icon: Scan,
    title: "Digital Diagnosis & Smile Assessment",
    description: "Advanced 3D imaging and digital scans to analyze your dental health and design your perfect smile.",
  },
  {
    number: "03",
    icon: FileText,
    title: "Personalized Treatment Plan",
    description: "Receive a detailed treatment plan with clear pricing, timeline, and expected outcomes.",
  },
  {
    number: "04",
    icon: Stethoscope,
    title: "Treatment Execution by Specialists",
    description: "Expert specialists perform your treatment using the latest technology and techniques.",
  },
  {
    number: "05",
    icon: Heart,
    title: "Follow-Up & Long-Term Support",
    description: "Comprehensive aftercare, regular check-ups, and ongoing support for lasting results.",
  },
]

export function PatientJourneySection() {
  return (
    <section className="bg-gradient-to-b from-[#17324D] to-[#0D5C9F] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium text-white backdrop-blur-sm">
            Your Journey
          </div>
          <h2 className="mt-6 text-balance text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Your Smile Journey, Step by Step
          </h2>
          <p className="mt-4 text-lg text-white/70">
            From your first consultation to your perfect smile, we guide you through every step
            with care, expertise, and transparency.
          </p>
        </div>

        {/* Timeline - Desktop */}
        <div className="mt-16 hidden lg:block">
          <div className="relative">
            {/* Connection Line */}
            <div className="absolute left-0 right-0 top-12 h-1 bg-gradient-to-r from-[#D4B583]/30 via-[#D4B583] to-[#D4B583]/30" />
            
            {/* Steps */}
            <div className="relative grid grid-cols-5 gap-6">
              {steps.map((step, index) => (
                <div key={step.number} className="flex flex-col items-center text-center">
                  {/* Icon Circle */}
                  <div className="relative z-10 mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-white shadow-xl shadow-black/20">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-primary to-[#3A88C9]">
                      <step.icon className="h-8 w-8 text-white" />
                    </div>
                  </div>
                  
                  {/* Number Badge */}
                  <div className="mb-3 inline-flex items-center rounded-full bg-[#D4B583] px-3 py-1 text-sm font-bold text-[#17324D]">
                    Step {step.number}
                  </div>
                  
                  {/* Content */}
                  <h3 className="mb-2 text-lg font-semibold text-white">
                    {step.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-white/60">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Timeline - Mobile */}
        <div className="mt-12 space-y-6 lg:hidden">
          {steps.map((step, index) => (
            <div key={step.number} className="relative flex gap-6">
              {/* Line */}
              {index < steps.length - 1 && (
                <div className="absolute left-7 top-20 h-full w-0.5 bg-gradient-to-b from-[#D4B583] to-[#D4B583]/30" />
              )}
              
              {/* Icon */}
              <div className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-white shadow-lg">
                <step.icon className="h-6 w-6 text-primary" />
              </div>
              
              {/* Content */}
              <div className="flex-1 pb-8">
                <div className="mb-2 inline-flex items-center rounded-full bg-[#D4B583] px-3 py-0.5 text-xs font-bold text-[#17324D]">
                  Step {step.number}
                </div>
                <h3 className="text-lg font-semibold text-white">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/60">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
