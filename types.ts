import { LucideIcon } from 'lucide-react';

export interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  colorClass: string;
  iconColorClass: string;
}

export interface StepProps {
  number: string;
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface BenefitProps {
  title: string;
  items: string[];
  icon: LucideIcon;
  colorClass: string;
}

export interface TestimonialProps {
  name: string;
  location: string;
  quote: string;
  savings: string;
  savingsPeriod: string;
  initials: string;
  colorClass: string;
}