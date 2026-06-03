import { Award, Shield, Medal, CheckCircle, Star } from "lucide-react"

const certifications = [
  {
    name: "ITI Fellow",
    description: "International Team for Implantology",
    icon: Medal,
  },
  {
    name: "AACD Member",
    description: "American Academy of Cosmetic Dentistry",
    icon: Award,
  },
  {
    name: "ISO 9001",
    description: "Quality Management Certified",
    icon: Shield,
  },
  {
    name: "JCI Accredited",
    description: "Joint Commission International",
    icon: CheckCircle,
  },
  {
    name: "ADA Member",
    description: "American Dental Association",
    icon: Star,
  },
]

export function AccreditedSection() {
  return (
    <section className="bg-white py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-balance text-2xl font-bold text-[#17324D] sm:text-3xl">
            Trusted Dental Excellence
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-[#607388]">
            Backed by experience, technology, and patient-centered care
          </p>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-center gap-8 lg:gap-12">
          {certifications.map((cert) => (
            <div 
              key={cert.name} 
              className="group flex flex-col items-center text-center"
            >
              <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-[#DCEEFF] to-[#F7F9FC] shadow-lg transition-all group-hover:shadow-xl group-hover:shadow-primary/10">
                <cert.icon className="h-10 w-10 text-primary" />
              </div>
              <h3 className="mt-4 text-sm font-semibold text-[#17324D]">{cert.name}</h3>
              <p className="mt-1 text-xs text-[#607388]">{cert.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
