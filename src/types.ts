export interface Service {
  id: string;
  title: string;
  description: string;
  fullDescription: string;
  icon: string;
  category: 'Tech' | 'Marketing' | 'Events' | 'Consulting';
  benefits: string[];
}

export interface Project {
  id: string;
  title: string;
  description: string;
  category: string;
  image: string;
  tags: string[];
  client: string;
  year: string;
  challenge: string;
  solution: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  text: string;
  rating: number;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
}

export interface CareerOpportunity {
  id: string;
  title: string;
  department: 'Technology' | 'Marketing' | 'Events' | 'Consulting' | 'Staffing';
  type: 'Full-time' | 'Part-time' | 'Internship' | 'Contract';
  location: string;
  experience: string;
  description: string;
  requirements: string[];
  benefits: string[];
}

export interface CoreValue {
  title: string;
  description: string;
  iconName: string;
}

export interface RoadmapStage {
  year: string;
  title: string;
  description: string;
}
