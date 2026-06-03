import Link from "next/link"
import { notFound } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, ArrowRight, Check, Clock, Shield, Star, Phone } from "lucide-react"
import { Stethoscope, Sparkles, Smile, Activity, Heart, Eye, Zap, Scissors, Droplet, Syringe } from "lucide-react"

const services: Record<string, {
  id: string
  title: string
  description: string
  longDescription: string
  icon: React.ElementType
  image: string
  treatments: { name: string; description: string; price: string }[]
  benefits: string[]
  faqs: { question: string; answer: string }[]
  priceRange: string
}> = {
  "dental-implants": {
    id: "dental-implants",
    title: "Dental Implants",
    description: "Permanent tooth replacement solutions that look, feel, and function like natural teeth.",
    longDescription: "Dental implants are the gold standard for replacing missing teeth. Our expert surgeons use advanced 3D imaging and computer-guided placement techniques to provide natural-looking, long-lasting results that restore both function and aesthetics.",
    icon: Activity,
    image: "bg-[#DCEEFF]",
    treatments: [
      { name: "Single Tooth Implant", description: "Replace one missing tooth with a titanium implant and custom crown.", price: "$1,200 - $3,000" },
      { name: "Multiple Tooth Implants", description: "Replace several teeth with implant-supported bridges.", price: "$3,000 - $8,000" },
      { name: "All-on-4 Implants", description: "Full arch restoration with just four strategically placed implants.", price: "$12,000 - $25,000" },
      { name: "Implant-Supported Dentures", description: "Secure, stable dentures anchored by dental implants.", price: "$8,000 - $15,000" },
      { name: "Bone Grafting", description: "Build up jawbone to support dental implants.", price: "$500 - $2,000" },
      { name: "Sinus Lift", description: "Procedure to add bone in the upper jaw for implant placement.", price: "$1,500 - $3,000" },
    ],
    benefits: [
      "Permanent, long-lasting solution",
      "Look and function like natural teeth",
      "Prevent bone loss",
      "No impact on adjacent teeth",
      "Improved speech and eating",
      "Easy maintenance",
    ],
    faqs: [
      { question: "How long do dental implants last?", answer: "With proper care, dental implants can last a lifetime. The crown may need replacement every 10-15 years due to normal wear." },
      { question: "Is the implant procedure painful?", answer: "Most patients report minimal discomfort during and after the procedure. We use local anesthesia and offer sedation options for your comfort." },
      { question: "Am I a candidate for dental implants?", answer: "Most adults with good general health are candidates. A consultation will determine if you have adequate bone density or if grafting is needed." },
    ],
    priceRange: "From $1,200",
  },
  "hollywood-smile": {
    id: "hollywood-smile",
    title: "Hollywood Smile",
    description: "Complete smile makeover combining veneers, whitening, and cosmetic treatments for a perfect smile.",
    longDescription: "The Hollywood Smile is a comprehensive smile transformation that combines multiple cosmetic procedures to achieve a flawless, celebrity-worthy smile. Using digital smile design technology and premium porcelain veneers, we create your perfect smile tailored to your facial features.",
    icon: Sparkles,
    image: "bg-[#D4B583]/20",
    treatments: [
      { name: "Full Hollywood Smile", description: "Complete upper and lower arch transformation with premium veneers.", price: "$3,000 - $8,000" },
      { name: "Upper Arch Only", description: "Transform your visible upper teeth with matching veneers.", price: "$2,500 - $5,000" },
      { name: "Digital Smile Design", description: "Preview your new smile before treatment begins.", price: "$200 - $500" },
      { name: "Smile Makeover Consultation", description: "Comprehensive evaluation and treatment planning.", price: "$150" },
      { name: "Teeth Whitening Add-on", description: "Professional whitening to complement your new smile.", price: "$250 - $400" },
    ],
    benefits: [
      "Celebrity-worthy perfect smile",
      "Customized to your facial features",
      "Instant confidence boost",
      "Long-lasting results (10-15 years)",
      "Natural-looking porcelain",
      "Complete transformation",
    ],
    faqs: [
      { question: "What is included in a Hollywood Smile?", answer: "A Hollywood Smile typically includes 8-20 porcelain veneers on the visible teeth, professional whitening, and gum contouring if needed." },
      { question: "How long does the procedure take?", answer: "The complete Hollywood Smile transformation usually takes 2-3 weeks, including consultation, preparation, and final placement." },
      { question: "Is it painful?", answer: "The procedure is minimally invasive with local anesthesia. Most patients experience little to no discomfort during or after treatment." },
    ],
    priceRange: "From $3,000",
  },
  veneers: {
    id: "veneers",
    title: "Porcelain Veneers",
    description: "Custom porcelain veneers to correct chips, gaps, and discoloration for a flawless appearance.",
    longDescription: "Porcelain veneers are thin, custom-made shells that cover the front surface of teeth to improve their appearance. Made from high-quality dental porcelain, veneers can transform stained, chipped, misaligned, or gapped teeth into a beautiful, natural-looking smile.",
    icon: Smile,
    image: "bg-[#17324D]/10",
    treatments: [
      { name: "Single Veneer", description: "Individual porcelain veneer for one tooth.", price: "$500 - $1,200" },
      { name: "Front 6 Veneers", description: "Transform your most visible front teeth.", price: "$3,000 - $6,000" },
      { name: "Full Set (10-12 Veneers)", description: "Complete smile transformation.", price: "$5,000 - $12,000" },
      { name: "Lumineers", description: "Ultra-thin no-prep veneers.", price: "$800 - $1,500 per tooth" },
      { name: "Composite Veneers", description: "More affordable alternative to porcelain.", price: "$300 - $600 per tooth" },
    ],
    benefits: [
      "Natural, translucent appearance",
      "Stain-resistant material",
      "Minimal tooth preparation",
      "Long-lasting (10-15 years)",
      "Correct multiple issues at once",
      "Custom color matching",
    ],
    faqs: [
      { question: "How long do veneers last?", answer: "Porcelain veneers typically last 10-15 years with proper care. Composite veneers may need replacement every 5-7 years." },
      { question: "Can veneers fix crooked teeth?", answer: "Veneers can correct the appearance of mildly crooked teeth. Severely misaligned teeth may require orthodontic treatment first." },
      { question: "Do veneers require special care?", answer: "Veneers require the same care as natural teeth - regular brushing, flossing, and dental checkups. Avoid biting hard objects." },
    ],
    priceRange: "From $500/tooth",
  },
  "dental-crowns": {
    id: "dental-crowns",
    title: "Dental Crowns & Bridges",
    description: "Custom ceramic crowns and bridges to restore damaged teeth with natural-looking results.",
    longDescription: "Dental crowns and bridges are restorative treatments that repair damaged teeth or replace missing ones. Our crowns are crafted from high-quality ceramic materials that match your natural teeth, providing both strength and beauty.",
    icon: Shield,
    image: "bg-[#3A88C9]/10",
    treatments: [
      { name: "Porcelain Crown", description: "All-ceramic crown for natural appearance.", price: "$400 - $1,000" },
      { name: "Zirconia Crown", description: "Ultra-strong ceramic for back teeth.", price: "$500 - $1,200" },
      { name: "PFM Crown", description: "Porcelain fused to metal for durability.", price: "$350 - $800" },
      { name: "3-Unit Bridge", description: "Replace one missing tooth with a fixed bridge.", price: "$1,200 - $3,000" },
      { name: "Same-Day Crown", description: "CEREC technology for one-visit crowns.", price: "$600 - $1,200" },
    ],
    benefits: [
      "Restore tooth strength",
      "Natural appearance",
      "Protect damaged teeth",
      "Replace missing teeth",
      "Long-lasting results",
      "Same-day options available",
    ],
    faqs: [
      { question: "How long do dental crowns last?", answer: "With proper care, dental crowns can last 10-15 years or longer. Some patients keep their crowns for over 25 years." },
      { question: "Is getting a crown painful?", answer: "The procedure is performed under local anesthesia, so you will not feel pain during treatment. Some sensitivity afterward is normal." },
      { question: "What is the difference between a crown and a bridge?", answer: "A crown covers a single damaged tooth, while a bridge replaces one or more missing teeth by anchoring to adjacent teeth." },
    ],
    priceRange: "From $400",
  },
  orthodontics: {
    id: "orthodontics",
    title: "Orthodontics",
    description: "Straighten your teeth with braces, clear aligners, and modern orthodontic solutions for all ages.",
    longDescription: "Our orthodontic treatments help correct misaligned teeth and jaws for a healthier bite and beautiful smile. Whether you prefer traditional braces or discreet clear aligners, our experienced orthodontists will create a personalized treatment plan just for you.",
    icon: Smile,
    image: "bg-[#0D5C9F]/10",
    treatments: [
      { name: "Traditional Metal Braces", description: "Time-tested solution for comprehensive teeth straightening.", price: "$2,500 - $5,000" },
      { name: "Ceramic Braces", description: "Less visible braces that blend with your natural tooth color.", price: "$3,500 - $6,000" },
      { name: "Invisalign Clear Aligners", description: "Virtually invisible aligners for discreet teeth straightening.", price: "$3,500 - $6,500" },
      { name: "Lingual Braces", description: "Braces placed behind teeth for a completely hidden treatment.", price: "$5,000 - $8,000" },
      { name: "Retainers", description: "Custom devices to maintain your straight smile after treatment.", price: "$200 - $500" },
      { name: "Early Orthodontic Treatment", description: "Intervention for children to guide jaw growth and development.", price: "$1,500 - $3,000" },
    ],
    benefits: [
      "Straighter, more attractive smile",
      "Improved bite function",
      "Easier cleaning and maintenance",
      "Reduced risk of tooth decay",
      "Better overall oral health",
      "Increased self-confidence",
    ],
    faqs: [
      { question: "How long does orthodontic treatment take?", answer: "Treatment typically takes 12-24 months depending on the complexity of your case and the type of treatment chosen." },
      { question: "Is Invisalign as effective as braces?", answer: "For most cases, yes. Invisalign can effectively treat a wide range of alignment issues with the added benefit of being removable and nearly invisible." },
      { question: "At what age should children see an orthodontist?", answer: "The American Association of Orthodontists recommends children have their first orthodontic evaluation by age 7." },
    ],
    priceRange: "From $2,500",
  },
  "teeth-whitening": {
    id: "teeth-whitening",
    title: "Teeth Whitening",
    description: "Professional in-office and take-home whitening treatments for a brighter, confident smile.",
    longDescription: "Get noticeably whiter teeth with our professional whitening services. We offer both in-office treatments for immediate results and customized take-home kits for gradual whitening at your convenience. Our treatments are safe, effective, and long-lasting.",
    icon: Sparkles,
    image: "bg-yellow-50",
    treatments: [
      { name: "In-Office Whitening", description: "Professional treatment that brightens teeth up to 8 shades in one visit.", price: "$250 - $500" },
      { name: "Take-Home Whitening Kit", description: "Custom trays and professional-grade gel for at-home whitening.", price: "$150 - $300" },
      { name: "Laser Whitening", description: "Advanced light-activated whitening for dramatic results.", price: "$400 - $600" },
      { name: "Touch-Up Treatment", description: "Maintain your bright smile with periodic whitening sessions.", price: "$100 - $200" },
      { name: "Sensitivity-Free Whitening", description: "Gentle formula designed for those with sensitive teeth.", price: "$200 - $350" },
    ],
    benefits: [
      "Brighter, whiter smile instantly",
      "Boost self-confidence",
      "Safe and effective treatment",
      "Long-lasting results",
      "Options for sensitive teeth",
      "Professional-grade results",
    ],
    faqs: [
      { question: "How white can my teeth get?", answer: "Results vary, but most patients achieve 3-8 shades whiter. We will assess your teeth and set realistic expectations during consultation." },
      { question: "Will whitening damage my teeth?", answer: "No, professional whitening is safe when performed correctly. Our treatments are designed to minimize sensitivity and protect enamel." },
      { question: "How can I maintain my white smile?", answer: "Avoid staining foods and drinks, brush regularly, and consider touch-up treatments every 6-12 months." },
    ],
    priceRange: "From $250",
  },
  "gum-treatment": {
    id: "gum-treatment",
    title: "Gum Treatment",
    description: "Comprehensive periodontal care including deep cleaning, scaling, and gum disease treatment.",
    longDescription: "Healthy gums are the foundation of a healthy smile. Our periodontal treatments address gum disease at every stage, from gingivitis to advanced periodontitis. We use the latest techniques including laser therapy for comfortable, effective treatment.",
    icon: Heart,
    image: "bg-[#17324D]/10",
    treatments: [
      { name: "Deep Cleaning (Scaling & Root Planing)", description: "Remove plaque and tartar below the gum line.", price: "$200 - $400 per quadrant" },
      { name: "Laser Gum Treatment", description: "Minimally invasive laser therapy for gum disease.", price: "$400 - $800" },
      { name: "Gum Grafting", description: "Restore receded gums with tissue grafts.", price: "$600 - $1,200" },
      { name: "Crown Lengthening", description: "Reshape gum tissue to expose more tooth.", price: "$500 - $1,000" },
      { name: "Periodontal Maintenance", description: "Regular cleanings for gum disease management.", price: "$150 - $250" },
    ],
    benefits: [
      "Stop gum disease progression",
      "Prevent tooth loss",
      "Fresher breath",
      "Healthier smile",
      "Reduced inflammation",
      "Better overall health",
    ],
    faqs: [
      { question: "What are the signs of gum disease?", answer: "Red, swollen, or bleeding gums, persistent bad breath, receding gums, and loose teeth are common signs of gum disease." },
      { question: "Is gum treatment painful?", answer: "We use local anesthesia and gentle techniques to ensure your comfort. Laser treatments are often less uncomfortable than traditional methods." },
      { question: "How can I prevent gum disease?", answer: "Brush twice daily, floss regularly, avoid tobacco, and visit us for regular checkups and professional cleanings." },
    ],
    priceRange: "From $200",
  },
  pediatric: {
    id: "pediatric",
    title: "Pediatric Dentistry",
    description: "Gentle, child-friendly dental care including preventive treatments and cavity protection.",
    longDescription: "Our pediatric dental services are designed to make dental visits fun and comfortable for children. We create positive experiences that establish lifelong healthy dental habits. Our child-friendly environment and gentle approach help kids feel at ease.",
    icon: Heart,
    image: "bg-[#3A88C9]/10",
    treatments: [
      { name: "Child Dental Exam", description: "Comprehensive checkup for children of all ages.", price: "$80 - $120" },
      { name: "Dental Sealants", description: "Protective coating to prevent cavities in molars.", price: "$40 - $60 per tooth" },
      { name: "Fluoride Treatment", description: "Strengthen enamel and prevent tooth decay.", price: "$30 - $50" },
      { name: "Pediatric Fillings", description: "Tooth-colored fillings for cavities.", price: "$100 - $200" },
      { name: "Space Maintainers", description: "Preserve space for permanent teeth.", price: "$200 - $400" },
      { name: "Pediatric Crown", description: "Stainless steel or white crowns for baby teeth.", price: "$200 - $350" },
    ],
    benefits: [
      "Child-friendly environment",
      "Gentle, patient approach",
      "Prevent future dental problems",
      "Build positive dental habits",
      "Fun, stress-free visits",
      "Specialized pediatric training",
    ],
    faqs: [
      { question: "When should my child first visit the dentist?", answer: "The American Academy of Pediatric Dentistry recommends the first visit by age 1 or within 6 months of the first tooth appearing." },
      { question: "How do you handle anxious children?", answer: "We use age-appropriate explanations, show-and-tell techniques, and create a fun, welcoming environment to help children feel comfortable." },
      { question: "Are dental X-rays safe for children?", answer: "Yes, we use digital X-rays that emit very low radiation. We only take X-rays when necessary for diagnosis and treatment planning." },
    ],
    priceRange: "From $100",
  },
  "root-canal": {
    id: "root-canal",
    title: "Root Canal Treatment",
    description: "Pain-free endodontic treatment to save infected teeth with advanced precision techniques.",
    longDescription: "Root canal treatment saves teeth that would otherwise need to be extracted. Using advanced rotary instruments and apex locators, we provide precise, comfortable endodontic care. Modern root canal treatment is nothing like the outdated reputation - most patients report it feels like getting a filling.",
    icon: Syringe,
    image: "bg-[#0D5C9F]/10",
    treatments: [
      { name: "Anterior Root Canal", description: "Root canal treatment for front teeth.", price: "$350 - $600" },
      { name: "Premolar Root Canal", description: "Root canal treatment for premolar teeth.", price: "$450 - $700" },
      { name: "Molar Root Canal", description: "Root canal treatment for back teeth.", price: "$500 - $900" },
      { name: "Retreatment", description: "Second root canal on previously treated tooth.", price: "$600 - $1,200" },
      { name: "Apicoectomy", description: "Surgical root canal to remove infected root tip.", price: "$800 - $1,500" },
    ],
    benefits: [
      "Save your natural tooth",
      "Pain-free procedure",
      "Stop infection spread",
      "Restore normal chewing",
      "Natural appearance",
      "Long-lasting results",
    ],
    faqs: [
      { question: "Is a root canal painful?", answer: "Modern root canals are virtually painless. We use effective anesthesia and advanced techniques. Most patients say it feels like getting a regular filling." },
      { question: "How long does a root canal take?", answer: "Most root canals are completed in one 60-90 minute appointment. Complex cases may require a second visit." },
      { question: "What happens after a root canal?", answer: "The tooth will need a crown for protection. You may have mild soreness for a few days, manageable with over-the-counter pain relievers." },
    ],
    priceRange: "From $350",
  },
  general: {
    id: "general",
    title: "General Dentistry",
    description: "Comprehensive dental exams, cleanings, fillings, and preventive care for your whole family.",
    longDescription: "Our general dentistry services focus on maintaining and improving your oral health through regular check-ups, professional cleanings, and preventive treatments. We use state-of-the-art technology to identify issues early and provide personalized care plans for optimal oral health.",
    icon: Stethoscope,
    image: "bg-blue-100",
    treatments: [
      { name: "Comprehensive Dental Exam", description: "Thorough evaluation of your oral health including teeth, gums, and jaw.", price: "$75" },
      { name: "Professional Teeth Cleaning", description: "Remove plaque and tartar buildup for healthier teeth and gums.", price: "$100" },
      { name: "Dental Fillings", description: "Restore decayed teeth with tooth-colored composite fillings.", price: "$150 - $300" },
      { name: "Root Canal Therapy", description: "Save infected teeth by removing damaged pulp and sealing the tooth.", price: "$500 - $900" },
      { name: "Tooth Extraction", description: "Safe and comfortable removal of damaged or problematic teeth.", price: "$150 - $350" },
      { name: "Dental Sealants", description: "Protective coating applied to teeth to prevent cavities.", price: "$40 - $60 per tooth" },
    ],
    benefits: [
      "Prevent cavities and gum disease",
      "Detect oral health issues early",
      "Maintain fresh breath and clean teeth",
      "Save money on future treatments",
      "Improve overall health",
      "Personalized care plans",
    ],
    faqs: [
      { question: "How often should I visit the dentist?", answer: "We recommend visiting every 6 months for check-ups and cleanings to maintain optimal oral health." },
      { question: "Do dental cleanings hurt?", answer: "Professional cleanings are generally comfortable. If you have sensitivity, we can use numbing gel to ensure your comfort." },
      { question: "Are dental X-rays safe?", answer: "Yes, modern digital X-rays use very low radiation levels and are considered safe for patients of all ages." },
    ],
    priceRange: "$75 - $500",
  },
  cosmetic: {
    id: "cosmetic",
    title: "Cosmetic Dentistry",
    description: "Transform your smile with veneers, bonding, and aesthetic treatments designed for you.",
    longDescription: "Achieve the smile of your dreams with our comprehensive cosmetic dentistry services. From simple teeth whitening to complete smile makeovers, we use the latest techniques and materials to enhance your appearance and boost your confidence.",
    icon: Sparkles,
    image: "bg-pink-100",
    treatments: [
      { name: "Professional Teeth Whitening", description: "Brighten your smile by several shades with our in-office treatment.", price: "$299 - $600" },
      { name: "Porcelain Veneers", description: "Custom-made shells that cover the front of teeth for a flawless smile.", price: "$900 - $1,500 per tooth" },
      { name: "Dental Bonding", description: "Repair chips, cracks, and gaps with tooth-colored composite resin.", price: "$200 - $500 per tooth" },
      { name: "Smile Makeover", description: "Comprehensive treatment plan combining multiple cosmetic procedures.", price: "Custom pricing" },
      { name: "Gum Contouring", description: "Reshape your gum line for a more balanced, attractive smile.", price: "$300 - $800" },
      { name: "Tooth Reshaping", description: "Subtle adjustments to tooth shape for improved appearance.", price: "$50 - $200 per tooth" },
    ],
    benefits: [
      "Dramatically improve your smile",
      "Boost self-confidence",
      "Look younger and more vibrant",
      "Long-lasting results",
      "Customized to your goals",
      "Natural-looking outcomes",
    ],
    faqs: [
      { question: "How long does teeth whitening last?", answer: "Professional whitening results typically last 1-3 years with proper maintenance and occasional touch-ups." },
      { question: "Are veneers permanent?", answer: "Veneers are considered a permanent treatment as they require removal of some tooth enamel. They typically last 10-15 years." },
      { question: "Will cosmetic treatments look natural?", answer: "Yes, we use advanced materials and techniques to ensure all cosmetic work blends seamlessly with your natural teeth." },
    ],
    priceRange: "$200 - $2,000",
  },
  implants: {
    id: "implants",
    title: "Dental Implants",
    description: "Permanent tooth replacement solutions that look, feel, and function like natural teeth.",
    longDescription: "Dental implants are the gold standard for replacing missing teeth. Our expert surgeons use advanced 3D imaging and computer-guided placement techniques to provide natural-looking, long-lasting results that restore both function and aesthetics.",
    icon: Activity,
    image: "bg-purple-100",
    treatments: [
      { name: "Single Tooth Implant", description: "Replace one missing tooth with a titanium implant and custom crown.", price: "$1,500 - $3,000" },
      { name: "Multiple Tooth Implants", description: "Replace several teeth with implant-supported bridges.", price: "$3,000 - $8,000" },
      { name: "All-on-4 Implants", description: "Full arch restoration with just four strategically placed implants.", price: "$15,000 - $25,000" },
      { name: "Implant-Supported Dentures", description: "Secure, stable dentures anchored by dental implants.", price: "$8,000 - $15,000" },
      { name: "Bone Grafting", description: "Build up jawbone to support dental implants.", price: "$500 - $2,000" },
      { name: "Sinus Lift", description: "Procedure to add bone in the upper jaw for implant placement.", price: "$1,500 - $3,000" },
    ],
    benefits: [
      "Permanent, long-lasting solution",
      "Look and function like natural teeth",
      "Prevent bone loss",
      "No impact on adjacent teeth",
      "Improved speech and eating",
      "Easy maintenance",
    ],
    faqs: [
      { question: "How long do dental implants last?", answer: "With proper care, dental implants can last a lifetime. The crown may need replacement every 10-15 years due to normal wear." },
      { question: "Is the implant procedure painful?", answer: "Most patients report minimal discomfort during and after the procedure. We use local anesthesia and offer sedation options for your comfort." },
      { question: "Am I a candidate for dental implants?", answer: "Most adults with good general health are candidates. A consultation will determine if you have adequate bone density or if grafting is needed." },
    ],
    priceRange: "$1,500 - $5,000",
  },
  whitening: {
    id: "whitening",
    title: "Teeth Whitening",
    description: "Professional whitening treatments for a brighter, more confident smile.",
    longDescription: "Get noticeably whiter teeth with our professional whitening services. We offer both in-office treatments for immediate results and customized take-home kits for gradual whitening at your convenience. Our treatments are safe, effective, and long-lasting.",
    icon: Shield,
    image: "bg-yellow-100",
    treatments: [
      { name: "In-Office Whitening", description: "Professional treatment that brightens teeth up to 8 shades in one visit.", price: "$400 - $600" },
      { name: "Take-Home Whitening Kit", description: "Custom trays and professional-grade gel for at-home whitening.", price: "$200 - $300" },
      { name: "Laser Whitening", description: "Advanced light-activated whitening for dramatic results.", price: "$500 - $700" },
      { name: "Touch-Up Treatment", description: "Maintain your bright smile with periodic whitening sessions.", price: "$150 - $250" },
      { name: "Sensitivity-Free Whitening", description: "Gentle formula designed for those with sensitive teeth.", price: "$300 - $450" },
    ],
    benefits: [
      "Brighter, whiter smile instantly",
      "Boost self-confidence",
      "Safe and effective treatment",
      "Long-lasting results",
      "Options for sensitive teeth",
      "Professional-grade results",
    ],
    faqs: [
      { question: "How white can my teeth get?", answer: "Results vary, but most patients achieve 3-8 shades whiter. We will assess your teeth and set realistic expectations during consultation." },
      { question: "Will whitening damage my teeth?", answer: "No, professional whitening is safe when performed correctly. Our treatments are designed to minimize sensitivity and protect enamel." },
      { question: "How can I maintain my white smile?", answer: "Avoid staining foods and drinks, brush regularly, and consider touch-up treatments every 6-12 months." },
    ],
    priceRange: "$200 - $600",
  },
  emergency: {
    id: "emergency",
    title: "Emergency Care",
    description: "Immediate dental care for urgent situations, available when you need it most.",
    longDescription: "Dental emergencies can happen anytime, and our team is ready to provide fast, effective treatment. Whether you are experiencing severe pain, have a broken tooth, or suffered dental trauma, we offer same-day appointments to address your urgent needs.",
    icon: Clock,
    image: "bg-red-100",
    treatments: [
      { name: "Emergency Exam & X-Ray", description: "Quick assessment to diagnose and plan treatment for your emergency.", price: "$100 - $150" },
      { name: "Toothache Treatment", description: "Identify and treat the cause of severe tooth pain.", price: "$150 - $500" },
      { name: "Broken Tooth Repair", description: "Restore chipped, cracked, or broken teeth.", price: "$200 - $600" },
      { name: "Knocked-Out Tooth", description: "Attempt to re-implant and save knocked-out teeth.", price: "$300 - $800" },
      { name: "Lost Filling/Crown", description: "Replace lost restorations to protect your tooth.", price: "$150 - $400" },
      { name: "Dental Abscess Treatment", description: "Drain infection and provide antibiotics for dental abscesses.", price: "$200 - $500" },
    ],
    benefits: [
      "Same-day appointments available",
      "Fast pain relief",
      "Prevent further damage",
      "Save injured teeth",
      "Experienced emergency team",
      "After-hours availability",
    ],
    faqs: [
      { question: "What is considered a dental emergency?", answer: "Severe pain, knocked-out teeth, broken teeth, uncontrolled bleeding, and signs of infection are all dental emergencies requiring immediate care." },
      { question: "What should I do if a tooth is knocked out?", answer: "Keep the tooth moist, try to place it back in the socket if possible, and see us immediately. Time is critical for saving the tooth." },
      { question: "Do you offer after-hours emergency care?", answer: "Yes, we have an emergency line for after-hours situations. Call our main number for instructions on reaching our on-call dentist." },
    ],
    priceRange: "$100 - $800",
  },
  "periodontics": {
    id: "periodontics",
    title: "Periodontics",
    description: "Specialized treatment for gum disease and other conditions affecting tooth-supporting structures.",
    longDescription: "Healthy gums are the foundation of a healthy smile. Our periodontists specialize in diagnosing and treating gum disease at every stage — from mild gingivitis to advanced periodontitis. We use the latest laser technology and regenerative techniques for comfortable, effective care that helps you keep your natural teeth for life.",
    icon: Eye,
    image: "bg-teal-100",
    treatments: [
      { name: "Deep Cleaning (Scaling & Root Planing)", description: "Thorough cleaning below the gum line to remove plaque and tartar.", price: "$200 - $400 per quadrant" },
      { name: "Laser Gum Treatment", description: "Minimally invasive laser therapy to treat gum disease and promote healing.", price: "$400 - $800" },
      { name: "Gum Grafting", description: "Restore receded gums using tissue grafts for better protection and aesthetics.", price: "$600 - $1,200" },
      { name: "Crown Lengthening", description: "Reshape gum tissue to expose more tooth structure for crowns or aesthetics.", price: "$500 - $1,000" },
      { name: "Pocket Reduction Surgery", description: "Reduce deep gum pockets to prevent further bone loss.", price: "$700 - $1,500" },
      { name: "Periodontal Maintenance", description: "Regular specialized cleanings for long-term gum health.", price: "$150 - $250" },
    ],
    benefits: [
      "Stop gum disease progression",
      "Prevent tooth loss",
      "Fresher breath",
      "Healthier smile and gums",
      "Reduced inflammation",
      "Better overall health",
    ],
    faqs: [
      { question: "What are the signs of gum disease?", answer: "Red, swollen, or bleeding gums, persistent bad breath, receding gums, and loose teeth are common signs." },
      { question: "Is gum treatment painful?", answer: "We use local anesthesia and gentle laser techniques. Most patients experience minimal discomfort." },
      { question: "Can gum disease be cured?", answer: "Early gum disease (gingivitis) can often be reversed. Advanced periodontitis can be managed and controlled with proper treatment and maintenance." },
    ],
    priceRange: "$200 - $1,500",
  },

  "endodontics": {
    id: "endodontics",
    title: "Endodontics",
    description: "Root canal therapy and other treatments to save damaged or infected teeth.",
    longDescription: "When a tooth is severely damaged or infected, root canal therapy can save it and relieve pain. Our endodontists use advanced rotary instruments, digital imaging, and precise techniques to make the procedure comfortable and highly successful. Modern root canal treatment is nothing like the old reputation — most patients say it feels like getting a filling.",
    icon: Zap,
    image: "bg-indigo-100",
    treatments: [
      { name: "Anterior Root Canal", description: "Root canal treatment for front teeth.", price: "$350 - $600" },
      { name: "Premolar Root Canal", description: "Root canal treatment for premolar teeth.", price: "$450 - $700" },
      { name: "Molar Root Canal", description: "Root canal treatment for back teeth.", price: "$500 - $900" },
      { name: "Root Canal Retreatment", description: "Second root canal on a previously treated tooth.", price: "$600 - $1,200" },
      { name: "Apicoectomy", description: "Surgical procedure to remove infected root tip.", price: "$800 - $1,500" },
      { name: "Cracked Tooth Repair", description: "Treatment for cracked teeth to prevent further damage.", price: "$400 - $800" },
    ],
    benefits: [
      "Save your natural tooth",
      "Virtually pain-free procedure",
      "Stop infection spread",
      "Restore normal chewing function",
      "Natural appearance after treatment",
      "Long-lasting results",
    ],
    faqs: [
      { question: "Is a root canal painful?", answer: "Modern root canals are virtually painless. We use effective anesthesia and advanced techniques. Most patients report it feels like a regular filling." },
      { question: "How long does a root canal take?", answer: "Most root canals are completed in one 60-90 minute appointment. Complex cases may require a second visit." },
      { question: "What happens after a root canal?", answer: "The tooth will need a crown for protection. You may have mild soreness for a few days, easily managed with over-the-counter pain relievers." },
    ],
    priceRange: "$500 - $1,500",
  },

  "oral-surgery": {
    id: "oral-surgery",
    title: "Oral Surgery",
    description: "Surgical procedures including wisdom teeth removal and jaw surgery.",
    longDescription: "Our experienced oral surgeons perform a wide range of surgical procedures with precision and care. From simple wisdom tooth extractions to complex jaw surgery, we use the latest technology including 3D imaging and minimally invasive techniques for faster healing and better outcomes.",
    icon: Scissors,
    image: "bg-slate-100",
    treatments: [
      { name: "Wisdom Teeth Removal", description: "Safe extraction of impacted or problematic wisdom teeth.", price: "$200 - $600 per tooth" },
      { name: "Tooth Extractions", description: "Gentle removal of damaged or infected teeth.", price: "$150 - $350" },
      { name: "Jaw Surgery (Orthognathic)", description: "Corrective jaw surgery for bite and facial harmony.", price: "$5,000 - $15,000" },
      { name: "Facial Trauma Repair", description: "Treatment for facial injuries and fractures.", price: "$1,000 - $5,000" },
      { name: "TMJ Treatment", description: "Surgical and non-surgical solutions for jaw joint problems.", price: "$500 - $3,000" },
      { name: "Biopsy Procedures", description: "Diagnosis of oral lesions and suspicious growths.", price: "$300 - $800" },
    ],
    benefits: [
      "Expert surgical care",
      "Minimally invasive techniques",
      "Faster healing and recovery",
      "3D imaging for precision",
      "Sedation options available",
      "Comprehensive aftercare",
    ],
    faqs: [
      { question: "When should wisdom teeth be removed?", answer: "We usually recommend removal between ages 17-25 before problems develop. Early removal often leads to faster healing." },
      { question: "Will I be awake during oral surgery?", answer: "We offer local anesthesia, nitrous oxide, oral sedation, and IV sedation so you can choose the most comfortable option." },
      { question: "How long is recovery after wisdom teeth removal?", answer: "Most people recover in 3-7 days. We provide detailed aftercare instructions and pain management." },
    ],
    priceRange: "$200 - $3,000",
  },

  "sedation": {
    id: "sedation",
    title: "Sedation Dentistry",
    description: "Comfortable, anxiety-free dental care with various sedation options.",
    longDescription: "Dental anxiety shouldn't keep you from getting the care you need. We offer multiple sedation options — from mild nitrous oxide to deeper IV sedation — so you can receive treatment comfortably and stress-free. Our trained team monitors you closely throughout the procedure.",
    icon: Droplet,
    image: "bg-cyan-100",
    treatments: [
      { name: "Nitrous Oxide (Laughing Gas)", description: "Mild sedation that helps you relax during treatment.", price: "$100 - $200" },
      { name: "Oral Sedation", description: "Pill taken before appointment for deeper relaxation.", price: "$200 - $400" },
      { name: "IV Sedation", description: "Moderate to deep sedation administered intravenously.", price: "$300 - $600" },
      { name: "General Anesthesia", description: "Complete unconsciousness for complex procedures.", price: "$500 - $1,200" },
      { name: "Anxiety Management", description: "Behavioral techniques and support for nervous patients.", price: "$50 - $150" },
      { name: "Pain-Free Procedures", description: "Advanced local anesthesia techniques for maximum comfort.", price: "Included" },
    ],
    benefits: [
      "Anxiety-free dental visits",
      "Multiple sedation levels available",
      "Safe and monitored care",
      "Memory of treatment is minimal",
      "Ideal for long or complex procedures",
      "Great for patients with special needs",
    ],
    faqs: [
      { question: "Is sedation dentistry safe?", answer: "Yes, when administered by trained professionals with proper monitoring. We follow strict safety protocols." },
      { question: "Will I remember the procedure?", answer: "With oral and IV sedation, most patients have little to no memory of the procedure." },
      { question: "Can I drive home after sedation?", answer: "No. You will need someone to drive you home after oral or IV sedation. Nitrous oxide wears off quickly and you can usually drive yourself." },
    ],
    priceRange: "$100 - $500",
  },

  "prosthodontics": {
    id: "prosthodontics",
    title: "Prosthodontics",
    description: "Custom dentures, bridges, and other prosthetic solutions for missing teeth.",
    longDescription: "Replace missing teeth and restore your smile with our expert prosthodontic services. We create custom, natural-looking dentures, bridges, and other prosthetics that function beautifully and blend seamlessly with your remaining teeth. Our goal is to give you back your confidence and ability to eat comfortably.",
    icon: Syringe,
    image: "bg-rose-100",
    treatments: [
      { name: "Full Dentures", description: "Complete upper and lower dentures for patients missing all teeth.", price: "$1,200 - $3,500" },
      { name: "Partial Dentures", description: "Removable dentures that replace several missing teeth.", price: "$800 - $2,500" },
      { name: "Dental Bridges", description: "Fixed bridges that replace one or more missing teeth.", price: "$1,200 - $3,000" },
      { name: "Implant-Supported Dentures", description: "Stable, secure dentures anchored by dental implants.", price: "$8,000 - $15,000" },
      { name: "Dental Crowns", description: "Custom crowns to restore damaged or heavily filled teeth.", price: "$400 - $1,200" },
      { name: "Inlays & Onlays", description: "Conservative restorations for moderate tooth damage.", price: "$300 - $700" },
    ],
    benefits: [
      "Natural-looking results",
      "Improved chewing and speech",
      "Custom fit and comfort",
      "Restore facial structure",
      "Boost confidence",
      "Long-lasting solutions",
    ],
    faqs: [
      { question: "How long do dentures last?", answer: "Dentures typically last 5-10 years. Over time, your jawbone changes and they may need relining or replacement." },
      { question: "Are dentures comfortable?", answer: "Modern dentures are much more comfortable than older versions. We take precise impressions and make adjustments to ensure the best fit." },
      { question: "Can I get dentures on the same day as extractions?", answer: "Yes, we offer immediate dentures that are placed right after tooth removal so you never have to go without teeth." },
    ],
    priceRange: "$300 - $4,000",
  },
}

