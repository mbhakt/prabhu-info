export interface EnquiryForm {
  name: string;
  phone: string;
  email: string;
  company: string;
  serviceRequired: string;
  message: string;
}

export interface Project {
  id: number;
  title: string;
  category: string;
  description: string;
  image: string;
  technologies: string[];
  liveUrl?: string;
}

export interface Testimonial {
  id: number;
  name: string;
  company: string;
  role: string;
  avatar: string;
  rating: number;
  quote: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface Service {
  id: number;
  title: string;
  description: string;
  icon: string;
}

export interface Industry {
  id: number;
  title: string;
  description: string;
  icon: string;
}

export interface WhyChooseItem {
  id: number;
  title: string;
  description: string;
  icon: string;
  stat?: string;
  statLabel?: string;
}

export interface ProcessStep {
  id: number;
  title: string;
  description: string;
  icon: string;
}

export interface Technology {
  id: number;
  name: string;
  category: string;
  icon: string;
}

export interface CompanyStat {
  label: string;
  value: string;
  suffix?: string;
}
