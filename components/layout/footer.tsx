import Link from "next/link"
import { Phone, Mail, MapPin, Clock, Facebook, Instagram, Linkedin, Youtube, MessageCircle } from "lucide-react"

const footerLinks = {
  services: [
    { name: "Dental Implants", href: "/services/dental-implants" },
    { name: "Hollywood Smile", href: "/services/hollywood-smile" },
    { name: "Veneers", href: "/services/veneers" },
    { name: "Orthodontics", href: "/services/orthodontics" },
    { name: "Teeth Whitening", href: "/services/teeth-whitening" },
    { name: "Gum Treatment", href: "/services/gum-treatment" },
  ],
  company: [
    { name: "About Us", href: "/about" },
    { name: "Our Doctors", href: "/doctors" },
    { name: "Before & After", href: "/services" },
    { name: "Blog", href: "/blog" },
    { name: "Contact", href: "/contact" },
  ],
  patient: [
    { name: "Book Appointment", href: "/booking" },
    { name: "Patient Portal", href: "/login" },
    { name: "Cost Calculator", href: "/calculator" },
    { name: "FAQs", href: "/faq" },
    { name: "Rewards Program", href: "/patient/rewards" },
  ],
}

const socialLinks = [
  { name: "Facebook", icon: Facebook, href: "#" },
  { name: "Instagram", icon: Instagram, href: "#" },
  { name: "LinkedIn", icon: Linkedin, href: "#" },
  { name: "YouTube", icon: Youtube, href: "#" },
]

const certifications = [
  "ISO 9001 Certified",
  "JCI Accredited",
  "ITI Member",
  "ADA Member",
]

export function Footer() {
  return (
    <footer className="bg-[#17324D]">
      {/* Main Footer */}
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-5">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-[#3A88C9]">
                <svg className="h-6 w-6 text-white" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2C8.5 2 5.5 5 5.5 8.5c0 2.5 1.5 4.5 3.5 5.5v6.5c0 .8.7 1.5 1.5 1.5h3c.8 0 1.5-.7 1.5-1.5V14c2-1 3.5-3 3.5-5.5C18.5 5 15.5 2 12 2z"/>
                </svg>
              </div>
              <div>
                <span className="text-xl font-bold text-white">LumiDental</span>
                <span className="block text-xs text-white/50">Premium Dental Care</span>
              </div>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/60">
              Experience world-class dental care with our team of internationally trained specialists.
              We combine advanced technology with personalized care for exceptional results.
            </p>

            {/* Contact Info */}
            <div className="mt-6 space-y-3">
              <a href="tel:+1234567890" className="flex items-center gap-3 text-sm text-white/70 transition-colors hover:text-white">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/10">
                  <Phone className="h-4 w-4" />
                </div>
                <span>+1 (234) 567-890</span>
              </a>
              <a href="mailto:info@centerdental.com" className="flex items-center gap-3 text-sm text-white/70 transition-colors hover:text-white">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/10">
                  <Mail className="h-4 w-4" />
                </div>
                <span>info@centerdental.com</span>
              </a>
              <div className="flex items-center gap-3 text-sm text-white/70">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/10">
                  <MapPin className="h-4 w-4" />
                </div>
                <span>123 Dental Street, Medical City</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-white/70">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/10">
                  <Clock className="h-4 w-4" />
                </div>
                <span>Sun-Thu: 9:00 AM - 8:00 PM</span>
              </div>
            </div>

            {/* WhatsApp CTA */}
            <a
              href="https://wa.me/1234567890"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#25D366] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#25D366]/90"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp Us
            </a>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">Services</h3>
            <ul className="mt-5 space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-sm text-white/60 transition-colors hover:text-white">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">Company</h3>
            <ul className="mt-5 space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-sm text-white/60 transition-colors hover:text-white">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Patient Resources */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">Patient</h3>
            <ul className="mt-5 space-y-3">
              {footerLinks.patient.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-sm text-white/60 transition-colors hover:text-white">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Certifications */}
        <div className="mt-12 border-t border-white/10 pt-8">
          <div className="flex flex-wrap items-center justify-center gap-6">
            {certifications.map((cert) => (
              <div key={cert} className="flex items-center gap-2 rounded-full bg-white/5 px-4 py-2">
                <div className="h-2 w-2 rounded-full bg-[#D4B583]" />
                <span className="text-xs font-medium text-white/70">{cert}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10 bg-[#0D1F33]">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-6 sm:px-6 md:flex-row lg:px-8">
          <p className="text-sm text-white/50">
            &copy; {new Date().getFullYear()} LumiDental. All rights reserved.
          </p>
          
          {/* Social Links */}
          <div className="flex items-center gap-3">
            {socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.href}
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/5 text-white/60 transition-colors hover:bg-white/10 hover:text-white"
              >
                <social.icon className="h-4 w-4" />
                <span className="sr-only">{social.name}</span>
              </a>
            ))}
          </div>
          
          {/* Legal Links */}
          <div className="flex items-center gap-4 text-sm text-white/50">
            <Link href="/privacy" className="transition-colors hover:text-white">Privacy Policy</Link>
            <span>|</span>
            <Link href="/terms" className="transition-colors hover:text-white">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
