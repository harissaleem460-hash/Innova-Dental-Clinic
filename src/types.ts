export interface Service {
  id: string;
  name: string;
  description: string;
  longDescription: string;
  iconName: string; // Dynamic icon from lucide-react
  benefits: string[];
}

export interface Doctor {
  id: string;
  name: string;
  qualifications: string;
  specialization: string;
  experience: string;
  image: string;
  bio: string;
  social: {
    facebook?: string;
    instagram?: string;
    linkedin?: string;
  };
}

export interface Testimonial {
  id: string;
  name: string;
  role: string; // e.g. "Cosmetic Patient", "Dental Implants Recipient"
  reviewText: string;
  rating: number;
  image: string;
}

export interface Facility {
  id: string;
  title: string;
  description: string;
  iconName: string;
  image: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface Booking {
  name: string;
  phone: string;
  email: string;
  service: string;
  date: string;
  message?: string;
}
