
export interface Service {
  id: string;
  title: string;
  shortDesc: string;
  longDesc: string;
  icon: string;
  keywords: string[];
  benefits: string[];
  features: string[];
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  content: string;
  avatar: string;
}

export type ChatMessage = {
  role: 'user' | 'model';
  text: string;
};
