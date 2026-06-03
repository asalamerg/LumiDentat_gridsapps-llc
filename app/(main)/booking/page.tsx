"use client"

import { useState } from "react"
import { useEffect } from "react"
import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Calendar } from "@/components/ui/calendar"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import { 
  CalendarIcon, 
  Clock, 
  User, 
  Stethoscope, 
  CheckCircle, 
  ArrowRight, 
  ArrowLeft,
  Phone,
  Mail,
  MessageSquare
} from "lucide-react"
import { format } from "date-fns"
import { cn } from "@/lib/utils"

const services = [
  { id: "checkup", name: "General Check-up", duration: "30 min", price: "$75" },
  { id: "cleaning", name: "Teeth Cleaning", duration: "45 min", price: "$100" },
  { id: "whitening", name: "Teeth Whitening", duration: "60 min", price: "$299" },
  { id: "filling", name: "Dental Filling", duration: "45 min", price: "$150+" },
  { id: "extraction", name: "Tooth Extraction", duration: "30 min", price: "$150+" },
  { id: "root-canal", name: "Root Canal", duration: "90 min", price: "$700+" },
  { id: "consultation", name: "Consultation", duration: "30 min", price: "$50" },
  { id: "emergency", name: "Emergency Visit", duration: "Varies", price: "$100+" },
]

const doctors = [
  { id: "any", name: "Any Available Doctor", specialty: "First Available" },
  { id: "1", name: "Dr. Sarah Johnson", specialty: "General Dentistry", image: "SJ", color: "bg-blue-100 text-blue-700" },
  { id: "2", name: "Dr. Michael Chen", specialty: "Orthodontics", image: "MC", color: "bg-green-100 text-green-700" },
  { id: "3", name: "Dr. Emily Rodriguez", specialty: "Cosmetic Dentistry", image: "ER", color: "bg-purple-100 text-purple-700" },
  { id: "4", name: "Dr. James Wilson", specialty: "Oral Surgery", image: "JW", color: "bg-orange-100 text-orange-700" },
  { id: "5", name: "Dr. Amanda Foster", specialty: "Pediatric Dentistry", image: "AF", color: "bg-pink-100 text-pink-700" },
]

const timeSlots = [
  { time: "09:00", label: "9:00 AM", available: true },
  { time: "09:30", label: "9:30 AM", available: true },
  { time: "10:00", label: "10:00 AM", available: false },
  { time: "10:30", label: "10:30 AM", available: true },
  { time: "11:00", label: "11:00 AM", available: true },
  { time: "11:30", label: "11:30 AM", available: true },
  { time: "14:00", label: "2:00 PM", available: true },
  { time: "14:30", label: "2:30 PM", available: false },
  { time: "15:00", label: "3:00 PM", available: true },
  { time: "15:30", label: "3:30 PM", available: true },
  { time: "16:00", label: "4:00 PM", available: true },
  { time: "16:30", label: "4:30 PM", available: true },
]

type Step = "service" | "doctor" | "datetime" | "info" | "confirm"

export default function BookingPage() {
  const searchParams = useSearchParams()
  const preSelectedService = searchParams.get("service")
  const [currentStep, setCurrentStep] = useState<Step>("service")
  const [selectedService, setSelectedService] = useState<string>("")
  const [selectedDoctor, setSelectedDoctor] = useState<string>("")
  const [selectedDate, setSelectedDate] = useState<Date>()
  const [selectedTime, setSelectedTime] = useState<string>("")
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    isNewPatient: true,
    notes: "",
    reminders: {
      email: true,
      sms: true,
      whatsapp: false,
    },
  })
  

  const steps: { key: Step; label: string }[] = [
    { key: "service", label: "Service" },
    { key: "doctor", label: "Doctor" },
    { key: "datetime", label: "Date & Time" },
    { key: "info", label: "Your Info" },
    { key: "confirm", label: "Confirm" },
  ]

  const currentStepIndex = steps.findIndex(s => s.key === currentStep)

  

  const goToNextStep = () => {
    const nextIndex = currentStepIndex + 1
    if (nextIndex < steps.length) {
      setCurrentStep(steps[nextIndex].key)
    }
  }

  const goToPreviousStep = () => {
    const prevIndex = currentStepIndex - 1
    if (prevIndex >= 0) {
      setCurrentStep(steps[prevIndex].key)
    }
  }

  const handleSubmit = () => {
    // Handle booking submission
    console.log("Booking submitted:", {
      service: selectedService,
      doctor: selectedDoctor,
      date: selectedDate,
      time: selectedTime,
      ...formData,
    })
  }

  const selectedServiceData = services.find(s => s.id === selectedService)
  const selectedDoctorData = doctors.find(d => d.id === selectedDoctor)

  
