export interface DentalService {
  id: string;
  title: string;
  category: 'preventive' | 'cosmetic' | 'surgical' | 'orthodontics';
  shortDesc: string;
  fullDesc: string;
  iconName: string;
  duration: string;
  estimatedPrice: string;
  benefits: string[];
  recommendedFrequency: string;
  isPopular?: boolean;
}

export interface Doctor {
  id: string;
  name: string;
  title: string;
  specialty: string;
  experienceYears: number;
  education: string;
  bio: string;
  avatarUrl: string;
  availableDays: string[];
  rating: number;
  reviewCount: number;
  badge: string;
}

export interface Testimonial {
  id: string;
  patientName: string;
  patientRole: string;
  patientImage: string;
  rating: number;
  serviceReceived: string;
  comment: string;
  date: string;
  verified: boolean;
}

export interface JourneyStep {
  stepNumber: number;
  title: string;
  subtitle: string;
  description: string;
  iconName: string;
  duration: string;
  highlights: string[];
}

export interface BookingFormData {
  serviceId: string;
  doctorId: string;
  date: string;
  timeSlot: string;
  patientName: string;
  patientEmail: string;
  patientPhone: string;
  isFirstVisit: boolean;
  notes: string;
}

export interface AnatomicalPart {
  id: string;
  name: string;
  function: string;
  healthTip: string;
  color: string;
}

export interface BeforeAfterCase {
  id: string;
  title: string;
  category: string;
  duration: string;
  beforeImg: string;
  afterImg: string;
  patientInfo: string;
  resultMetric: string;
  quote: string;
  doctorName: string;
}

