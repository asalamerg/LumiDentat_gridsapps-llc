export const services = [
  {
    id: "1",
    slug: "general-dentistry",
    name: "General Dentistry",
    shortDescription: "Comprehensive dental care for your everyday needs",
    description: "Our general dentistry services provide comprehensive care for maintaining optimal oral health. From routine check-ups to preventive treatments, we ensure your smile stays healthy and bright.",
    icon: "Stethoscope",
    image: "/images/services/general-dentistry.jpg",
    price: { from: 50, to: 200 },
    duration: "30-60 min",
    features: [
      "Comprehensive oral examinations",
      "Professional teeth cleaning",
      "Dental X-rays and diagnostics",
      "Cavity fillings and restorations",
      "Gum disease treatment",
      "Preventive care guidance"
    ],
    benefits: [
      "Early detection of dental issues",
      "Prevention of tooth decay and gum disease",
      "Maintain healthy teeth and gums",
      "Personalized oral health plans"
    ]
  },
  {
    id: "2",
    slug: "cosmetic-dentistry",
    name: "Cosmetic Dentistry",
    shortDescription: "Transform your smile with our aesthetic treatments",
    description: "Enhance your smile with our advanced cosmetic dentistry services. We offer a range of treatments designed to improve the appearance of your teeth and give you the confident smile you deserve.",
    icon: "Sparkles",
    image: "/images/services/cosmetic-dentistry.jpg",
    price: { from: 200, to: 1500 },
    duration: "1-2 hours",
    features: [
      "Professional teeth whitening",
      "Porcelain veneers",
      "Dental bonding",
      "Smile makeovers",
      "Tooth contouring",
      "Gum reshaping"
    ],
    benefits: [
      "Dramatically improved smile aesthetics",
      "Boosted self-confidence",
      "Long-lasting results",
      "Minimally invasive procedures"
    ]
  },
  {
    id: "3",
    slug: "orthodontics",
    name: "Orthodontics",
    shortDescription: "Straighten your teeth for a perfect smile",
    description: "Achieve perfectly aligned teeth with our orthodontic treatments. Whether you prefer traditional braces or modern clear aligners, we have solutions to straighten your smile effectively.",
    icon: "AlignCenter",
    image: "/images/services/orthodontics.jpg",
    price: { from: 2000, to: 6000 },
    duration: "12-24 months",
    features: [
      "Traditional metal braces",
      "Ceramic braces",
      "Invisalign clear aligners",
      "Lingual braces",
      "Retainers",
      "Early orthodontic treatment"
    ],
    benefits: [
      "Improved bite alignment",
      "Enhanced facial aesthetics",
      "Better oral hygiene",
      "Long-term dental health"
    ]
  },
  {
    id: "4",
    slug: "dental-implants",
    name: "Dental Implants",
    shortDescription: "Permanent solutions for missing teeth",
    description: "Replace missing teeth with natural-looking dental implants. Our implant solutions provide a permanent, comfortable, and aesthetically pleasing alternative to dentures or bridges.",
    icon: "Anchor",
    image: "/images/services/dental-implants.jpg",
    price: { from: 1500, to: 4000 },
    duration: "3-6 months",
    features: [
      "Single tooth implants",
      "Multiple tooth implants",
      "All-on-4 implants",
      "Implant-supported dentures",
      "Bone grafting",
      "Sinus lifts"
    ],
    benefits: [
      "Permanent tooth replacement",
      "Natural look and feel",
      "Preserved jawbone structure",
      "Improved chewing function"
    ]
  },
  {
    id: "5",
    slug: "teeth-whitening",
    name: "Teeth Whitening",
    shortDescription: "Professional whitening for a brighter smile",
    description: "Get a dazzling white smile with our professional teeth whitening services. Our advanced whitening treatments safely remove stains and discoloration for noticeably brighter teeth.",
    icon: "Sun",
    image: "/images/services/teeth-whitening.jpg",
    price: { from: 150, to: 500 },
    duration: "1-2 hours",
    features: [
      "In-office whitening",
      "Take-home whitening kits",
      "Laser whitening",
      "Zoom whitening",
      "Custom whitening trays",
      "Sensitivity management"
    ],
    benefits: [
      "Immediate visible results",
      "Safe and effective treatment",
      "Long-lasting brightness",
      "Boosted confidence"
    ]
  },
  {
    id: "6",
    slug: "pediatric-dentistry",
    name: "Pediatric Dentistry",
    shortDescription: "Gentle dental care for children",
    description: "Specialized dental care designed for children of all ages. Our kid-friendly approach ensures comfortable, stress-free visits while establishing healthy dental habits early.",
    icon: "Baby",
    image: "/images/services/pediatric-dentistry.jpg",
    price: { from: 50, to: 300 },
    duration: "30-45 min",
    features: [
      "Child-friendly examinations",
      "Preventive treatments",
      "Fluoride applications",
      "Dental sealants",
      "Early orthodontic assessment",
      "Behavior management"
    ],
    benefits: [
      "Comfortable experience for kids",
      "Early problem detection",
      "Established healthy habits",
      "Reduced dental anxiety"
    ]
  },
  {
    id: "7",
    slug: "oral-surgery",
    name: "Oral Surgery",
    shortDescription: "Expert surgical dental procedures",
    description: "Our experienced oral surgeons perform a wide range of surgical procedures with precision and care. From wisdom tooth extraction to complex jaw surgeries, we ensure safe and effective treatments.",
    icon: "Scissors",
    image: "/images/services/oral-surgery.jpg",
    price: { from: 200, to: 2000 },
    duration: "1-3 hours",
    features: [
      "Wisdom tooth extraction",
      "Tooth extractions",
      "Bone grafting",
      "Jaw surgery",
      "Biopsy procedures",
      "Pre-prosthetic surgery"
    ],
    benefits: [
      "Expert surgical care",
      "Advanced anesthesia options",
      "Faster recovery times",
      "Comprehensive follow-up care"
    ]
  },
  {
    id: "8",
    slug: "emergency-dental",
    name: "Emergency Dental Care",
    shortDescription: "24/7 urgent dental services",
    description: "Dental emergencies can happen anytime. Our emergency dental services are available to address urgent issues like severe toothaches, broken teeth, and dental injuries promptly and effectively.",
    icon: "AlertCircle",
    image: "/images/services/emergency-dental.jpg",
    price: { from: 100, to: 500 },
    duration: "Varies",
    features: [
      "Same-day appointments",
      "Severe pain relief",
      "Broken tooth repair",
      "Lost filling replacement",
      "Dental trauma care",
      "Infection treatment"
    ],
    benefits: [
      "Immediate pain relief",
      "Prevent further damage",
      "24/7 availability",
      "Expert emergency care"
    ]
  }
];

export const getServiceBySlug = (slug: string) => {
  return services.find(service => service.slug === slug);
};

export const getAllServices = () => services;
