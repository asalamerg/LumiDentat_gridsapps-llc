"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { CalendarIcon, Clock, CheckCircle, MessageCircle, ArrowRight, Sparkles } from "lucide-react"
import { format } from "date-fns"
import { cn } from "@/lib/utils"

const services = [
  { value: "implants", label: "Dental Implants" },
  { value: "hollywood", label: "Hollywood Smile" },
  { value: "veneers", label: "Veneers" },
  { value: "whitening", label: "Teeth Whitening" },
  { value: "orthodontics", label: "Orthodontics" },
  { value: "consultation", label: "Free Consultation" },
]

const timeSlots = [
  "09:00", "09:30", "10:00", "10:30",
  "11:00", "11:30", "14:00", "14:30",
  "15:00", "15:30", "16:00", "16:30",
]

const benefits = [
  {
    icon: CheckCircle,
    title: "Easy Online Booking",
    description: "Book anytime, anywhere, 24/7 from any device",
  },
  {
    icon: Clock,
    title: "Instant Confirmation",
    description: "Receive immediate confirmation via email and SMS",
  },
  {
    icon: MessageCircle,
    title: "WhatsApp Reminders",
    description: "Get appointment reminders directly on WhatsApp",
  },
  {
    icon: Sparkles,
    title: "Free Consultation",
    description: "First consultation is free for new patients",
  },
]

export function BookingSection() {
  const [date, setDate] = useState<Date>()
  const [selectedTime, setSelectedTime] = useState<string>()
  const router = useRouter()

  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
          {/* Content Side */}
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-[#DCEEFF]/50 px-4 py-2 text-sm font-medium text-primary">
              <CalendarIcon className="h-4 w-4" />
              Book Online
            </div>
            <h2 className="mt-6 text-balance text-3xl font-bold tracking-tight text-[#17324D] sm:text-4xl">
              Schedule Your Appointment in Minutes
            </h2>
            <p className="mt-4 text-lg text-[#607388]">
              Book your appointment online in just a few clicks. Choose your preferred service, date, and time,
              and we&apos;ll confirm via WhatsApp.
            </p>

            {/* Benefits */}
            <div className="mt-10 grid gap-6 sm:grid-cols-2">
              {benefits.map((benefit) => (
                <div key={benefit.title} className="flex gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary/10 to-[#DCEEFF]">
                    <benefit.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#17324D]">{benefit.title}</h3>
                    <p className="mt-1 text-sm text-[#607388]">{benefit.description}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Alternative CTA */}
            <div className="mt-10 rounded-2xl bg-[#F7F9FC] p-6">
              <p className="text-sm font-medium text-[#17324D]">Prefer to talk to someone?</p>
              <p className="mt-1 text-sm text-[#607388]">Call us or WhatsApp for instant assistance</p>
              <div className="mt-4 flex flex-wrap gap-3">
                <a
                  href="tel:+1234567890"
                  className="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2.5 text-sm font-medium text-[#17324D] shadow-sm transition-colors hover:bg-[#DCEEFF]/30"
                >
                  <Clock className="h-4 w-4" />
                  +1 (234) 567-890
                </a>
                <a
                  href="https://wa.me/1234567890"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#25D366] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#25D366]/90"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp Us
                </a>
              </div>
            </div>
          </div>

          {/* Form Card */}
          <Card className="overflow-hidden border-0 shadow-2xl shadow-primary/10">
            {/* Header */}
            <div className="bg-gradient-to-r from-[#0D5C9F] to-[#3A88C9] px-6 py-5">
              <h3 className="text-xl font-semibold text-white">Book Your Visit</h3>
              <p className="mt-1 text-sm text-white/70">Fill in the details below</p>
            </div>

            <CardContent className="p-6">
              <form className="space-y-5">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="firstName" className="text-[#17324D]">First Name</Label>
                    <Input 
                      id="firstName" 
                      placeholder="John" 
                      className="border-border bg-[#F7F9FC]/50 focus:border-primary focus:bg-white"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone" className="text-[#17324D]">Phone Number</Label>
                    <Input 
                      id="phone" 
                      type="tel" 
                      placeholder="+1 (555) 000-0000"
                      className="border-border bg-[#F7F9FC]/50 focus:border-primary focus:bg-white"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label className="text-[#17324D]">Service</Label>
                  <Select>
                    <SelectTrigger className="border-border bg-[#F7F9FC]/50 focus:border-primary focus:bg-white">
                      <SelectValue placeholder="Select a service" />
                    </SelectTrigger>
                    <SelectContent>
                      {services.map((service) => (
                        <SelectItem key={service.value} value={service.value}>
                          {service.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label className="text-[#17324D]">Preferred Date</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className={cn(
                          "w-full justify-start border-border bg-[#F7F9FC]/50 text-left font-normal hover:bg-white",
                          !date && "text-muted-foreground"
                        )}
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {date ? format(date, "PPP") : "Select a date"}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        mode="single"
                        selected={date}
                        onSelect={setDate}
                        initialFocus
                        disabled={(date) => date < new Date() || date.getDay() === 5}
                      />
                    </PopoverContent>
                  </Popover>
                </div>

                <div className="space-y-2">
                  <Label className="text-[#17324D]">Preferred Time</Label>
                  <div className="grid grid-cols-4 gap-2">
                    {timeSlots.slice(0, 8).map((time) => (
                      <Button
                        key={time}
                        type="button"
                        variant={selectedTime === time ? "default" : "outline"}
                        size="sm"
                        className={cn(
                          "text-xs transition-all",
                          selectedTime === time 
                            ? "bg-primary text-white shadow-lg shadow-primary/20" 
                            : "border-border bg-[#F7F9FC]/50 hover:border-primary/30 hover:bg-[#DCEEFF]/30"
                        )}
                        onClick={() => setSelectedTime(time)}
                      >
                        {time}
                      </Button>
                    ))}
                  </div>
                </div>

                <Button
  type="button"
  onClick={() => router.push("/booking")}
  className="w-full bg-primary py-6 text-base font-semibold shadow-lg shadow-primary/20 hover:bg-primary/90"
  size="lg"
>
  Book Appointment
  <ArrowRight className="ml-2 h-5 w-5" />
</Button>

                <p className="text-center text-xs text-[#607388]">
                  By booking, you agree to our{" "}
                  <Link href="/terms" className="text-primary underline hover:text-primary/80">Terms</Link>
                  {" "}and{" "}
                  <Link href="/privacy" className="text-primary underline hover:text-primary/80">Privacy Policy</Link>
                </p>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
