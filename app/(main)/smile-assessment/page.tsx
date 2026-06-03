"use client"

import { useState } from "react"
import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Progress } from "@/components/ui/progress"
import { Smile, ArrowRight, ArrowLeft, CheckCircle, Phone, Calendar, Sparkles } from "lucide-react"

const questions = [
  {
    id: 1,
    question: "How would you rate your current smile?",
    type: "rating",
    options: [
      { value: "1", label: "Very Unhappy", emoji: "😔" },
      { value: "2", label: "Unhappy", emoji: "😕" },
      { value: "3", label: "Neutral", emoji: "😐" },
      { value: "4", label: "Happy", emoji: "🙂" },
      { value: "5", label: "Very Happy", emoji: "😊" },
    ],
  },
  {
    id: 2,
    question: "What concerns you most about your smile?",
    type: "multiple",
    options: [
      { value: "color", label: "Tooth Color/Staining" },
      { value: "alignment", label: "Crooked/Misaligned Teeth" },
      { value: "gaps", label: "Gaps Between Teeth" },
      { value: "missing", label: "Missing Teeth" },
      { value: "chips", label: "Chipped or Damaged Teeth" },
      { value: "gums", label: "Gum Issues" },
      { value: "other", label: "Other" },
    ],
  },
  {
    id: 3,
    question: "Have you had any dental treatments before?",
    type: "single",
    options: [
      { value: "none", label: "No previous treatments" },
      { value: "basic", label: "Basic (cleanings, fillings)" },
      { value: "cosmetic", label: "Cosmetic (whitening, bonding)" },
      { value: "major", label: "Major (crowns, implants, braces)" },
    ],
  },
  {
    id: 4,
    question: "What is your primary goal?",
    type: "single",
    options: [
      { value: "whitening", label: "Whiter, Brighter Teeth" },
      { value: "straighten", label: "Straighter Teeth" },
      { value: "replace", label: "Replace Missing Teeth" },
      { value: "complete", label: "Complete Smile Makeover" },
      { value: "maintain", label: "Maintain Current Health" },
    ],
  },
  {
    id: 5,
    question: "When would you like to start treatment?",
    type: "single",
    options: [
      { value: "asap", label: "As soon as possible" },
      { value: "1month", label: "Within 1 month" },
      { value: "3months", label: "Within 3 months" },
      { value: "exploring", label: "Just exploring options" },
    ],
  },
]

