import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Phone, ArrowRight, MessageCircle, Calculator, Sparkles } from "lucide-react"

export function CTASection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#0D5C9F] via-[#17324D] to-[#0D5C9F] py-20 lg:py-28">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,white,transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_70%,white,transparent_50%)]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium text-white backdrop-blur-sm">
            <Sparkles className="h-4 w-4" />
            Start Your Smile Journey Today
          </div>

          {/* Heading */}
          <h2 className="mt-8 text-balance text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Ready to Transform Your Smile?
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-white/70">
            Take the first step towards the smile you deserve. Book a free consultation today
            and discover how we can help you achieve your perfect smile.
          </p>

          {/* CTA Buttons */}
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button 
              size="lg" 
              className="w-full bg-white px-8 py-6 text-base font-semibold text-[#0D5C9F] shadow-xl hover:bg-white/90 sm:w-auto"
              asChild
            >
              <Link href="/booking">
                Book Free Consultation
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <a
              href="https://wa.me/1234567890"
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#25D366] px-8 py-4 text-base font-semibold text-white shadow-xl transition-colors hover:bg-[#25D366]/90 sm:w-auto"
            >
              <MessageCircle className="h-5 w-5" />
              WhatsApp Us
            </a>
          </div>

          {/* Secondary Actions */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-sm text-white/70">
            <a href="tel:+1234567890" className="flex items-center gap-2 transition-colors hover:text-white">
              <Phone className="h-4 w-4" />
              +1 (234) 567-890
            </a>
            <span className="hidden text-white/30 sm:inline">|</span>
            <Link href="/calculator" className="flex items-center gap-2 transition-colors hover:text-white">
              <Calculator className="h-4 w-4" />
              Cost Calculator
            </Link>
          </div>
        </div>

        {/* Trust Indicators */}
        <div className="mt-16 grid grid-cols-2 gap-6 sm:grid-cols-4">
          <div className="text-center">
            <div className="text-3xl font-bold text-[#D4B583]">20+</div>
            <div className="mt-1 text-sm text-white/60">Years Experience</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-[#D4B583]">28K+</div>
            <div className="mt-1 text-sm text-white/60">Happy Patients</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-[#D4B583]">4.9</div>
            <div className="mt-1 text-sm text-white/60">Patient Rating</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-[#D4B583]">45+</div>
            <div className="mt-1 text-sm text-white/60">Awards</div>
          </div>
        </div>
      </div>
    </section>
  )
}
