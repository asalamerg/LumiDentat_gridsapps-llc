"use client"

import Link from "next/link"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Menu, Phone, MessageCircle, User, ChevronDown } from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

const navigation = [
  { name: "Home", href: "/" },
  { 
    name: "Services", 
    href: "/services",
    children: [
      { name: "Dental Implants", href: "/services/dental-implants" },
      { name: "Hollywood Smile", href: "/services/hollywood-smile" },
      { name: "Veneers", href: "/services/veneers" },
      { name: "Orthodontics", href: "/services/orthodontics" },
      { name: "Teeth Whitening", href: "/services/teeth-whitening" },
      { name: "View All Services", href: "/services" },
    ]
  },
  { name: "Doctors", href: "/doctors" },
  { name: "Before & After", href: "/before-after" },
  { name: "Testimonials", href: "/testimonials" },
  { name: "Media Center", href: "/media-center" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
]

export function Header() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      {/* Top Bar */}
      <div className="hidden border-b border-border/50 bg-[#17324D] text-white sm:block">
        <div className="mx-auto flex h-10 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-6 text-sm">
            <a 
              href="tel:+1234567890" 
              className="flex items-center gap-2 transition-colors hover:text-[#D4B583]"
            >
              <Phone className="h-4 w-4" />
              <span>+1 (234) 567-890</span>
            </a>
            <span className="hidden text-white/50 lg:inline">|</span>
            <span className="hidden text-white/80 lg:inline">Sun - Thu: 9:00 AM - 8:00 PM</span>
          </div>
          <div className="flex items-center gap-4">
            <a 
              href="https://wa.me/1234567890" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm transition-colors hover:text-[#25D366]"
            >
              <MessageCircle className="h-4 w-4" />
              <span>WhatsApp</span>
            </a>
            <Link 
              href="/login" 
              className="flex items-center gap-2 text-sm transition-colors hover:text-[#D4B583]"
            >
              <User className="h-4 w-4" />
              <span>Patient Login</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className="sticky top-0 z-50 w-full border-b border-border/50 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80">
        <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-[#3A88C9] shadow-lg shadow-primary/20">
              <svg className="h-6 w-6 text-white" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C8.5 2 5.5 5 5.5 8.5c0 2.5 1.5 4.5 3.5 5.5v6.5c0 .8.7 1.5 1.5 1.5h3c.8 0 1.5-.7 1.5-1.5V14c2-1 3.5-3 3.5-5.5C18.5 5 15.5 2 12 2z"/>
              </svg>
            </div>
            <div className="hidden flex-col sm:flex">
              <span className="text-xl font-bold text-[#17324D]">LumiDental</span>
              <span className="text-xs text-[#607388]">Premium Dental Care</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-1 lg:flex">
            {navigation.map((item) => (
              item.children ? (
                <DropdownMenu key={item.name}>
                  <DropdownMenuTrigger className="flex items-center gap-1 rounded-lg px-4 py-2 text-sm font-medium text-[#607388] transition-colors hover:bg-[#DCEEFF]/50 hover:text-primary">
                    {item.name}
                    <ChevronDown className="h-4 w-4" />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="start" className="w-56">
                    {item.children.map((child) => (
                      <DropdownMenuItem key={child.name} asChild>
                        <Link href={child.href} className="cursor-pointer">
                          {child.name}
                        </Link>
                      </DropdownMenuItem>
                    ))}
                    
                    {/* === LAST 3 ITEMS ADDED === */}
                    <DropdownMenuSeparator />
                    <DropdownMenuItem asChild>
                      <Link href="/smile-simulation" className="cursor-pointer font-medium text-primary">
                        ✨ Smile Simulation
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/smile-assessment" className="cursor-pointer font-medium text-primary">
                        ✨ Smile Assessment
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/calculator" className="cursor-pointer font-medium text-primary">
                        ✨ Cost Calculator
                      </Link>
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <Link
                  key={item.name}
                  href={item.href}
                  className="rounded-lg px-4 py-2 text-sm font-medium text-[#607388] transition-colors hover:bg-[#DCEEFF]/50 hover:text-primary"
                >
                  {item.name}
                </Link>
              )
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden items-center gap-3 lg:flex">
            <a
              href="https://wa.me/1234567890"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-lg bg-[#25D366]/10 px-4 py-2.5 text-sm font-medium text-[#25D366] transition-colors hover:bg-[#25D366]/20"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp
            </a>
            <Button 
              asChild 
              className="bg-primary px-6 font-semibold shadow-lg shadow-primary/20 hover:bg-primary/90"
            >
              <Link href="/booking">Book Appointment</Link>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild className="lg:hidden">
              <Button variant="ghost" size="icon" className="h-10 w-10">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Toggle menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[320px] p-0">
              <div className="flex h-full flex-col">
                {/* Mobile Header */}
                <div className="border-b border-border p-6">
                  <Link href="/" onClick={() => setIsOpen(false)} className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-[#3A88C9]">
                      <svg className="h-5 w-5 text-white" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 2C8.5 2 5.5 5 5.5 8.5c0 2.5 1.5 4.5 3.5 5.5v6.5c0 .8.7 1.5 1.5 1.5h3c.8 0 1.5-.7 1.5-1.5V14c2-1 3.5-3 3.5-5.5C18.5 5 15.5 2 12 2z"/>
                      </svg>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-lg font-bold text-[#17324D]">LumiDental</span>
                      <span className="text-xs text-[#607388]">Premium Dental Care</span>
                    </div>
                  </Link>
                </div>

                {/* Mobile Navigation */}
                <nav className="flex-1 overflow-y-auto p-6">
                  <div className="flex flex-col gap-2">
                    {navigation.map((item) => (
                      <div key={item.name}>
                        <Link
                          href={item.href}
                          onClick={() => setIsOpen(false)}
                          className="flex items-center justify-between rounded-lg px-4 py-3 text-base font-medium text-[#17324D] transition-colors hover:bg-[#DCEEFF]/50"
                        >
                          {item.name}
                          {item.children && <ChevronDown className="h-4 w-4 text-[#607388]" />}
                        </Link>
                        {item.children && (
                          <div className="ml-4 mt-1 flex flex-col gap-1">
                            {item.children.slice(0, -1).map((child) => (
                              <Link
                                key={child.name}
                                href={child.href}
                                onClick={() => setIsOpen(false)}
                                className="rounded-lg px-4 py-2 text-sm text-[#607388] transition-colors hover:bg-[#DCEEFF]/50 hover:text-primary"
                              >
                                {child.name}
                              </Link>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}

                    {/* === LAST 3 ITEMS IN MOBILE MENU === */}
                    <div className="mt-4 border-t pt-4">
                      <div className="px-4 text-xs font-semibold text-[#607388] mb-2">INTERACTIVE TOOLS</div>
                      <Link
                        href="/smile-simulation"
                        onClick={() => setIsOpen(false)}
                        className="flex items-center rounded-lg px-4 py-3 text-base font-medium text-primary hover:bg-[#DCEEFF]/50"
                      >
                        ✨ Smile Simulation
                      </Link>
                      <Link
                        href="/smile-assessment"
                        onClick={() => setIsOpen(false)}
                        className="flex items-center rounded-lg px-4 py-3 text-base font-medium text-primary hover:bg-[#DCEEFF]/50"
                      >
                        ✨ Smile Assessment
                      </Link>
                      <Link
                        href="/calculator"
                        onClick={() => setIsOpen(false)}
                        className="flex items-center rounded-lg px-4 py-3 text-base font-medium text-primary hover:bg-[#DCEEFF]/50"
                      >
                        ✨ Cost Calculator
                      </Link>
                    </div>
                  </div>
                </nav>

                {/* Mobile Actions */}
                <div className="border-t border-border p-6">
                  <div className="flex flex-col gap-3">
                    <Button asChild className="w-full bg-primary font-semibold">
                      <Link href="/booking" onClick={() => setIsOpen(false)}>
                        Book Appointment
                      </Link>
                    </Button>
                    <a
                      href="https://wa.me/1234567890"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 rounded-lg bg-[#25D366] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#25D366]/90"
                    >
                      <MessageCircle className="h-4 w-4" />
                      WhatsApp Us
                    </a>
                    <Button variant="outline" asChild className="w-full">
                      <Link href="/login" onClick={() => setIsOpen(false)}>
                        <User className="mr-2 h-4 w-4" />
                        Patient Login
                      </Link>
                    </Button>
                  </div>
                  <div className="mt-6 text-center">
                    <a href="tel:+1234567890" className="text-sm text-[#607388]">
                      <Phone className="mr-2 inline-block h-4 w-4" />
                      +1 (234) 567-890
                    </a>
                  </div>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </header>

      {/* Floating WhatsApp Button (Mobile) */}
      <a
        href="https://wa.me/1234567890"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-[#25D366]/30 transition-transform hover:scale-110 lg:hidden"
        aria-label="Contact us on WhatsApp"
      >
        <MessageCircle className="h-6 w-6" />
      </a>
    </>
  )
}