interface Props {
  params: Promise<{ slug: string }>
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params
  const service = services[slug]

  if (!service) {
    notFound()
  }

  const ServiceIcon = service.icon

  return (
    <div className="bg-background">
      {/* Hero Section */}
      <section className={`${service.image} py-16`}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link href="/services" className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-foreground">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Services
          </Link>
          <div className="mt-6 flex items-start gap-6">
            <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-background text-primary shadow-lg">
              <ServiceIcon className="h-10 w-10" />
            </div>
            <div>
              <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">{service.title}</h1>
              <p className="mt-4 max-w-3xl text-lg text-muted-foreground">{service.longDescription}</p>
              <div className="mt-6 flex flex-wrap items-center gap-4">
                <Badge variant="secondary" className="text-base px-4 py-1">{service.priceRange}</Badge>
                <Button asChild>
                  <Link href="/booking">
                    Book Appointment
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button variant="outline" asChild>
                  <a href="tel:+1234567890">
                    <Phone className="mr-2 h-4 w-4" />
                    Call Us
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Treatments Section */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-foreground">Treatments & Procedures</h2>
          <p className="mt-2 text-muted-foreground">Explore our comprehensive range of {service.title.toLowerCase()} treatments.</p>
          
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {service.treatments.map((treatment) => (
              <Card key={treatment.name} className="transition-shadow hover:shadow-lg">
                <CardHeader>
                  <CardTitle className="text-lg">{treatment.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{treatment.description}</p>
                  <div className="mt-4 flex items-center justify-between">
                    <span className="font-semibold text-primary">{treatment.price}</span>
                    <Button size="sm" variant="outline" asChild>
                      <Link href="/booking">Book</Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="bg-secondary/30 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <h2 className="text-2xl font-bold text-foreground">Why Choose Our {service.title}</h2>
              <p className="mt-2 text-muted-foreground">
                Experience the difference with our expert care and advanced treatments.
              </p>
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {service.benefits.map((benefit) => (
                  <div key={benefit} className="flex items-start gap-3">
                    <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10">
                      <Check className="h-4 w-4 text-primary" />
                    </div>
                    <span className="text-sm text-foreground">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Card className="p-6 text-center">
                <Star className="mx-auto h-8 w-8 text-yellow-500" />
                <div className="mt-2 text-3xl font-bold text-foreground">4.9</div>
                <div className="text-sm text-muted-foreground">Patient Rating</div>
              </Card>
              <Card className="p-6 text-center">
                <Clock className="mx-auto h-8 w-8 text-primary" />
                <div className="mt-2 text-3xl font-bold text-foreground">15+</div>
                <div className="text-sm text-muted-foreground">Years Experience</div>
              </Card>
              <Card className="p-6 text-center">
                <Shield className="mx-auto h-8 w-8 text-green-500" />
                <div className="mt-2 text-3xl font-bold text-foreground">100%</div>
                <div className="text-sm text-muted-foreground">Safe Procedures</div>
              </Card>
              <Card className="p-6 text-center">
                <Heart className="mx-auto h-8 w-8 text-red-500" />
                <div className="mt-2 text-3xl font-bold text-foreground">50K+</div>
                <div className="text-sm text-muted-foreground">Happy Patients</div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs Section */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-foreground">Frequently Asked Questions</h2>
          <p className="mt-2 text-muted-foreground">Common questions about our {service.title.toLowerCase()} services.</p>
          
          <div className="mt-8 space-y-4">
            {service.faqs.map((faq, index) => (
              <Card key={index}>
                <CardContent className="p-6">
                  <h3 className="font-semibold text-foreground">{faq.question}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{faq.answer}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-primary-foreground sm:text-3xl">
              Ready to Get Started?
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-primary-foreground/80">
              Schedule your {service.title.toLowerCase()} appointment today and take the first step
              towards better oral health.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button size="lg" variant="secondary" asChild>
                <Link href="/booking">
                  Book Appointment
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/10" asChild>
                <a href="tel:+1234567890">
                  <Phone className="mr-2 h-4 w-4" />
                  Call (123) 456-7890
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export function generateStaticParams() {
  return Object.keys(services).map((slug) => ({ slug }))
}
