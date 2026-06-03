export const doctors = [
  {
    id: "1",
    name: "Dr. Sarah Johnson",
    title: "Lead Dentist & Founder",
    specialization: "General Dentistry",
    image: "/images/doctors/sarah-johnson.jpg",
    bio: "Dr. Sarah Johnson brings over 15 years of experience in general dentistry. She founded LumiDental with a vision to provide compassionate, patient-centered care.",
    education: [
      "DDS, Harvard School of Dental Medicine",
      "Residency, Massachusetts General Hospital",
      "Fellowship in Advanced General Dentistry"
    ],
    certifications: [
      "American Dental Association (ADA)",
      "Academy of General Dentistry (AGD)",
      "International Congress of Oral Implantologists"
    ],
    languages: ["English", "Spanish"],
    availableDays: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    rating: 4.9,
    reviewCount: 328,
    experience: 15
  },
  {
    id: "2",
    name: "Dr. Michael Chen",
    title: "Orthodontist",
    specialization: "Orthodontics",
    image: "/images/doctors/michael-chen.jpg",
    bio: "Dr. Michael Chen is a board-certified orthodontist specializing in both traditional braces and clear aligner therapy. He is passionate about creating beautiful smiles.",
    education: [
      "DMD, University of Pennsylvania",
      "Certificate in Orthodontics, UCLA",
      "MBA in Healthcare Management"
    ],
    certifications: [
      "American Board of Orthodontics",
      "Invisalign Platinum Provider",
      "American Association of Orthodontists"
    ],
    languages: ["English", "Mandarin", "Cantonese"],
    availableDays: ["Monday", "Wednesday", "Friday", "Saturday"],
    rating: 4.8,
    reviewCount: 256,
    experience: 12
  },
  {
    id: "3",
    name: "Dr. Emily Rodriguez",
    title: "Cosmetic Dentist",
    specialization: "Cosmetic Dentistry",
    image: "/images/doctors/emily-rodriguez.jpg",
    bio: "Dr. Emily Rodriguez is renowned for her artistic approach to cosmetic dentistry. She transforms smiles using the latest techniques in aesthetic dentistry.",
    education: [
      "DDS, Columbia University",
      "Advanced Aesthetic Dentistry, NYU",
      "Master of Science in Prosthodontics"
    ],
    certifications: [
      "American Academy of Cosmetic Dentistry",
      "Accredited Member AACD",
      "Digital Smile Design Certified"
    ],
    languages: ["English", "Portuguese", "Spanish"],
    availableDays: ["Tuesday", "Wednesday", "Thursday", "Friday"],
    rating: 4.9,
    reviewCount: 412,
    experience: 10
  },
  {
    id: "4",
    name: "Dr. James Wilson",
    title: "Oral Surgeon",
    specialization: "Oral Surgery",
    image: "/images/doctors/james-wilson.jpg",
    bio: "Dr. James Wilson is a skilled oral and maxillofacial surgeon with expertise in dental implants, wisdom teeth removal, and complex surgical procedures.",
    education: [
      "DMD, Boston University",
      "MD, Johns Hopkins School of Medicine",
      "Residency in Oral & Maxillofacial Surgery"
    ],
    certifications: [
      "American Board of Oral and Maxillofacial Surgery",
      "Fellow, American College of Surgeons",
      "International Team for Implantology"
    ],
    languages: ["English", "French"],
    availableDays: ["Monday", "Tuesday", "Thursday", "Friday"],
    rating: 4.7,
    reviewCount: 189,
    experience: 18
  },
  {
    id: "5",
    name: "Dr. Lisa Park",
    title: "Pediatric Dentist",
    specialization: "Pediatric Dentistry",
    image: "/images/doctors/lisa-park.jpg",
    bio: "Dr. Lisa Park specializes in pediatric dentistry, making dental visits fun and stress-free for children of all ages. She believes in building positive dental experiences early.",
    education: [
      "DDS, University of Michigan",
      "Pediatric Dentistry Residency, Children's Hospital",
      "Certificate in Sedation Dentistry"
    ],
    certifications: [
      "American Board of Pediatric Dentistry",
      "American Academy of Pediatric Dentistry",
      "Certified Pediatric Sedation Provider"
    ],
    languages: ["English", "Korean"],
    availableDays: ["Monday", "Tuesday", "Wednesday", "Saturday"],
    rating: 4.9,
    reviewCount: 287,
    experience: 8
  },
  {
    id: "6",
    name: "Dr. Robert Taylor",
    title: "Periodontist",
    specialization: "Periodontics",
    image: "/images/doctors/robert-taylor.jpg",
    bio: "Dr. Robert Taylor focuses on the prevention, diagnosis, and treatment of periodontal disease. He is an expert in gum treatments and dental implant placement.",
    education: [
      "DDS, UCLA School of Dentistry",
      "Certificate in Periodontics, USC",
      "Research Fellowship in Implant Dentistry"
    ],
    certifications: [
      "American Board of Periodontology",
      "Academy of Osseointegration",
      "American Academy of Periodontology"
    ],
    languages: ["English"],
    availableDays: ["Monday", "Wednesday", "Thursday", "Friday"],
    rating: 4.8,
    reviewCount: 156,
    experience: 14
  }
];

export const getDoctorById = (id: string) => {
  return doctors.find(doctor => doctor.id === id);
};

export const getDoctorsBySpecialization = (specialization: string) => {
  return doctors.filter(doctor => doctor.specialization === specialization);
};

export const getAllDoctors = () => doctors;