useEffect(() => {
    if (preSelectedService && !selectedService) {
      // Try exact match first
      const exactMatch = services.find(s => s.id === preSelectedService)
      
      if (exactMatch) {
        setSelectedService(preSelectedService)
      } else {
        // Smart fallback matching
        const lowerPre = preSelectedService.toLowerCase()
        
        const fallback = services.find(s => 
          s.id.toLowerCase().includes(lowerPre) || 
          s.name.toLowerCase().includes(lowerPre) ||
          lowerPre.includes(s.id.toLowerCase())
        )
        
        if (fallback) {
          setSelectedService(fallback.id)
        } else {
          // If no match, still set it so user sees something
          setSelectedService(preSelectedService)
        }
      }
    }
  }, [preSelectedService])


  useEffect(() => {
    if (preSelectedService && !selectedService) {
      setSelectedService(preSelectedService)
    }
  }, [preSelectedService])

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <section className="bg-gradient-to-b from-secondary/50 to-background py-8">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-foreground">Book Your Appointment</h1>
            <p className="mt-2 text-muted-foreground">
              Schedule your visit in just a few simple steps
            </p>
          </div>

          {/* Progress Steps */}
          <div className="mt-8">
            <div className="flex items-center justify-between">
              {steps.map((step, index) => (
                <div key={step.key} className="flex items-center">
                  <div className="flex flex-col items-center">
                    <div
                      className={cn(
                        "flex h-10 w-10 items-center justify-center rounded-full border-2 text-sm font-medium transition-colors",
                        index <= currentStepIndex
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-muted bg-background text-muted-foreground"
                      )}
                    >
                      {index < currentStepIndex ? (
                        <CheckCircle className="h-5 w-5" />
                      ) : (
                        index + 1
                      )}
                    </div>
                    <span className={cn(
                      "mt-2 text-xs font-medium",
                      index <= currentStepIndex ? "text-foreground" : "text-muted-foreground"
                    )}>
                      {step.label}
                    </span>
                  </div>
                  {index < steps.length - 1 && (
                    <div
                      className={cn(
                        "mx-2 h-0.5 w-12 sm:w-20",
                        index < currentStepIndex ? "bg-primary" : "bg-muted"
                      )}
                    />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-8">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Card>
            <CardContent className="p-6">
              {/* Step 1: Select Service */}
              {currentStep === "service" && (
                <div>
                  <h2 className="text-xl font-semibold text-foreground">Select a Service</h2>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Choose the type of dental service you need
                  </p>
                  <div className="mt-6 grid gap-3 sm:grid-cols-2">
                    {services.map((service) => (
                      <div
                        key={service.id}
                        onClick={() => setSelectedService(service.id)}
                        className={cn(
                          "cursor-pointer rounded-lg border-2 p-4 transition-all hover:border-primary/50",
                          selectedService === service.id
                            ? "border-primary bg-primary/5"
                            : "border-border"
                        )}
                      >
                        <div className="flex items-start justify-between">
                          <div>
                            <h3 className="font-medium text-foreground">{service.name}</h3>
                            <div className="mt-1 flex items-center gap-3 text-sm text-muted-foreground">
                              <span className="flex items-center gap-1">
                                <Clock className="h-3 w-3" />
                                {service.duration}
                              </span>
                              <span className="font-medium text-primary">{service.price}</span>
                            </div>
                          </div>
                          <div
                            className={cn(
                              "h-5 w-5 rounded-full border-2 transition-colors",
                              selectedService === service.id
                                ? "border-primary bg-primary"
                                : "border-muted"
                            )}
                          >
                            {selectedService === service.id && (
                              <CheckCircle className="h-full w-full text-primary-foreground" />
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Step 2: Select Doctor */}
              {currentStep === "doctor" && (
                <div>
                  <h2 className="text-xl font-semibold text-foreground">Select a Doctor</h2>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Choose your preferred dentist or select any available
                  </p>
                  <div className="mt-6 grid gap-3 sm:grid-cols-2">
                    {doctors.map((doctor) => (
                      <div
                        key={doctor.id}
                        onClick={() => setSelectedDoctor(doctor.id)}
                        className={cn(
                          "cursor-pointer rounded-lg border-2 p-4 transition-all hover:border-primary/50",
                          selectedDoctor === doctor.id
                            ? "border-primary bg-primary/5"
                            : "border-border"
                        )}
                      >
                        <div className="flex items-center gap-4">
                          {doctor.id !== "any" ? (
                            <div className={`flex h-12 w-12 items-center justify-center rounded-full ${doctor.color} text-sm font-bold`}>
                              {doctor.image}
                            </div>
                          ) : (
                            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-muted">
                              <User className="h-6 w-6 text-muted-foreground" />
                            </div>
                          )}
                          <div className="flex-1">
                            <h3 className="font-medium text-foreground">{doctor.name}</h3>
                            <p className="text-sm text-muted-foreground">{doctor.specialty}</p>
                          </div>
                          <div
                            className={cn(
                              "h-5 w-5 rounded-full border-2 transition-colors",
                              selectedDoctor === doctor.id
                                ? "border-primary bg-primary"
                                : "border-muted"
                            )}
                          >
                            {selectedDoctor === doctor.id && (
                              <CheckCircle className="h-full w-full text-primary-foreground" />
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Step 3: Select Date & Time */}
              {currentStep === "datetime" && (
                <div>
                  <h2 className="text-xl font-semibold text-foreground">Select Date & Time</h2>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Choose your preferred appointment date and time
                  </p>
                  <div className="mt-6 grid gap-8 lg:grid-cols-2">
                    <div>
                      <Label className="mb-2 block">Select Date</Label>
                      <Calendar
                        mode="single"
                        selected={selectedDate}
                        onSelect={setSelectedDate}
                        disabled={(date) => date < new Date() || date.getDay() === 0}
                        className="rounded-lg border"
                      />
                    </div>
                    <div>
                      <Label className="mb-2 block">Select Time</Label>
                      {selectedDate ? (
                        <div className="grid grid-cols-3 gap-2">
                          {timeSlots.map((slot) => (
                            <Button
                              key={slot.time}
                              type="button"
                              variant={selectedTime === slot.time ? "default" : "outline"}
                              disabled={!slot.available}
                              onClick={() => setSelectedTime(slot.time)}
                              className={cn(
                                "h-auto py-3",
                                !slot.available && "opacity-50"
                              )}
                            >
                              {slot.label}
                            </Button>
                          ))}
                        </div>
                      ) : (
                        <div className="flex h-48 items-center justify-center rounded-lg border border-dashed">
                          <p className="text-sm text-muted-foreground">
                            Please select a date first
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* Step 4: Patient Information */}
              {currentStep === "info" && (
                <div>
                  <h2 className="text-xl font-semibold text-foreground">Your Information</h2>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Please provide your contact details
                  </p>
                  <div className="mt-6 space-y-4">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="space-y-2">
                        <Label htmlFor="firstName">First Name *</Label>
                        <Input
                          id="firstName"
                          placeholder="John"
                          value={formData.firstName}
                          onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="lastName">Last Name *</Label>
                        <Input
                          id="lastName"
                          placeholder="Doe"
                          value={formData.lastName}
                          onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                          required
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email">Email *</Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="john@example.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number *</Label>
                      <Input
                        id="phone"
                        type="tel"
                        placeholder="+1 (555) 000-0000"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        required
                      />
                    </div>

                    <div className="flex items-center gap-2">
                      <Checkbox
                        id="newPatient"
                        checked={formData.isNewPatient}
                        onCheckedChange={(checked) => setFormData({ ...formData, isNewPatient: checked as boolean })}
                      />
                      <Label htmlFor="newPatient" className="text-sm">
                        I am a new patient
                      </Label>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="notes">Additional Notes (Optional)</Label>
                      <Textarea
                        id="notes"
                        placeholder="Any specific concerns or requirements..."
                        rows={3}
                        value={formData.notes}
                        onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                      />
                    </div>

                    <div className="space-y-3">
                      <Label>Appointment Reminders</Label>
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <Checkbox
                            id="emailReminder"
                            checked={formData.reminders.email}
                            onCheckedChange={(checked) => 
                              setFormData({ 
                                ...formData, 
                                reminders: { ...formData.reminders, email: checked as boolean } 
                              })
                            }
                          />
                          <Label htmlFor="emailReminder" className="flex items-center gap-2 text-sm">
                            <Mail className="h-4 w-4" />
                            Email reminders
                          </Label>
                        </div>
                        <div className="flex items-center gap-2">
                          <Checkbox
                            id="smsReminder"
                            checked={formData.reminders.sms}
                            onCheckedChange={(checked) => 
                              setFormData({ 
                                ...formData, 
                                reminders: { ...formData.reminders, sms: checked as boolean } 
                              })
                            }
                          />
                          <Label htmlFor="smsReminder" className="flex items-center gap-2 text-sm">
                            <Phone className="h-4 w-4" />
                            SMS reminders
                          </Label>
                        </div>
                        <div className="flex items-center gap-2">
                          <Checkbox
                            id="whatsappReminder"
                            checked={formData.reminders.whatsapp}
                            onCheckedChange={(checked) => 
                              setFormData({ 
                                ...formData, 
                                reminders: { ...formData.reminders, whatsapp: checked as boolean } 
                              })
                            }
                          />
                          <Label htmlFor="whatsappReminder" className="flex items-center gap-2 text-sm">
                            <MessageSquare className="h-4 w-4" />
                            WhatsApp reminders
                          </Label>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Step 5: Confirmation */}
              {currentStep === "confirm" && (
                <div>
                  <h2 className="text-xl font-semibold text-foreground">Confirm Your Appointment</h2>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Please review your appointment details before confirming
                  </p>
                  <div className="mt-6 space-y-6">
                    <div className="rounded-lg bg-secondary/50 p-6">
                      <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                          <div className="text-sm font-medium text-muted-foreground">Service</div>
                          <div className="mt-1 flex items-center gap-2">
                            <Stethoscope className="h-4 w-4 text-primary" />
                            <span className="font-medium text-foreground">
                              {selectedServiceData?.name}
                            </span>
                          </div>
                          <div className="mt-1 text-sm text-muted-foreground">
                            {selectedServiceData?.duration} • {selectedServiceData?.price}
                          </div>
                        </div>
                        <div>
                          <div className="text-sm font-medium text-muted-foreground">Doctor</div>
                          <div className="mt-1 flex items-center gap-2">
                            <User className="h-4 w-4 text-primary" />
                            <span className="font-medium text-foreground">
                              {selectedDoctorData?.name}
                            </span>
                          </div>
                          <div className="mt-1 text-sm text-muted-foreground">
                            {selectedDoctorData?.specialty}
                          </div>
                        </div>
                        <div>
                          <div className="text-sm font-medium text-muted-foreground">Date & Time</div>
                          <div className="mt-1 flex items-center gap-2">
                            <CalendarIcon className="h-4 w-4 text-primary" />
                            <span className="font-medium text-foreground">
                              {selectedDate && format(selectedDate, "EEEE, MMMM d, yyyy")}
                            </span>
                          </div>
                          <div className="mt-1 flex items-center gap-2 text-sm text-muted-foreground">
                            <Clock className="h-3 w-3" />
                            {timeSlots.find(t => t.time === selectedTime)?.label}
                          </div>
                        </div>
                        <div>
                          <div className="text-sm font-medium text-muted-foreground">Patient</div>
                          <div className="mt-1 font-medium text-foreground">
                            {formData.firstName} {formData.lastName}
                          </div>
                          <div className="mt-1 text-sm text-muted-foreground">
                            {formData.email}
                          </div>
                          <div className="text-sm text-muted-foreground">
                            {formData.phone}
                          </div>
                        </div>
                      </div>
                      {formData.notes && (
                        <div className="mt-4 border-t pt-4">
                          <div className="text-sm font-medium text-muted-foreground">Notes</div>
                          <p className="mt-1 text-sm text-foreground">{formData.notes}</p>
                        </div>
                      )}
                    </div>

                    <div className="rounded-lg border border-primary/20 bg-primary/5 p-4">
                      <div className="flex items-start gap-3">
                        <CheckCircle className="mt-0.5 h-5 w-5 text-primary" />
                        <div className="text-sm">
                          <p className="font-medium text-foreground">Confirmation & Reminders</p>
                          <p className="mt-1 text-muted-foreground">
                            You will receive appointment confirmation via{" "}
                            {[
                              formData.reminders.email && "email",
                              formData.reminders.sms && "SMS",
                              formData.reminders.whatsapp && "WhatsApp",
                            ]
                              .filter(Boolean)
                              .join(", ") || "email"}.
                            We&apos;ll also send you a reminder 24 hours before your appointment.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Navigation Buttons */}
              <div className="mt-8 flex items-center justify-between">
                <Button
                  variant="outline"
                  onClick={goToPreviousStep}
                  disabled={currentStepIndex === 0}
                >
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Back
                </Button>

                {currentStep === "confirm" ? (
                  <Button onClick={handleSubmit}>
                    Confirm Booking
                    <CheckCircle className="ml-2 h-4 w-4" />
                  </Button>
                ) : (
                  <Button
                    onClick={goToNextStep}
                    disabled={
                      (currentStep === "service" && !selectedService) ||
                      (currentStep === "doctor" && !selectedDoctor) ||
                      (currentStep === "datetime" && (!selectedDate || !selectedTime)) ||
                      (currentStep === "info" && (!formData.firstName || !formData.lastName || !formData.email || !formData.phone))
                    }
                  >
                    Continue
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Help Section */}
          <div className="mt-8 text-center">
            <p className="text-sm text-muted-foreground">
              Need help? Call us at{" "}
              <a href="tel:+1234567890" className="font-medium text-primary hover:underline">
                (123) 456-7890
              </a>{" "}
              or{" "}
              <Link href="/contact" className="font-medium text-primary hover:underline">
                contact us online
              </Link>
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
