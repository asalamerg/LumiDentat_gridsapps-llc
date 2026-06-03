export interface Service {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  description: string;
  icon: string;
  image: string;
  price: {
    from: number;
    to: number;
  };
  duration: string;
  features: string[];
  benefits: string[];
}

export interface Doctor {
  id: string;
  name: string;
  title: string;
  specialization: string;
  image: string;
  bio: string;
  education: string[];
  certifications: string[];
  languages: string[];
  availableDays: string[];
  rating: number;
  reviewCount: number;
  experience: number;
}

export interface Appointment {
  id: string;
  patientId: string;
  patientName: string;
  doctorId: string;
  doctorName: string;
  serviceId: string;
  serviceName: string;
  date: string;
  time: string;
  status: "scheduled" | "confirmed" | "completed" | "cancelled" | "no-show";
  notes?: string;
  createdAt: string;
}

export interface Patient {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  insuranceProvider?: string;
  insuranceNumber?: string;
  emergencyContact: {
    name: string;
    phone: string;
    relationship: string;
  };
  medicalHistory?: string[];
  allergies?: string[];
  createdAt: string;
}

export interface Invoice {
  id: string;
  patientId: string;
  patientName: string;
  appointmentId: string;
  items: {
    description: string;
    quantity: number;
    unitPrice: number;
    total: number;
  }[];
  subtotal: number;
  tax: number;
  discount: number;
  total: number;
  status: "pending" | "paid" | "overdue" | "cancelled";
  dueDate: string;
  paidDate?: string;
  createdAt: string;
}

export interface TreatmentRecord {
  id: string;
  patientId: string;
  appointmentId: string;
  doctorId: string;
  doctorName: string;
  date: string;
  diagnosis: string;
  treatment: string;
  medications?: string[];
  notes?: string;
  attachments?: string[];
  followUpDate?: string;
}

export interface TimeSlot {
  time: string;
  available: boolean;
}

export interface BookingFormData {
  service: string;
  doctor: string;
  date: Date | null;
  time: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  notes?: string;
  isNewPatient: boolean;
}

export interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

export interface User {
  id: string;
  email: string;
  role: "patient" | "doctor" | "admin";
  firstName: string;
  lastName: string;
  avatar?: string;
}

export interface DashboardStats {
  totalPatients: number;
  totalAppointments: number;
  todayAppointments: number;
  revenue: number;
  pendingInvoices: number;
  completedTreatments: number;
}

export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: "appointment" | "reminder" | "system" | "billing";
  read: boolean;
  createdAt: string;
}

export interface Review {
  id: string;
  patientId: string;
  patientName: string;
  doctorId: string;
  rating: number;
  comment: string;
  date: string;
}