export default function SmileAssessmentPage() {
  const [currentStep, setCurrentStep] = useState(0)
  const [answers, setAnswers] = useState<Record<number, string | string[]>>({})
  const [contactInfo, setContactInfo] = useState({ name: "", phone: "", email: "" })
  const [isSubmitted, setIsSubmitted] = useState(false)

  const totalSteps = questions.length + 1 // +1 for contact info
  const progress = ((currentStep + 1) / totalSteps) * 100

  const handleAnswer = (questionId: number, value: string, isMultiple = false) => {
    if (isMultiple) {
      const current = (answers[questionId] as string[]) || []
      const updated = current.includes(value)
        ? current.filter(v => v !== value)
        : [...current, value]
      setAnswers({ ...answers, [questionId]: updated })
    } else {
      setAnswers({ ...answers, [questionId]: value })
    }
  }

  const canProceed = () => {
    if (currentStep < questions.length) {
      const answer = answers[questions[currentStep].id]
      return answer && (Array.isArray(answer) ? answer.length > 0 : true)
    }
    return contactInfo.name && contactInfo.phone
  }

  const handleNext = () => {
    if (currentStep < totalSteps - 1) {
      setCurrentStep(currentStep + 1)
    }
  }

  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleSubmit = () => {
    // In a real app, this would send to backend
    setIsSubmitted(true)
  }

  if (isSubmitted) {
    return (
      <main className="min-h-screen bg-[#F7F9FC]">
        <div className="mx-auto max-w-2xl px-4 py-20 text-center">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-green-100">
            <CheckCircle className="h-10 w-10 text-green-600" />
          </div>
          <h1 className="mt-6 text-3xl font-bold text-[#17324D]">Thank You!</h1>
          <p className="mt-4 text-lg text-[#607388]">
            We have received your smile assessment. Our team will review your responses and contact you within 24 hours with personalized recommendations.
          </p>

          <Card className="mt-8 border-0 bg-gradient-to-br from-[#0D5C9F] to-[#3A88C9] text-white">
            <CardContent className="p-6">
              <h3 className="font-semibold">Your Recommended Next Step</h3>
              <p className="mt-2 text-sm text-white/80">
                Based on your responses, we recommend scheduling a free consultation to discuss your smile goals in detail.
              </p>
              <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:justify-center">
                <Button size="lg" className="bg-white text-primary hover:bg-white/90" asChild>
                  <Link href="/booking">
                    <Calendar className="mr-2 h-5 w-5" />
                    Book Free Consultation
                  </Link>
                </Button>
                <Button size="lg" className="border-white/30 bg-white/10 text-white hover:bg-white/20" asChild>
                  <a href="https://wa.me/1234567890">
                    <Phone className="mr-2 h-5 w-5" />
                    WhatsApp Us
                  </a>
                </Button>
              </div>
            </CardContent>
          </Card>

          <div className="mt-8">
            <Button variant="outline" asChild>
              <Link href="/">Return to Home</Link>
            </Button>
          </div>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-[#F7F9FC]">
      {/* Hero */}
      <section className="bg-gradient-to-br from-[#0D5C9F] to-[#17324D] py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-white/10">
              <Smile className="h-8 w-8 text-white" />
            </div>
            <h1 className="mt-4 text-3xl font-bold text-white sm:text-4xl">
              Free Smile Assessment
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-white/80">
              Answer a few quick questions to receive personalized recommendations for your perfect smile.
            </p>
          </div>
        </div>
      </section>

      {/* Progress */}
      <div className="border-b bg-white py-4 shadow-sm">
        <div className="mx-auto max-w-2xl px-4">
          <div className="flex items-center justify-between text-sm text-[#607388]">
            <span>Question {Math.min(currentStep + 1, questions.length)} of {questions.length}</span>
            <span>{Math.round(progress)}% Complete</span>
          </div>
          <Progress value={progress} className="mt-2 h-2" />
        </div>
      </div>

      {/* Question */}
      <section className="py-12">
        <div className="mx-auto max-w-2xl px-4">
          <Card className="border-0 shadow-lg">
            <CardContent className="p-8">
              {currentStep < questions.length ? (
                <>
                  <h2 className="text-xl font-semibold text-[#17324D]">
                    {questions[currentStep].question}
                  </h2>

                  <div className="mt-6">
                    {questions[currentStep].type === "rating" && (
                      <div className="flex flex-wrap justify-center gap-4">
                        {questions[currentStep].options.map((option) => (
                          <button
                            key={option.value}
                            onClick={() => handleAnswer(questions[currentStep].id, option.value)}
                            className={`flex flex-col items-center rounded-xl border-2 px-6 py-4 transition-all ${
                              answers[questions[currentStep].id] === option.value
                                ? "border-primary bg-primary/5"
                                : "border-border hover:border-primary/50"
                            }`}
                          >
                            <span className="text-3xl">{option.emoji}</span>
                            <span className="mt-2 text-sm font-medium text-[#17324D]">{option.label}</span>
                          </button>
                        ))}
                      </div>
                    )}

                    {questions[currentStep].type === "single" && (
                      <RadioGroup
                        value={answers[questions[currentStep].id] as string || ""}
                        onValueChange={(value) => handleAnswer(questions[currentStep].id, value)}
                        className="space-y-3"
                      >
                        {questions[currentStep].options.map((option) => (
                          <label
                            key={option.value}
                            className={`flex cursor-pointer items-center rounded-xl border-2 p-4 transition-all ${
                              answers[questions[currentStep].id] === option.value
                                ? "border-primary bg-primary/5"
                                : "border-border hover:border-primary/50"
                            }`}
                          >
                            <RadioGroupItem value={option.value} className="sr-only" />
                            <div className={`flex h-5 w-5 items-center justify-center rounded-full border-2 ${
                              answers[questions[currentStep].id] === option.value
                                ? "border-primary bg-primary"
                                : "border-muted-foreground"
                            }`}>
                              {answers[questions[currentStep].id] === option.value && (
                                <div className="h-2 w-2 rounded-full bg-white" />
                              )}
                            </div>
                            <span className="ml-3 font-medium text-[#17324D]">{option.label}</span>
                          </label>
                        ))}
                      </RadioGroup>
                    )}

                    {questions[currentStep].type === "multiple" && (
                      <div className="space-y-3">
                        <p className="text-sm text-[#607388]">Select all that apply</p>
                        {questions[currentStep].options.map((option) => {
                          const selected = ((answers[questions[currentStep].id] as string[]) || []).includes(option.value)
                          return (
                            <button
                              key={option.value}
                              onClick={() => handleAnswer(questions[currentStep].id, option.value, true)}
                              className={`flex w-full items-center rounded-xl border-2 p-4 text-left transition-all ${
                                selected
                                  ? "border-primary bg-primary/5"
                                  : "border-border hover:border-primary/50"
                              }`}
                            >
                              <div className={`flex h-5 w-5 items-center justify-center rounded border-2 ${
                                selected ? "border-primary bg-primary" : "border-muted-foreground"
                              }`}>
                                {selected && (
                                  <CheckCircle className="h-4 w-4 text-white" />
                                )}
                              </div>
                              <span className="ml-3 font-medium text-[#17324D]">{option.label}</span>
                            </button>
                          )
                        })}
                      </div>
                    )}
                  </div>
                </>
              ) : (
                <>
                  <div className="text-center">
                    <Sparkles className="mx-auto h-12 w-12 text-primary" />
                    <h2 className="mt-4 text-xl font-semibold text-[#17324D]">
                      Almost Done!
                    </h2>
                    <p className="mt-2 text-[#607388]">
                      Enter your contact information to receive your personalized smile analysis.
                    </p>
                  </div>

                  <div className="mt-8 space-y-4">
                    <div>
                      <Label htmlFor="name">Full Name *</Label>
                      <Input
                        id="name"
                        placeholder="Enter your full name"
                        value={contactInfo.name}
                        onChange={(e) => setContactInfo({ ...contactInfo, name: e.target.value })}
                        className="mt-1"
                      />
                    </div>
                    <div>
                      <Label htmlFor="phone">Phone Number *</Label>
                      <Input
                        id="phone"
                        type="tel"
                        placeholder="Enter your phone number"
                        value={contactInfo.phone}
                        onChange={(e) => setContactInfo({ ...contactInfo, phone: e.target.value })}
                        className="mt-1"
                      />
                    </div>
                    <div>
                      <Label htmlFor="email">Email (Optional)</Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="Enter your email"
                        value={contactInfo.email}
                        onChange={(e) => setContactInfo({ ...contactInfo, email: e.target.value })}
                        className="mt-1"
                      />
                    </div>
                  </div>

                  <p className="mt-6 text-center text-xs text-[#607388]">
                    By submitting, you agree to our{" "}
                    <Link href="/privacy" className="text-primary hover:underline">Privacy Policy</Link>
                    {" "}and consent to be contacted about your smile assessment.
                  </p>
                </>
              )}

              {/* Navigation */}
              <div className="mt-8 flex items-center justify-between">
                <Button
                  variant="outline"
                  onClick={handlePrev}
                  disabled={currentStep === 0}
                  className="gap-2"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Back
                </Button>
                {currentStep < totalSteps - 1 ? (
                  <Button
                    onClick={handleNext}
                    disabled={!canProceed()}
                    className="gap-2"
                  >
                    Next
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                ) : (
                  <Button
                    onClick={handleSubmit}
                    disabled={!canProceed()}
                    className="gap-2"
                  >
                    Get My Results
                    <Sparkles className="h-4 w-4" />
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Trust badges */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-sm text-[#607388]">
            <div className="flex items-center gap-2">
              <CheckCircle className="h-4 w-4 text-green-500" />
              100% Free Assessment
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="h-4 w-4 text-green-500" />
              No Obligation
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="h-4 w-4 text-green-500" />
              Expert Analysis
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
