"use client";

import { useState } from "react";
import { ChevronDown, Search, Phone, Mail, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import Link from "next/link";

const faqCategories = [
  {
    name: "General",
    faqs: [
      {
        question: "What are your office hours?",
        answer: "We are open Monday through Friday from 8:00 AM to 6:00 PM, and Saturday from 9:00 AM to 2:00 PM. We are closed on Sundays and major holidays."
      },
      {
        question: "Do I need to make an appointment?",
        answer: "Yes, we recommend scheduling an appointment to ensure you receive timely care. However, we do accept walk-ins for dental emergencies when possible."
      },
      {
        question: "How do I schedule an appointment?",
        answer: "You can schedule an appointment by calling our office, using our online booking system, or through our patient portal. We also accept appointment requests via email."
      },
      {
        question: "What should I bring to my first appointment?",
        answer: "Please bring a valid photo ID, your insurance card (if applicable), a list of current medications, and any relevant dental records or X-rays from previous dentists."
      },
      {
        question: "How early should I arrive for my appointment?",
        answer: "We recommend arriving 15 minutes early for your first visit to complete paperwork, and 5-10 minutes early for follow-up appointments."
      }
    ]
  },
  {
    name: "Insurance & Payment",
    faqs: [
      {
        question: "What insurance plans do you accept?",
        answer: "We accept most major dental insurance plans including Delta Dental, Cigna, Aetna, MetLife, United Healthcare, and many others. Please contact our office to verify your specific plan."
      },
      {
        question: "Do you offer payment plans?",
        answer: "Yes, we offer flexible payment plans and financing options through CareCredit and LendingClub. We also accept all major credit cards, checks, and cash."
      },
      {
        question: "What if I do not have insurance?",
        answer: "We offer competitive self-pay rates and membership plans for uninsured patients. Our team can discuss affordable options during your visit."
      },
      {
        question: "When is payment due?",
        answer: "Payment is typically due at the time of service. For procedures requiring multiple visits, we can arrange payment schedules to fit your budget."
      }
    ]
  },
  {
    name: "Services & Treatments",
    faqs: [
      {
        question: "Do you offer teeth whitening?",
        answer: "Yes, we offer both in-office professional teeth whitening and take-home whitening kits. In-office treatment typically takes about an hour and provides immediate results."
      },
      {
        question: "What cosmetic dental services do you provide?",
        answer: "We offer a full range of cosmetic services including veneers, dental bonding, teeth whitening, smile makeovers, and gum reshaping to help you achieve your perfect smile."
      },
      {
        question: "Do you treat dental emergencies?",
        answer: "Yes, we provide emergency dental care for issues like severe toothaches, broken teeth, knocked-out teeth, and infections. Call our emergency line for immediate assistance."
      },
      {
        question: "What age do you recommend children start seeing a dentist?",
        answer: "We recommend bringing children for their first dental visit by their first birthday or within six months of their first tooth appearing."
      },
      {
        question: "Do you offer sedation dentistry?",
        answer: "Yes, we offer various sedation options including nitrous oxide (laughing gas), oral sedation, and IV sedation for patients with dental anxiety or undergoing complex procedures."
      }
    ]
  },
  {
    name: "Dental Health",
    faqs: [
      {
        question: "How often should I visit the dentist?",
        answer: "We recommend visiting the dentist every six months for routine check-ups and cleanings. Some patients may need more frequent visits based on their oral health needs."
      },
      {
        question: "How can I prevent cavities?",
        answer: "Brush twice daily with fluoride toothpaste, floss daily, limit sugary foods and drinks, and visit your dentist regularly for check-ups and professional cleanings."
      },
      {
        question: "What causes tooth sensitivity?",
        answer: "Tooth sensitivity can be caused by worn enamel, exposed roots, cavities, cracked teeth, or gum recession. Our dentists can diagnose the cause and recommend appropriate treatment."
      },
      {
        question: "Is teeth whitening safe?",
        answer: "Yes, professional teeth whitening is safe when performed by dental professionals. We use proven techniques that protect your teeth and gums while achieving optimal results."
      }
    ]
  }
];

export default function FAQPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [openItems, setOpenItems] = useState<Record<string, boolean>>({});

  const toggleItem = (key: string) => {
    setOpenItems(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const filteredCategories = faqCategories.map(category => ({
    ...category,
    faqs: category.faqs.filter(
      faq =>
        faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
        faq.answer.toLowerCase().includes(searchTerm.toLowerCase())
    )
  })).filter(category => category.faqs.length > 0);

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="bg-primary py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-3xl md:text-5xl font-bold text-primary-foreground mb-6 text-balance">
              Frequently Asked Questions
            </h1>
            <p className="text-lg text-primary-foreground/80 mb-8">
              Find answers to common questions about our dental services, insurance, and care.
            </p>
            <div className="relative max-w-xl mx-auto">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search for answers..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-12 h-14 text-lg bg-background"
              />
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            {filteredCategories.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-muted-foreground text-lg">
                  No results found for &quot;{searchTerm}&quot;
                </p>
                <Button
                  variant="link"
                  onClick={() => setSearchTerm("")}
                  className="mt-2"
                >
                  Clear search
                </Button>
              </div>
            ) : (
              filteredCategories.map((category, categoryIndex) => (
                <div key={category.name} className="mb-12">
                  <h2 className="text-2xl font-bold mb-6">{category.name}</h2>
                  <div className="space-y-4">
                    {category.faqs.map((faq, faqIndex) => {
                      const key = `${categoryIndex}-${faqIndex}`;
                      const isOpen = openItems[key];
                      return (
                        <Card key={key} className="overflow-hidden">
                          <button
                            onClick={() => toggleItem(key)}
                            className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-muted/50 transition-colors"
                          >
                            <span className="font-medium pr-4">{faq.question}</span>
                            <ChevronDown
                              className={`h-5 w-5 flex-shrink-0 transition-transform ${
                                isOpen ? "rotate-180" : ""
                              }`}
                            />
                          </button>
                          {isOpen && (
                            <CardContent className="px-6 pb-4 pt-0">
                              <p className="text-muted-foreground leading-relaxed">
                                {faq.answer}
                              </p>
                            </CardContent>
                          )}
                        </Card>
                      );
                    })}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </section>

      {/* Still Have Questions */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">
              Still Have Questions?
            </h2>
            <p className="text-muted-foreground mb-8">
              Our team is here to help. Reach out to us through any of these channels.
            </p>
            <div className="grid md:grid-cols-3 gap-6">
              <Card className="p-6">
                <Phone className="h-8 w-8 text-primary mx-auto mb-4" />
                <h3 className="font-semibold mb-2">Call Us</h3>
                <p className="text-muted-foreground text-sm mb-4">
                  Speak directly with our team
                </p>
                <a
                  href="tel:+1234567890"
                  className="text-primary font-medium hover:underline"
                >
                  (123) 456-7890
                </a>
              </Card>
              <Card className="p-6">
                <Mail className="h-8 w-8 text-primary mx-auto mb-4" />
                <h3 className="font-semibold mb-2">Email Us</h3>
                <p className="text-muted-foreground text-sm mb-4">
                  We&apos;ll respond within 24 hours
                </p>
                <a
                  href="mailto:info@centerdental.com"
                  className="text-primary font-medium hover:underline"
                >
                  info@centerdental.com
                </a>
              </Card>
              <Card className="p-6">
                <MessageCircle className="h-8 w-8 text-primary mx-auto mb-4" />
                <h3 className="font-semibold mb-2">Live Chat</h3>
                <p className="text-muted-foreground text-sm mb-4">
                  Chat with us online
                </p>
                <Button variant="outline" size="sm">
                  Start Chat
                </Button>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">
              Ready to Schedule Your Visit?
            </h2>
            <p className="text-muted-foreground mb-8">
              Book your appointment today and experience exceptional dental care.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg">
                <Link href="/booking">Book Appointment</Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/contact">Contact Us</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
