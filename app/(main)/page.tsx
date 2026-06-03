import { HeroSection } from "@/components/landing/hero-section"
import { AccreditedSection } from "@/components/landing/accredited-section"
import { WhyChooseUsSection } from "@/components/landing/why-choose-us-section"
import { ServicesSection } from "@/components/landing/services-section"
import { PatientJourneySection } from "@/components/landing/patient-journey-section"
import { BeforeAfterSection } from "@/components/landing/before-after-section"
import { DoctorsSection } from "@/components/landing/doctors-section"
import { TechnologySection } from "@/components/landing/technology-section"
import { TestimonialsSection } from "@/components/landing/testimonials-section"
import { BlogPreviewSection } from "@/components/landing/blog-preview-section"
import { BookingSection } from "@/components/landing/booking-section"
import { CTASection } from "@/components/landing/cta-section"

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AccreditedSection />
      <WhyChooseUsSection />
      <ServicesSection />
      <PatientJourneySection />
      <BeforeAfterSection />
      <DoctorsSection />
      <TechnologySection />
      <TestimonialsSection />
      <BlogPreviewSection />
      <BookingSection />
      <CTASection />
    </>
  )
}
