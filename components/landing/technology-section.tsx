import { Scan, Monitor, Zap, Cpu, Microscope, Radio } from "lucide-react"

const technologies = [
  {
    icon: Scan,
    title: "3D Smile Design",
    description: "Digital smile simulation to preview your results before treatment begins.",
  },
  {
    icon: Monitor,
    title: "CBCT 3D Scanning",
    description: "Advanced cone beam imaging for precise diagnosis and treatment planning.",
  },
  {
    icon: Cpu,
    title: "Digital Impressions",
    description: "Comfortable, accurate digital scans replacing traditional molds.",
  },
  {
    icon: Microscope,
    title: "Intraoral Scanner",
    description: "High-resolution scanning for perfect-fitting restorations.",
  },
  {
    icon: Zap,
    title: "Laser Dentistry",
    description: "Minimally invasive treatments with faster healing times.",
  },
  {
    icon: Radio,
    title: "AI-Assisted Diagnosis",
    description: "Artificial intelligence for enhanced treatment accuracy.",
  },
]

export function TechnologySection() {
  return (
    <section className="bg-[#F7F9FC] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Content Side */}
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-white px-4 py-2 text-sm font-medium text-primary shadow-sm">
              Advanced Technology
            </div>
            <h2 className="mt-6 text-balance text-3xl font-bold tracking-tight text-[#17324D] sm:text-4xl">
              State-of-the-Art Dental Technology
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-[#607388]">
              We invest in the latest dental technology to provide you with more accurate diagnoses,
              comfortable treatments, and predictable results. Our digital-first approach ensures
              precision at every step.
            </p>

            {/* Technology Grid */}
            <div className="mt-10 grid gap-6 sm:grid-cols-2">
              {technologies.map((tech) => (
                <div key={tech.title} className="flex gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary/10 to-[#DCEEFF]">
                    <tech.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#17324D]">{tech.title}</h3>
                    <p className="mt-1 text-sm text-[#607388]">{tech.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Image Side */}
          <div className="relative">
            <div className="relative aspect-square overflow-hidden rounded-3xl bg-gradient-to-br from-[#0D5C9F] to-[#17324D] shadow-2xl shadow-primary/20">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center text-white">
                  <div className="mx-auto mb-4 flex h-24 w-24 items-center justify-center rounded-full bg-white/10 backdrop-blur-sm">
                    <Cpu className="h-12 w-12" />
                  </div>
                  <p className="text-xl font-semibold">Digital Excellence</p>
                  <p className="mt-2 text-sm opacity-70">Precision Technology for Perfect Results</p>
                </div>
              </div>
              
              {/* Decorative Elements */}
              <div className="absolute -left-4 -top-4 h-24 w-24 rounded-full bg-[#D4B583]/20 blur-2xl" />
              <div className="absolute -bottom-4 -right-4 h-32 w-32 rounded-full bg-[#3A88C9]/20 blur-2xl" />
            </div>

            {/* Floating Badge */}
            <div className="absolute -bottom-6 -left-6 rounded-2xl bg-white p-5 shadow-xl">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#D4B583]/20">
                  <Monitor className="h-6 w-6 text-[#D4B583]" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-[#17324D]">100%</div>
                  <div className="text-sm text-[#607388]">Digital Workflow</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
